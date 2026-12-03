const COOKIE_NAME = "rc_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days when "remember me" is enabled
const SHORT_TTL_SECONDS = 60 * 60 * 12; // 12 hours for non-persistent session
const MAX_WORKSPACE_BYTES = 8 * 1024 * 1024; // 8 MB safety ceiling

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

export function utf8ToBase64(str) {
  const bytes = textEncoder.encode(str);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export function base64ToUtf8(b64) {
  const cleaned = String(b64 || "").replace(/\s+/g, "");
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return textDecoder.decode(bytes);
}

function bytesToBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function sha256Bytes(value) {
  const digest = await crypto.subtle.digest("SHA-256", textEncoder.encode(String(value)));
  return new Uint8Array(digest);
}

export async function timingSafeEqualStrings(a, b) {
  const ha = await sha256Bytes(a);
  const hb = await sha256Bytes(b);
  let diff = 0;
  for (let i = 0; i < ha.length; i += 1) {
    diff |= ha[i] ^ hb[i];
  }
  return diff === 0;
}

async function hmacSign(secret, data) {
  const key = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, textEncoder.encode(data));
  return new Uint8Array(sig);
}

function getSessionSecret(env) {
  if (env.SESSION_SECRET && env.SESSION_SECRET.trim()) {
    return env.SESSION_SECRET.trim();
  }
  return `rc-fallback:${env.APP_PASSWORD || ""}:${env.GITHUB_TOKEN || ""}`;
}

export async function createSessionToken(env, ttlSeconds = SESSION_TTL_SECONDS) {
  const now = Math.floor(Date.now() / 1000);
  const payload = { v: 1, iat: now, exp: now + ttlSeconds };
  const payloadPart = bytesToBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const sigBytes = await hmacSign(getSessionSecret(env), payloadPart);
  const sigPart = bytesToBase64Url(sigBytes);
  return `${payloadPart}.${sigPart}`;
}

export async function verifySessionToken(env, token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadPart, sigPart] = parts;
  try {
    const expectedSig = await hmacSign(getSessionSecret(env), payloadPart);
    const actualSig = base64UrlToBytes(sigPart);
    if (expectedSig.length !== actualSig.length) return false;
    let diff = 0;
    for (let i = 0; i < expectedSig.length; i += 1) {
      diff |= expectedSig[i] ^ actualSig[i];
    }
    if (diff !== 0) return false;
    const payload = JSON.parse(textDecoder.decode(base64UrlToBytes(payloadPart)));
    const now = Math.floor(Date.now() / 1000);
    return Boolean(payload && payload.v === 1 && typeof payload.exp === "number" && payload.exp > now);
  } catch (_) {
    return false;
  }
}

function parseCookies(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) map[k] = decodeURIComponent(v);
  }
  return map;
}

function isHttpsRequest(request) {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim().toLowerCase() === "https";
  try {
    return new URL(request.url).protocol === "https:";
  } catch (_) {
    return false;
  }
}

function buildSetCookie(value, { maxAge, secure, persistent }) {
  const parts = [`${COOKIE_NAME}=${encodeURIComponent(value)}`, "Path=/", "HttpOnly", "SameSite=Lax"];
  if (secure) parts.push("Secure");
  if (typeof maxAge === "number") {
    parts.push(`Max-Age=${maxAge}`);
  } else if (persistent) {
    parts.push(`Max-Age=${SESSION_TTL_SECONDS}`);
  }
  return parts.join("; ");
}

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      ...extraHeaders,
    },
  });
}

function readRepoConfig(env) {
  const rawRepo = String(env.GITHUB_REPO || "").trim();
  const [owner, repo] = rawRepo.split("/").map((s) => s.trim());
  const token = String(env.GITHUB_TOKEN || "").trim();
  const password = String(env.APP_PASSWORD || "").trim();
  const branch = String(env.GITHUB_BRANCH || "main").trim() || "main";
  const filePath = String(env.GITHUB_FILE_PATH || "resume-workspace.json").replace(/^\/+/, "").trim() || "resume-workspace.json";
  const configured = Boolean(owner && repo && token && password);
  return { owner, repo, token, password, branch, filePath, configured };
}

function encodeRepoPath(filePath) {
  return filePath
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

async function githubRequest(cfg, apiBase, endpoint, options = {}, fetchImpl = fetch) {
  const res = await fetchImpl(`${apiBase}${endpoint}`, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${cfg.token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "resume-cloud-editor/1.0",
      ...(options.headers || {}),
    },
  });
  return res;
}

function validateWorkspacePayload(ws) {
  if (!ws || typeof ws !== "object" || Array.isArray(ws)) return false;
  if (!Array.isArray(ws.versions) || ws.versions.length === 0) return false;
  return ws.versions.every((v) => v && typeof v === "object" && typeof v.id === "string" && v.data && typeof v.data === "object");
}

export async function handleApiRequest(request, env = {}, options = {}) {
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const apiBase = (options.githubApiBase || "https://api.github.com").replace(/\/+$/, "");
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, "");
  const method = request.method.toUpperCase();
  const cfg = readRepoConfig(env);

  const cookies = parseCookies(request.headers.get("cookie") || "");
  const authenticated = cfg.configured && (await verifySessionToken(env, cookies[COOKIE_NAME]));

  if (pathname === "/api/status" && method === "GET") {
    if (!cfg.configured) {
      return jsonResponse({
        proxyEnabled: true,
        configured: false,
        authenticated: false,
        missingEnv: ["APP_PASSWORD", "GITHUB_TOKEN", "GITHUB_REPO"].filter((k) => !String(env[k] || "").trim()),
      });
    }
    if (!authenticated) {
      return jsonResponse({ proxyEnabled: true, configured: true, authenticated: false });
    }
    return jsonResponse({
      proxyEnabled: true,
      configured: true,
      authenticated: true,
      repoLabel: `${cfg.owner}/${cfg.repo}`,
      branch: cfg.branch,
      filePath: cfg.filePath,
    });
  }

  if (pathname === "/api/login" && method === "POST") {
    if (!cfg.configured) {
      return jsonResponse({ error: "SERVER_NOT_CONFIGURED", message: "服务端尚未配置完整的环境变量（APP_PASSWORD / GITHUB_TOKEN / GITHUB_REPO）。" }, 503);
    }
    let body;
    try {
      body = await request.json();
    } catch (_) {
      return jsonResponse({ error: "INVALID_JSON", message: "请求格式错误。" }, 400);
    }
    const submittedPassword = String(body?.password || "");
    const remember = Boolean(body?.remember);
    const ok = await timingSafeEqualStrings(submittedPassword, cfg.password);
    if (!ok) {
      if (!options.skipAuthDelay) {
        await new Promise((r) => setTimeout(r, 400));
      }
      return jsonResponse({ error: "INVALID_PASSWORD", message: "密码错误，请重试。" }, 401);
    }
    const ttl = remember ? SESSION_TTL_SECONDS : SHORT_TTL_SECONDS;
    const token = await createSessionToken(env, ttl);
    const cookie = buildSetCookie(token, { secure: isHttpsRequest(request), persistent: remember });
    return jsonResponse(
      {
        ok: true,
        repoLabel: `${cfg.owner}/${cfg.repo}`,
        branch: cfg.branch,
        filePath: cfg.filePath,
      },
      200,
      { "Set-Cookie": cookie },
    );
  }

  if (pathname === "/api/logout" && method === "POST") {
    const cookie = buildSetCookie("", { maxAge: 0, secure: isHttpsRequest(request), persistent: false });
    return jsonResponse({ ok: true }, 200, { "Set-Cookie": cookie });
  }

  if (!cfg.configured) {
    return jsonResponse({ error: "SERVER_NOT_CONFIGURED", message: "服务端环境变量未配置完整。" }, 503);
  }

  if (!authenticated) {
    return jsonResponse({ error: "UNAUTHORIZED", message: "请先登录。" }, 401);
  }

  const encodedPath = encodeRepoPath(cfg.filePath);

  if (pathname === "/api/workspace" && method === "GET") {
    const ref = url.searchParams.get("ref") || cfg.branch;
    const ghRes = await githubRequest(
      cfg,
      apiBase,
      `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${encodedPath}?ref=${encodeURIComponent(ref)}`,
      { method: "GET" },
      fetchImpl,
    );
    if (ghRes.status === 404) {
      return jsonResponse({ exists: false, sha: null, workspace: null, branch: cfg.branch, filePath: cfg.filePath });
    }
    if (!ghRes.ok) {
      const detail = await ghRes.text().catch(() => "");
      return jsonResponse(
        { error: "GITHUB_READ_FAILED", status: ghRes.status, message: `读取 GitHub 仓库失败（HTTP ${ghRes.status}）。`, detail: detail.slice(0, 300) },
        502,
      );
    }
    const payload = await ghRes.json();
    let rawText = "";
    if (payload.content) {
      rawText = base64ToUtf8(payload.content);
    } else if (payload.sha) {
      // Files > 1 MB omit inline content in Contents API; fall back to Git Blobs API
      const blobRes = await githubRequest(
        cfg,
        apiBase,
        `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/git/blobs/${encodeURIComponent(payload.sha)}`,
        { method: "GET" },
        fetchImpl,
      );
      if (!blobRes.ok) {
        return jsonResponse({ error: "GITHUB_BLOB_FAILED", message: `读取大文件内容失败（HTTP ${blobRes.status}）。` }, 502);
      }
      const blobData = await blobRes.json();
      rawText = base64ToUtf8(blobData.content || "");
    }
    let workspace;
    try {
      workspace = JSON.parse(rawText);
    } catch (_) {
      return jsonResponse({ error: "INVALID_REMOTE_JSON", message: "仓库中的简历文件不是合法 JSON。" }, 502);
    }
    return jsonResponse({
      exists: true,
      sha: payload.sha,
      size: payload.size || rawText.length,
      ref,
      workspace,
    });
  }

  if (pathname === "/api/workspace" && method === "PUT") {
    let body;
    try {
      body = await request.json();
    } catch (_) {
      return jsonResponse({ error: "INVALID_JSON", message: "请求体不是有效 JSON。" }, 400);
    }
    if (!validateWorkspacePayload(body?.workspace)) {
      return jsonResponse({ error: "INVALID_WORKSPACE", message: "简历数据结构不合法，已拒绝写入。" }, 400);
    }
    const serialized = JSON.stringify(body.workspace, null, 2);
    if (textEncoder.encode(serialized).length > MAX_WORKSPACE_BYTES) {
      return jsonResponse({ error: "PAYLOAD_TOO_LARGE", message: "简历数据包过大（超过 8MB），请压缩照片后重试。" }, 413);
    }
    const commitMsg = String(body?.message || "").trim() || `update: resume workspace (${new Date().toISOString().slice(0, 16).replace("T", " ")})`;
    const ghBody = {
      message: commitMsg.slice(0, 140),
      content: utf8ToBase64(serialized),
      branch: cfg.branch,
    };
    if (body?.sha && typeof body.sha === "string") {
      ghBody.sha = body.sha;
    }
    const ghRes = await githubRequest(
      cfg,
      apiBase,
      `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${encodedPath}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ghBody),
      },
      fetchImpl,
    );
    if (ghRes.status === 409 || ghRes.status === 422) {
      const detail = await ghRes.text().catch(() => "");
      return jsonResponse(
        {
          error: "CONFLICT",
          message: "检测到远端仓库已有其他设备的更新（SHA 不匹配），请先拉取最新内容或确认覆盖。",
          detail: detail.slice(0, 300),
        },
        409,
      );
    }
    if (!ghRes.ok) {
      const detail = await ghRes.text().catch(() => "");
      return jsonResponse(
        { error: "GITHUB_WRITE_FAILED", status: ghRes.status, message: `写入 GitHub 仓库失败（HTTP ${ghRes.status}）。`, detail: detail.slice(0, 300) },
        502,
      );
    }
    const saved = await ghRes.json();
    return jsonResponse({
      ok: true,
      sha: saved.content?.sha || null,
      commit: {
        sha: saved.commit?.sha || null,
        shortSha: saved.commit?.sha ? saved.commit.sha.slice(0, 7) : "",
        message: saved.commit?.message || commitMsg,
        date: saved.commit?.committer?.date || new Date().toISOString(),
      },
    });
  }

  if (pathname === "/api/history" && method === "GET") {
    const limit = Math.min(50, Math.max(1, Number(url.searchParams.get("limit") || 25)));
    const ghRes = await githubRequest(
      cfg,
      apiBase,
      `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/commits?path=${encodeURIComponent(cfg.filePath)}&sha=${encodeURIComponent(cfg.branch)}&per_page=${limit}`,
      { method: "GET" },
      fetchImpl,
    );
    if (ghRes.status === 404 || ghRes.status === 409) {
      return jsonResponse({ commits: [] });
    }
    if (!ghRes.ok) {
      const detail = await ghRes.text().catch(() => "");
      return jsonResponse(
        { error: "GITHUB_HISTORY_FAILED", status: ghRes.status, message: `获取提交历史失败（HTTP ${ghRes.status}）。`, detail: detail.slice(0, 300) },
        502,
      );
    }
    const rawCommits = await ghRes.json();
    const commits = Array.isArray(rawCommits)
      ? rawCommits.map((c) => ({
          sha: c.sha,
          shortSha: String(c.sha || "").slice(0, 7),
          message: c.commit?.message || "",
          date: c.commit?.committer?.date || c.commit?.author?.date || "",
          author: c.commit?.author?.name || c.author?.login || "",
        }))
      : [];
    return jsonResponse({ commits });
  }

  return jsonResponse({ error: "NOT_FOUND", message: "接口不存在。" }, 404);
}
