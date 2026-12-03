const DEFAULT_LAYOUT = {
  fontSize: 8.35,
  lineHeight: 1.36,
  sectionGap: 2.4,
  entryGap: 1.4,
  bulletGap: 0.45,
  pagePadY: 8.2,
  pagePadX: 11.2,
};

const COMPACT_LAYOUT = {
  fontSize: 8.0,
  lineHeight: 1.28,
  sectionGap: 1.6,
  entryGap: 0.95,
  bulletGap: 0.28,
  pagePadY: 6.5,
  pagePadX: 10.2,
};

const ICONS = {
  user: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z"/></svg>',
  flag: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M5 3v18h2v-7h12l-2.5-4.5L19 5H7V3H5Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/></svg>',
  github: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18a2.65 2.65 0 0 0-1.11-1.47c-.91-.62.07-.61.07-.61a2.1 2.1 0 0 1 1.53 1.03 2.13 2.13 0 0 0 2.91.83 2.14 2.14 0 0 1 .64-1.34c-2.22-.25-4.56-1.11-4.56-4.95a3.88 3.88 0 0 1 1.03-2.69 3.6 3.6 0 0 1 .1-2.65s.84-.27 2.75 1.03a9.48 9.48 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03a3.6 3.6 0 0 1 .1 2.65 3.88 3.88 0 0 1 1.03 2.69c0 3.85-2.34 4.7-4.57 4.95a2.4 2.4 0 0 1 .68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
  education: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-7 9.18V16l7 3.82L19 16v-3.82L12 16l-7-3.82Z"/></svg>',
  experience: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M10 4h4a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2Zm4 3V6h-4v1h4Z"/></svg>',
  projects: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 2h6v4h-6v-4ZM10 7h4v2h-4V7ZM7 10h2v4H7v-4Z"/></svg>',
  campus: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm0 2c-2.67 0-8 1.34-8 4v2h10v-2c0-1.48.78-2.77 2-3.62A10.7 10.7 0 0 0 8 13Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45v2h7v-2c0-2.66-5.33-4-8-4Z"/></svg>',
  skills: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21.71 20.29 18 16.61A9 9 0 0 0 19.31 9a4.5 4.5 0 0 1-5.86 5.86L9.79 11.2l4.41-4.41 1.42 1.42 1.41-1.42-4.24-4.24-1.42 1.41 1.42 1.42L8.38 9.8 4.71 6.12a1 1 0 0 0-1.42 0L2 7.41a1 1 0 0 0 0 1.42l3.68 3.67-3.39 3.39a2 2 0 1 0 2.83 2.83l3.39-3.39 3.68 3.68 5.29 5.29a2 2 0 1 0 2.83-2.83l1.4-1.18ZM4.41 17.71a.75.75 0 1 1 0-1.06.75.75 0 0 1 0 1.06Z"/></svg>',
  awards: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a6 6 0 1 0 3.75 10.69L17 22l-5-2.5L7 22l1.25-9.31A6 6 0 0 0 12 2Zm0 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/></svg>',
  summary: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 2H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h4l4 3 4-3h4a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2ZM8 12a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm4 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm4 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>',
};

const DIRECT_CFG_KEY = "rc_direct_github_cfg_v1";
const AUTO_SYNC_PREF_KEY = "rc_auto_sync_enabled_v1";
const DRAFT_PREFIX = "rc_unsaved_draft_v1:";
const AUTO_SYNC_DEBOUNCE_MS = 12000;

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function utf8ToBase64(str) {
  const bytes = textEncoder.encode(str);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToUtf8(b64) {
  const cleaned = String(b64 || "").replace(/\s+/g, "");
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return textDecoder.decode(bytes);
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatLeadHtml(text) {
  const raw = String(text ?? "").trim();
  if (raw.startsWith("GPA：") && raw.includes("；主修课程：")) {
    const parts = raw.split("；主修课程：");
    return '<strong class="lead">GPA：</strong>' + escapeHtml(parts[0].slice(4)) + '；<strong class="lead">主修课程：</strong>' + escapeHtml(parts.slice(1).join("；主修课程："));
  }
  const idx = raw.indexOf("：");
  if (idx > 0 && idx <= 28) {
    return '<strong class="lead">' + escapeHtml(raw.slice(0, idx + 1)) + "</strong>" + escapeHtml(raw.slice(idx + 1));
  }
  return escapeHtml(raw);
}

function formatLocalTime(iso) {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return String(iso || "");
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function formatClock(iso) {
  const d = iso ? new Date(iso) : new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function createBlankResumeData() {
  return {
    version: 1,
    photoDataUri: "",
    hiddenSections: { campus: true },
    layout: deepClone(DEFAULT_LAYOUT),
    profile: {
      name: "姓名",
      title: "求职意向 / 目标岗位",
      age: "24岁",
      politicalStatus: "群众",
      phone: "138-0000-0000",
      email: "name@example.com",
      github: "https://github.com/username",
      location: "",
      linkedin: "",
      about: "",
    },
    education: [
      {
        school: "某某大学",
        degree: "专业名称（硕士/本科）",
        period: "2024.09-2027.06",
        gpa: "",
        notes: "GPA：3.8/4.0；主修课程：点击此处直接编辑课程与研究方向。",
        hidden: false,
      },
    ],
    experience: [
      {
        company: "公司名称 - 部门",
        role: "岗位名称",
        period: "2026.06-至今",
        location: "",
        bullets: [{ text: "核心职责：点击这里直接编辑工作内容与量化成果。", hidden: false }],
        hidden: false,
      },
    ],
    projects: [
      {
        name: "代表项目名称",
        role: "核心成员",
        period: "2025.09-2026.03",
        stack: [],
        intro: "点击编辑项目背景与目标。",
        contrib: "1. 点击编辑个人核心贡献与量化指标。",
        link: "",
        hidden: false,
      },
    ],
    campus: [],
    skills: [
      { category: "专业技能", text: "点击编辑技术栈、工具与语言能力。", hidden: false },
    ],
    awards: [
      { text: "点击编辑奖项、奖学金或资格证书。", hidden: false },
    ],
    summary: [
      { text: "点击编辑个人优势与综合评价。", hidden: false },
    ],
  };
}

function createBlankWorkspace() {
  return {
    version: 2,
    activeId: "master",
    sharedPhotoDataUri: "",
    versions: [
      {
        id: "master",
        name: "通用基础版",
        tag: "默认",
        updatedAt: new Date().toISOString(),
        data: createBlankResumeData(),
      },
    ],
  };
}

function ensureVersionData(data) {
  const base = createBlankResumeData();
  const out = data && typeof data === "object" ? data : deepClone(base);
  out.profile = { ...base.profile, ...(out.profile || {}) };
  out.layout = { ...DEFAULT_LAYOUT, ...(out.layout || {}) };
  out.hiddenSections = out.hiddenSections && typeof out.hiddenSections === "object" ? out.hiddenSections : {};
  if (!Array.isArray(out.education)) out.education = [];
  if (!Array.isArray(out.experience)) out.experience = [];
  if (!Array.isArray(out.projects)) out.projects = [];
  if (!Array.isArray(out.campus)) out.campus = [];
  if (!Array.isArray(out.skills)) out.skills = [];
  if (!Array.isArray(out.awards)) out.awards = [];
  if (!Array.isArray(out.summary)) out.summary = [];
  return out;
}

function normalizeWorkspace(raw) {
  const ws = raw && typeof raw === "object" ? raw : createBlankWorkspace();
  ws.version = 2;
  if (typeof ws.sharedPhotoDataUri !== "string") ws.sharedPhotoDataUri = "";
  if (!Array.isArray(ws.versions) || ws.versions.length === 0) {
    ws.versions = createBlankWorkspace().versions;
  }
  ws.versions.forEach((v) => {
    v.data = ensureVersionData(v.data);
  });
  if (!ws.versions.some((v) => v.id === ws.activeId)) {
    ws.activeId = ws.versions[0].id;
  }
  return ws;
}

function convertStandardResumeToEditorData(parsed) {
  const next = createBlankResumeData();
  next.profile = { ...next.profile, ...(parsed.profile || {}) };
  next.education = (parsed.education || []).map((x) => {
    const rawN = String(x.notes || "").trim();
    const fmtN = rawN.startsWith("主修：") ? "主修课程：" + rawN.slice(3) : rawN;
    const notes = x.gpa && !fmtN.includes("GPA") ? "GPA：" + x.gpa + (fmtN ? "；" + fmtN : "") : fmtN;
    return { school: x.school || "", degree: x.degree || "", period: x.period || "", gpa: x.gpa || "", notes, hidden: false };
  });
  next.experience = (parsed.experience || []).map((x) => ({
    company: x.company || "",
    role: x.role || "",
    period: x.period || "",
    location: x.location || "",
    bullets: (x.bullets || []).map((b) => ({ text: typeof b === "string" ? b : b.text || "", hidden: Boolean(b?.hidden) })),
    hidden: Boolean(x.hidden),
  }));
  next.projects = (parsed.projects || []).map((p) => {
    const raw = String(p.desc || "");
    const i1 = raw.indexOf("项目简介：");
    const i2 = raw.indexOf("职能贡献：");
    let intro = raw;
    let contrib = "";
    if (i1 !== -1 && i2 !== -1 && i2 > i1) {
      intro = raw.slice(i1 + 5, i2).trim();
      contrib = raw.slice(i2 + 5).trim();
    } else if (i1 !== -1) {
      intro = raw.slice(i1 + 5).trim();
    }
    return { name: p.name || "", role: p.role || "", period: p.period || "", stack: p.stack || [], intro, contrib, link: p.link || "", hidden: Boolean(p.hidden) };
  });
  next.campus = (parsed.campus || []).map((c) => ({
    org: c.org || "",
    role: c.role || "",
    period: c.period || "",
    bullets: (c.bullets || []).map((b) => ({ text: typeof b === "string" ? b : b.text || "", hidden: Boolean(b?.hidden) })),
    hidden: Boolean(c.hidden),
  }));
  next.skills = (parsed.skills || []).map((s) => ({
    category: s.category || "",
    text: Array.isArray(s.items) ? (s.items.length === 1 ? s.items[0] : s.items.join("、")) : String(s.text || ""),
    hidden: Boolean(s.hidden),
  }));
  next.awards = [
    ...(parsed.awards || []).map((a) => ({ text: a.title ? a.title + (a.year ? "（" + a.year + "）" : "") : String(a.text || ""), hidden: Boolean(a.hidden) })),
    ...(parsed.certifications || []).map((c) => ({ text: c.name + (c.detail ? "：" + c.detail : ""), hidden: false })),
  ];
  next.summary = String(parsed.summary || "")
    .split(/\n+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((text) => ({ text, hidden: false }));
  next.hiddenSections = next.campus.length === 0 ? { campus: true } : {};
  return next;
}

/* ---------- Cloud Storage Adapters ---------- */
class ProxyAdapter {
  constructor(meta) {
    this.mode = "proxy";
    this.repoLabel = meta.repoLabel || "云端私有仓库";
    this.branch = meta.branch || "main";
    this.filePath = meta.filePath || "resume-workspace.json";
  }

  async fetchWorkspace(ref = "") {
    const qs = ref ? `?ref=${encodeURIComponent(ref)}` : "";
    const res = await fetch(`/api/workspace${qs}`, { credentials: "same-origin", cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.message || `读取失败（HTTP ${res.status}）`);
      err.status = res.status;
      err.code = data.error;
      throw err;
    }
    return data;
  }

  async saveWorkspace(workspace, sha, message) {
    const res = await fetch("/api/workspace", {
      method: "PUT",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workspace, sha, message }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.message || `保存失败（HTTP ${res.status}）`);
      err.status = res.status;
      err.code = data.error;
      throw err;
    }
    return data;
  }

  async fetchHistory(limit = 25) {
    const res = await fetch(`/api/history?limit=${limit}`, { credentials: "same-origin", cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.message || `获取历史失败（HTTP ${res.status}）`);
      err.status = res.status;
      throw err;
    }
    return data.commits || [];
  }

  async logout() {
    await fetch("/api/logout", { method: "POST", credentials: "same-origin" }).catch(() => {});
  }
}

class DirectGitHubAdapter {
  constructor({ repo, branch, filePath, token }) {
    this.mode = "direct";
    const stripWrappers = (v) => String(v || "").trim().replace(/^[`"'“”‘’]+|[`"'“”‘’]+$/g, "").trim();
    const cleanRepo = stripWrappers(repo).replace(/^https?:\/\/github\.com\//i, "").replace(/\.git$/i, "").replace(/^\/+|\/+$/g, "");
    const [owner, repoName] = cleanRepo.split("/").map((s) => s.trim());
    if (!owner || !repoName) throw new Error("仓库格式应为 owner/repo");
    this.owner = owner;
    this.repo = repoName;
    this.repoLabel = `${owner}/${repoName}`;
    this.branch = stripWrappers(branch || "main") || "main";
    this.filePath = stripWrappers(filePath || "resume-workspace.json").replace(/^\/+/, "") || "resume-workspace.json";
    const cleanToken = stripWrappers(token).replace(/^Bearer\s+/i, "").trim();
    if (!cleanToken) throw new Error("请输入 GitHub 个人访问令牌（PAT）。");
    if (!/^[\x21-\x7E]+$/.test(cleanToken)) {
      throw new Error("GitHub 令牌包含中文、空格或非法字符。请填入 GitHub 生成的纯英文令牌（通常以 github_pat_ 或 ghp_ 开头），不要填自定义中文密码。");
    }
    this.token = cleanToken;
  }

  encodePath() {
    return this.filePath.split("/").filter(Boolean).map(encodeURIComponent).join("/");
  }

  async ghFetch(endpoint, options = {}) {
    return fetch(`https://api.github.com${endpoint}`, {
      cache: "no-store",
      ...options,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${this.token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options.headers || {}),
      },
    });
  }

  async verifyRepoAccess() {
    const res = await this.ghFetch(`/repos/${encodeURIComponent(this.owner)}/${encodeURIComponent(this.repo)}`);
    if (!res.ok) {
      if (res.status === 401) throw new Error("GitHub 令牌无效或已过期（HTTP 401）。");
      if (res.status === 404) throw new Error("找不到该私有仓库，或令牌未授予该仓库权限（HTTP 404）。");
      throw new Error(`连接 GitHub 仓库失败（HTTP ${res.status}）。`);
    }
    return res.json();
  }

  async fetchWorkspace(ref = "") {
    const targetRef = ref || this.branch;
    const res = await this.ghFetch(
      `/repos/${encodeURIComponent(this.owner)}/${encodeURIComponent(this.repo)}/contents/${this.encodePath()}?ref=${encodeURIComponent(targetRef)}`,
    );
    if (res.status === 404) {
      return { exists: false, sha: null, workspace: null };
    }
    if (!res.ok) {
      const err = new Error(`读取 GitHub 文件失败（HTTP ${res.status}）`);
      err.status = res.status;
      throw err;
    }
    const payload = await res.json();
    let rawText = "";
    if (payload.content) {
      rawText = base64ToUtf8(payload.content);
    } else if (payload.sha) {
      const blobRes = await this.ghFetch(
        `/repos/${encodeURIComponent(this.owner)}/${encodeURIComponent(this.repo)}/git/blobs/${encodeURIComponent(payload.sha)}`,
      );
      if (!blobRes.ok) throw new Error(`读取大文件内容失败（HTTP ${blobRes.status}）`);
      const blob = await blobRes.json();
      rawText = base64ToUtf8(blob.content || "");
    }
    return { exists: true, sha: payload.sha, ref: targetRef, workspace: JSON.parse(rawText) };
  }

  async saveWorkspace(workspace, sha, message) {
    const serialized = JSON.stringify(workspace, null, 2);
    const body = {
      message: message || `update: resume workspace (${formatLocalTime()})`,
      content: utf8ToBase64(serialized),
      branch: this.branch,
    };
    if (sha) body.sha = sha;
    const res = await this.ghFetch(
      `/repos/${encodeURIComponent(this.owner)}/${encodeURIComponent(this.repo)}/contents/${this.encodePath()}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    );
    if (res.status === 409 || res.status === 422) {
      const err = new Error("远端仓库已有更新（SHA 冲突）");
      err.status = 409;
      err.code = "CONFLICT";
      throw err;
    }
    if (!res.ok) {
      const err = new Error(`写入 GitHub 失败（HTTP ${res.status}）`);
      err.status = res.status;
      throw err;
    }
    const saved = await res.json();
    return {
      ok: true,
      sha: saved.content?.sha || null,
      commit: {
        sha: saved.commit?.sha || null,
        shortSha: saved.commit?.sha ? saved.commit.sha.slice(0, 7) : "",
        message: saved.commit?.message || body.message,
        date: saved.commit?.committer?.date || new Date().toISOString(),
      },
    };
  }

  async fetchHistory(limit = 25) {
    const res = await this.ghFetch(
      `/repos/${encodeURIComponent(this.owner)}/${encodeURIComponent(this.repo)}/commits?path=${encodeURIComponent(this.filePath)}&sha=${encodeURIComponent(this.branch)}&per_page=${limit}`,
    );
    if (res.status === 404 || res.status === 409) return [];
    if (!res.ok) throw new Error(`获取 Git 历史失败（HTTP ${res.status}）`);
    const raw = await res.json();
    return Array.isArray(raw)
      ? raw.map((c) => ({
          sha: c.sha,
          shortSha: String(c.sha || "").slice(0, 7),
          message: c.commit?.message || "",
          date: c.commit?.committer?.date || c.commit?.author?.date || "",
          author: c.commit?.author?.name || c.author?.login || "",
        }))
      : [];
  }

  async logout() {
    sessionStorage.removeItem(DIRECT_CFG_KEY);
    localStorage.removeItem(DIRECT_CFG_KEY);
  }
}

/* ---------- DOM Elements ---------- */
const authScreen = document.getElementById("authScreen");
const appShell = document.getElementById("appShell");
const tabProxyMode = document.getElementById("tabProxyMode");
const tabDirectMode = document.getElementById("tabDirectMode");
const proxyLoginForm = document.getElementById("proxyLoginForm");
const directLoginForm = document.getElementById("directLoginForm");
const proxyPasswordInput = document.getElementById("proxyPassword");
const proxyRememberInput = document.getElementById("proxyRemember");
const btnProxyLogin = document.getElementById("btnProxyLogin");
const directRepoInput = document.getElementById("directRepo");
const directBranchInput = document.getElementById("directBranch");
const directPathInput = document.getElementById("directPath");
const directTokenInput = document.getElementById("directToken");
const directRememberInput = document.getElementById("directRemember");
const btnDirectLogin = document.getElementById("btnDirectLogin");
const authAlert = document.getElementById("authAlert");

const repoBadge = document.getElementById("repoBadge");
const syncPill = document.getElementById("syncPill");
const autoSyncCheck = document.getElementById("autoSyncCheck");
const btnSyncNow = document.getElementById("btnSyncNow");
const btnPullLatest = document.getElementById("btnPullLatest");
const btnHistory = document.getElementById("btnHistory");
const btnLogout = document.getElementById("btnLogout");

const versionBar = document.getElementById("versionBar");
const editorToolbar = document.getElementById("editorToolbar");
const versionTabsEl = document.getElementById("versionTabs");
const btnDuplicate = document.getElementById("btnDuplicate");
const btnRename = document.getElementById("btnRename");
const btnDeleteVer = document.getElementById("btnDeleteVer");

const pageStatusEl = document.getElementById("pageStatus");
const fontSlider = document.getElementById("fontSlider");
const lhSlider = document.getElementById("lhSlider");
const fontVal = document.getElementById("fontVal");
const lhVal = document.getElementById("lhVal");
const btnCompact = document.getElementById("btnCompact");
const btnStandard = document.getElementById("btnStandard");
const btnPreview = document.getElementById("btnPreview");
const btnExportJson = document.getElementById("btnExportJson");
const btnBackupAll = document.getElementById("btnBackupAll");
const btnImportJson = document.getElementById("btnImportJson");
const btnPrint = document.getElementById("btnPrint");

const historyPreviewBanner = document.getElementById("historyPreviewBanner");
const historyPreviewLabel = document.getElementById("historyPreviewLabel");
const btnRestoreSnapshot = document.getElementById("btnRestoreSnapshot");
const btnExitSnapshot = document.getElementById("btnExitSnapshot");
const hintBar = document.getElementById("hintBar");
const hiddenSecChipsEl = document.getElementById("hiddenSecChips");

const initPanel = document.getElementById("initPanel");
const initPanelDesc = document.getElementById("initPanelDesc");
const btnInitImport = document.getElementById("btnInitImport");
const btnInitBlank = document.getElementById("btnInitBlank");

const canvasWrap = document.getElementById("canvasWrap");
const pageShell = document.getElementById("pageShell");
const pageEl = document.getElementById("resumePage");
const jsonFileInput = document.getElementById("jsonFileInput");
const photoFileInput = document.getElementById("photoFileInput");

const historyDrawerBackdrop = document.getElementById("historyDrawerBackdrop");
const historyList = document.getElementById("historyList");
const btnCloseHistory = document.getElementById("btnCloseHistory");
const conflictModal = document.getElementById("conflictModal");
const btnConflictExport = document.getElementById("btnConflictExport");
const btnConflictPull = document.getElementById("btnConflictPull");
const btnConflictForce = document.getElementById("btnConflictForce");
const toastEl = document.getElementById("toast");

/* ---------- App Runtime State ---------- */
let adapter = null;
let workspace = null;
let remoteSha = null;
let dirty = false;
let isSyncing = false;
let resyncQueued = false;
let autoSyncTimer = null;
let lastSyncedAt = "";
let snapshotPreview = null; // { commit, workspace }
let toastTimer = null;
let proxyAvailable = false;
let importTargetIsInit = false;

function showToast(msg, duration = 2600) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), duration);
}

function setAuthAlert(msg, type = "error") {
  if (!msg) {
    authAlert.classList.add("hidden");
    authAlert.textContent = "";
    return;
  }
  authAlert.textContent = msg;
  authAlert.className = `auth-alert ${type}`;
}

function setAuthMode(mode) {
  setAuthAlert("");
  const isProxy = mode === "proxy";
  tabProxyMode.classList.toggle("active", isProxy);
  tabDirectMode.classList.toggle("active", !isProxy);
  proxyLoginForm.classList.toggle("hidden", !isProxy);
  directLoginForm.classList.toggle("hidden", isProxy);
}

function draftKey() {
  return adapter ? `${DRAFT_PREFIX}${adapter.repoLabel}:${adapter.filePath}` : "";
}

function saveLocalDraft() {
  if (!workspace || !adapter || snapshotPreview) return;
  try {
    sessionStorage.setItem(draftKey(), JSON.stringify({ sha: remoteSha, updatedAt: Date.now(), workspace }));
  } catch (_) {}
}

function clearLocalDraft() {
  if (!adapter) return;
  try {
    sessionStorage.removeItem(draftKey());
  } catch (_) {}
}

function readLocalDraft() {
  if (!adapter) return null;
  try {
    const raw = sessionStorage.getItem(draftKey());
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function updateSyncUi(stateType, text) {
  syncPill.className = `sync-pill ${stateType}`;
  syncPill.textContent = text;
  btnSyncNow.disabled = isSyncing || Boolean(snapshotPreview) || !workspace;
}

function getCurrentWorkspace() {
  return snapshotPreview ? snapshotPreview.workspace : workspace;
}

function getActiveVersion() {
  const ws = getCurrentWorkspace();
  if (!ws) return null;
  return ws.versions.find((v) => v.id === ws.activeId) || ws.versions[0];
}

function markDirty(reason) {
  if (snapshotPreview || !workspace) return;
  dirty = true;
  const active = getActiveVersion();
  if (active) active.updatedAt = new Date().toISOString();
  saveLocalDraft();
  updateSyncUi("dirty", reason ? `${reason} · 待同步` : "有未同步修改 · 点此同步");
  if (autoSyncCheck.checked) {
    clearTimeout(autoSyncTimer);
    autoSyncTimer = setTimeout(() => {
      if (dirty && !isSyncing && !snapshotPreview) {
        syncToCloud({ silent: true });
      }
    }, AUTO_SYNC_DEBOUNCE_MS);
  }
}

/* ---------- Sync Operations ---------- */
async function syncToCloud({ customMessage = "", forceOverwrite = false, silent = false } = {}) {
  if (!adapter || !workspace || snapshotPreview) return;
  if (isSyncing) {
    resyncQueued = true;
    return;
  }
  clearTimeout(autoSyncTimer);
  isSyncing = true;
  updateSyncUi("syncing", "正在推送到 GitHub...");
  try {
    let shaToUse = remoteSha;
    if (forceOverwrite) {
      const latest = await adapter.fetchWorkspace();
      shaToUse = latest.sha || null;
    }
    const active = getActiveVersion();
    const commitMsg = customMessage || `update: ${active ? active.name : "resume"} (${formatLocalTime().slice(0, 16)})`;
    const res = await adapter.saveWorkspace(workspace, shaToUse, commitMsg);
    remoteSha = res.sha || remoteSha;
    dirty = false;
    lastSyncedAt = res.commit?.date || new Date().toISOString();
    clearLocalDraft();
    updateSyncUi("synced", `已同步 · ${formatClock(lastSyncedAt)}`);
    if (!silent) {
      showToast(`已提交到 GitHub（${res.commit?.shortSha || "saved"}）`);
    }
  } catch (err) {
    if (err.status === 401) {
      showToast("登录状态已过期，请重新登录");
      await handleLogout(false);
      return;
    }
    if (err.status === 409 || err.code === "CONFLICT") {
      updateSyncUi("conflict", "远端有更新冲突 · 点击处理");
      conflictModal.classList.remove("hidden");
    } else {
      updateSyncUi("dirty", "同步失败 · 点击重试");
      showToast(err.message || "同步失败，改动已暂存在当前标签页");
    }
  } finally {
    isSyncing = false;
    btnSyncNow.disabled = Boolean(snapshotPreview) || !workspace;
    if (resyncQueued && dirty && !snapshotPreview) {
      resyncQueued = false;
      syncToCloud({ silent: true });
    }
  }
}

async function loadRemoteWorkspace({ forcePull = false } = {}) {
  if (!adapter) return;
  if (dirty && !forcePull) {
    if (!confirm("当前有尚未推送到 GitHub 的本地改动。确定拉取远端最新版并丢弃未推送的改动吗？")) return;
  }
  updateSyncUi("syncing", "正在从 GitHub 拉取...");
  try {
    const res = await adapter.fetchWorkspace();
    if (!res.exists || !res.workspace) {
      workspace = null;
      remoteSha = null;
      dirty = false;
      showInitPanel();
      updateSyncUi("dirty", "待初始化文件");
      return;
    }
    remoteSha = res.sha;
    const remoteWs = normalizeWorkspace(res.workspace);

    const draft = !forcePull ? readLocalDraft() : null;
    if (draft && draft.workspace && draft.sha === remoteSha) {
      const restoreDraft = confirm("检测到当前浏览器标签页有一份未推送的本地草稿（基于同一远端版本），是否恢复该草稿？");
      if (restoreDraft) {
        workspace = normalizeWorkspace(draft.workspace);
        dirty = true;
        showEditorPanel();
        render();
        updateSyncUi("dirty", "已恢复未同步草稿 · 点此同步");
        return;
      }
      clearLocalDraft();
    }

    workspace = remoteWs;
    dirty = false;
    snapshotPreview = null;
    exitSnapshotUi();
    showEditorPanel();
    render();
    lastSyncedAt = new Date().toISOString();
    updateSyncUi("synced", `已同步 · ${formatClock(lastSyncedAt)}`);
    if (forcePull) showToast("已拉取 GitHub 最新版本");
  } catch (err) {
    if (err.status === 401) {
      await handleLogout(false);
      setAuthAlert("登录已过期，请重新登录。");
      return;
    }
    updateSyncUi("conflict", "拉取失败 · 点击重试");
    showToast(err.message || "拉取 GitHub 失败");
  }
}

function showInitPanel() {
  initPanelDesc.innerHTML = `当前仓库 <code>${escapeHtml(adapter.repoLabel)}</code> 中还没有 <code>${escapeHtml(adapter.filePath)}</code>。你可以直接导入本机生成的全版本简历 JSON，或从空白模板创建首次提交。`;
  initPanel.classList.remove("hidden");
  canvasWrap.classList.add("hidden");
  versionBar.classList.add("hidden");
  editorToolbar.classList.add("hidden");
  hintBar.classList.add("hidden");
}

function showEditorPanel() {
  initPanel.classList.add("hidden");
  canvasWrap.classList.remove("hidden");
  versionBar.classList.remove("hidden");
  editorToolbar.classList.remove("hidden");
  hintBar.classList.remove("hidden");
}

function exitSnapshotUi() {
  snapshotPreview = null;
  historyPreviewBanner.classList.add("hidden");
  document.body.classList.remove("preview-mode");
  btnPreview.classList.remove("active");
  btnPreview.textContent = "预览纯洁版";
}

/* ---------- Git History Drawer ---------- */
async function openHistoryDrawer() {
  if (!adapter) return;
  historyDrawerBackdrop.classList.remove("hidden");
  historyList.innerHTML = '<p style="color:#64748B;font-size:13px;">正在从私有仓库加载提交历史...</p>';
  try {
    const commits = await adapter.fetchHistory(30);
    if (!commits.length) {
      historyList.innerHTML = '<p style="color:#64748B;font-size:13px;">暂无提交记录。首次同步后这里会自动列出每次修改历史。</p>';
      return;
    }
    historyList.innerHTML = commits
      .map(
        (c, idx) => `
        <div class="commit-item">
          <div class="commit-msg">${escapeHtml(c.message || "update resume")}</div>
          <div class="commit-meta">
            <span>${escapeHtml(formatLocalTime(c.date))}</span>
            <span class="commit-sha">${escapeHtml(c.shortSha)}</span>
          </div>
          <div class="commit-actions">
            <button type="button" class="btn" data-hist-preview="${escapeHtml(c.sha)}" data-hist-short="${escapeHtml(c.shortSha)}" data-hist-date="${escapeHtml(formatLocalTime(c.date))}">
              ${idx === 0 ? "查看最新版" : "预览此历史版"}
            </button>
          </div>
        </div>`,
      )
      .join("");
  } catch (err) {
    historyList.innerHTML = `<p style="color:#991B1B;font-size:13px;">加载历史失败：${escapeHtml(err.message)}</p>`;
  }
}

historyList.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-hist-preview]");
  if (!btn || !adapter) return;
  const commitSha = btn.dataset.histPreview;
  const shortSha = btn.dataset.histShort;
  const commitDate = btn.dataset.histDate;
  btn.disabled = true;
  btn.textContent = "加载中...";
  try {
    const res = await adapter.fetchWorkspace(commitSha);
    if (!res.exists || !res.workspace) {
      showToast("该提交中不存在简历文件");
      return;
    }
    snapshotPreview = {
      commit: { sha: commitSha, shortSha, date: commitDate },
      workspace: normalizeWorkspace(res.workspace),
    };
    historyDrawerBackdrop.classList.add("hidden");
    historyPreviewLabel.textContent = `正在只读预览历史提交 ${shortSha}（${commitDate}）`;
    historyPreviewBanner.classList.remove("hidden");
    document.body.classList.add("preview-mode");
    showEditorPanel();
    render();
    updateSyncUi("synced", `历史预览 · ${shortSha}`);
  } catch (err) {
    showToast(err.message || "加载历史版本失败");
  } finally {
    btn.disabled = false;
  }
});

btnRestoreSnapshot.addEventListener("click", async () => {
  if (!snapshotPreview) return;
  const { shortSha, date } = snapshotPreview.commit;
  if (!confirm(`确定恢复到历史提交 ${shortSha}（${date}）并作为新提交推送到 GitHub 吗？`)) return;
  workspace = deepClone(snapshotPreview.workspace);
  exitSnapshotUi();
  render();
  await syncToCloud({ customMessage: `restore: rollback to ${shortSha}` });
});

btnExitSnapshot.addEventListener("click", () => {
  exitSnapshotUi();
  if (workspace) {
    render();
    updateSyncUi(dirty ? "dirty" : "synced", dirty ? "有未同步修改 · 点此同步" : `已同步 · ${formatClock(lastSyncedAt)}`);
  }
});

/* ---------- Rendering (1:1 Overleaf Resume Fidelity) ---------- */
function renderVersionTabs() {
  const ws = getCurrentWorkspace();
  const active = getActiveVersion();
  if (!ws || !active) return;
  versionTabsEl.innerHTML =
    '<span class="version-label">简历存档：</span>' +
    ws.versions
      .map(
        (v) =>
          '<button type="button" class="v-tab' +
          (v.id === active.id ? " active" : "") +
          '" data-ver-id="' +
          escapeHtml(v.id) +
          '">' +
          "<span>" +
          escapeHtml(v.name) +
          "</span>" +
          (v.tag ? '<span class="v-tag">· ' + escapeHtml(v.tag) + "</span>" : "") +
          "</button>",
      )
      .join("");
  const locked = Boolean(snapshotPreview);
  btnDuplicate.disabled = locked;
  btnRename.disabled = locked;
  btnDeleteVer.disabled = locked || ws.versions.length <= 1;
  document.title = (active.data?.profile?.name || "简历") + " - " + active.name;
}

function applyLayoutVars(state) {
  const root = document.documentElement.style;
  const l = state.layout || DEFAULT_LAYOUT;
  root.setProperty("--base-size", l.fontSize + "pt");
  root.setProperty("--line-height", String(l.lineHeight));
  root.setProperty("--section-gap", l.sectionGap + "mm");
  root.setProperty("--entry-gap", l.entryGap + "mm");
  root.setProperty("--bullet-gap", l.bulletGap + "mm");
  root.setProperty("--page-pad-y", l.pagePadY + "mm");
  root.setProperty("--page-pad-x", l.pagePadX + "mm");
  fontSlider.value = String(l.fontSize);
  lhSlider.value = String(l.lineHeight);
  fontVal.textContent = Number(l.fontSize).toFixed(2) + "pt";
  lhVal.textContent = Number(l.lineHeight).toFixed(2);
}

function updatePageGuides() {
  pageShell.querySelectorAll(".page-guide").forEach((el) => el.remove());
  const rect = pageEl.getBoundingClientRect();
  if (!rect.width) return;
  const pxPerMm = rect.width / 210;
  const heightMm = pageEl.scrollHeight / pxPerMm;
  const pages = Math.max(1, Math.ceil((heightMm - 1.5) / 297));
  if (pages === 1) {
    pageStatusEl.textContent = "1 页 A4（约 " + heightMm.toFixed(0) + " / 297 mm）";
    pageStatusEl.classList.remove("multi");
  } else {
    pageStatusEl.textContent = pages + " 页 A4（约 " + heightMm.toFixed(0) + " mm）";
    pageStatusEl.classList.add("multi");
  }
  for (let p = 1; p < pages; p += 1) {
    const guide = document.createElement("div");
    guide.className = "page-guide";
    guide.style.top = p * 297 * pxPerMm + "px";
    guide.innerHTML = "<span>第 " + p + " 页 A4 底部边界（297mm）</span>";
    pageShell.appendChild(guide);
  }
}

function sectionCtrl(state, sectionKey, addLabel) {
  const isHidden = Boolean(state.hiddenSections[sectionKey]);
  return (
    '<div class="ctrl-bar" contenteditable="false">' +
    (addLabel ? '<button type="button" class="mini-btn" data-act="add-entry" data-sec="' + sectionKey + '">+ ' + addLabel + "</button>" : "") +
    '<button type="button" class="mini-btn" data-act="toggle-sec" data-sec="' + sectionKey + '">' + (isHidden ? "显示板块" : "隐藏板块") + "</button>" +
    "</div>"
  );
}

function entryCtrl(state, sectionKey, idx, len, allowBullet) {
  const item = state[sectionKey][idx];
  return (
    '<div class="ctrl-bar" contenteditable="false">' +
    (allowBullet ? '<button type="button" class="mini-btn" data-act="add-bullet" data-sec="' + sectionKey + '" data-idx="' + idx + '">+要点</button>' : "") +
    (idx > 0 ? '<button type="button" class="mini-btn" data-act="move-entry" data-sec="' + sectionKey + '" data-idx="' + idx + '" data-dir="-1">上移</button>' : "") +
    (idx < len - 1 ? '<button type="button" class="mini-btn" data-act="move-entry" data-sec="' + sectionKey + '" data-idx="' + idx + '" data-dir="1">下移</button>' : "") +
    '<button type="button" class="mini-btn" data-act="toggle-entry" data-sec="' + sectionKey + '" data-idx="' + idx + '">' + (item.hidden ? "显示" : "隐藏") + "</button>" +
    '<button type="button" class="mini-btn del" data-act="del-entry" data-sec="' + sectionKey + '" data-idx="' + idx + '">删除</button>' +
    "</div>"
  );
}

function bulletCtrl(state, sectionKey, idx, bIdx, len) {
  const bullet = state[sectionKey][idx].bullets[bIdx];
  return (
    '<div class="ctrl-bar" contenteditable="false">' +
    (bIdx > 0 ? '<button type="button" class="mini-btn" data-act="move-bullet" data-sec="' + sectionKey + '" data-idx="' + idx + '" data-bidx="' + bIdx + '" data-dir="-1">上移</button>' : "") +
    (bIdx < len - 1 ? '<button type="button" class="mini-btn" data-act="move-bullet" data-sec="' + sectionKey + '" data-idx="' + idx + '" data-bidx="' + bIdx + '" data-dir="1">下移</button>' : "") +
    '<button type="button" class="mini-btn" data-act="toggle-bullet" data-sec="' + sectionKey + '" data-idx="' + idx + '" data-bidx="' + bIdx + '">' + (bullet.hidden ? "显示" : "隐藏") + "</button>" +
    '<button type="button" class="mini-btn del" data-act="del-bullet" data-sec="' + sectionKey + '" data-idx="' + idx + '" data-bidx="' + bIdx + '">删除</button>' +
    "</div>"
  );
}

function flatItemCtrl(state, sectionKey, idx, len) {
  const item = state[sectionKey][idx];
  return (
    '<div class="ctrl-bar" contenteditable="false">' +
    (idx > 0 ? '<button type="button" class="mini-btn" data-act="move-entry" data-sec="' + sectionKey + '" data-idx="' + idx + '" data-dir="-1">上移</button>' : "") +
    (idx < len - 1 ? '<button type="button" class="mini-btn" data-act="move-entry" data-sec="' + sectionKey + '" data-idx="' + idx + '" data-dir="1">下移</button>' : "") +
    '<button type="button" class="mini-btn" data-act="toggle-entry" data-sec="' + sectionKey + '" data-idx="' + idx + '">' + (item.hidden ? "显示" : "隐藏") + "</button>" +
    '<button type="button" class="mini-btn del" data-act="del-entry" data-sec="' + sectionKey + '" data-idx="' + idx + '">删除</button>' +
    "</div>"
  );
}

function renderSectionBar(state, iconKey, title, secKey, addLabel) {
  return (
    '<div class="section-bar">' +
    '<div class="section-badge"><span class="section-icon">' + ICONS[iconKey] + "</span><span>" + escapeHtml(title) + "</span></div>" +
    '<div class="section-rule"></div>' +
    sectionCtrl(state, secKey, addLabel) +
    "</div>"
  );
}

function render() {
  const ws = getCurrentWorkspace();
  const active = getActiveVersion();
  if (!ws || !active) return;
  const state = active.data;
  const p = state.profile;
  const readOnly = document.body.classList.contains("preview-mode") || Boolean(snapshotPreview);
  const editable = readOnly ? "false" : "true";
  const photoUri = state.photoDataUri || ws.sharedPhotoDataUri || "";

  renderVersionTabs();
  applyLayoutVars(state);

  const headerHtml =
    '<header class="header">' +
    '<div class="name" contenteditable="' + editable + '" data-bind="profile.name">' + escapeHtml(p.name) + "</div>" +
    '<div class="job-title" contenteditable="' + editable + '" data-bind="profile.title">' + escapeHtml(p.title) + "</div>" +
    '<div class="meta-grid">' +
    '<div class="meta-cell"><span class="meta-icon">' + ICONS.user + '</span><strong class="lead">年龄：</strong><span class="meta-val" contenteditable="' + editable + '" data-bind="profile.age">' + escapeHtml(p.age) + "</span></div>" +
    '<div class="meta-cell"><span class="meta-icon">' + ICONS.flag + '</span><strong class="lead">政治面貌：</strong><span class="meta-val" contenteditable="' + editable + '" data-bind="profile.politicalStatus">' + escapeHtml(p.politicalStatus) + "</span></div>" +
    '<div class="meta-cell"><span class="meta-icon">' + ICONS.phone + '</span><strong class="lead">电话：</strong><span class="meta-val link-color" contenteditable="' + editable + '" data-bind="profile.phone">' + escapeHtml(p.phone) + "</span></div>" +
    '<div class="meta-cell"><span class="meta-icon">' + ICONS.mail + '</span><strong class="lead">邮箱：</strong><span class="meta-val link-color" contenteditable="' + editable + '" data-bind="profile.email">' + escapeHtml(p.email) + "</span></div>" +
    '<div class="meta-cell meta-span2"><span class="meta-icon">' + ICONS.github + '</span><strong class="lead">GitHub：</strong><span class="meta-val link-color" contenteditable="' + editable + '" data-bind="profile.github">' + escapeHtml(p.github) + "</span></div>" +
    "</div>" +
    '<div class="photo-box" id="photoBox" title="点击上传或更换证件照">' +
    (photoUri ? '<img src="' + photoUri + '" alt="证件照" />' : '<div class="photo-placeholder">点击上传<br/>证件照</div>') +
    '<div class="photo-overlay">更换照片</div>' +
    "</div>" +
    "</header>";

  const eduHtml =
    '<section class="section' + (state.hiddenSections.education ? " is-hidden" : "") + '">' +
    renderSectionBar(state, "education", "教育背景", "education", "教育") +
    state.education
      .map(
        (edu, i) =>
          '<div class="entry' + (edu.hidden ? " is-hidden" : "") + '">' +
          entryCtrl(state, "education", i, state.education.length, false) +
          '<div class="row-3col">' +
          '<div class="col-left" contenteditable="' + editable + '" data-bind="education.' + i + '.school">' + escapeHtml(edu.school) + "</div>" +
          '<div class="col-center" contenteditable="' + editable + '" data-bind="education.' + i + '.degree">' + escapeHtml(edu.degree) + "</div>" +
          '<div class="col-right" contenteditable="' + editable + '" data-bind="education.' + i + '.period">' + escapeHtml(edu.period) + "</div>" +
          "</div>" +
          '<p class="sub-line" contenteditable="' + editable + '" data-bind="education.' + i + '.notes">' + formatLeadHtml(edu.notes) + "</p>" +
          "</div>",
      )
      .join("") +
    "</section>";

  const expHtml =
    '<section class="section' + (state.hiddenSections.experience ? " is-hidden" : "") + '">' +
    renderSectionBar(state, "experience", "实习经历", "experience", "实习") +
    state.experience
      .map(
        (exp, i) =>
          '<div class="entry' + (exp.hidden ? " is-hidden" : "") + '">' +
          entryCtrl(state, "experience", i, state.experience.length, true) +
          '<div class="row-3col">' +
          '<div class="col-left" contenteditable="' + editable + '" data-bind="experience.' + i + '.company">' + escapeHtml(exp.company) + "</div>" +
          '<div class="col-center" contenteditable="' + editable + '" data-bind="experience.' + i + '.role">' + escapeHtml(exp.role) + "</div>" +
          '<div class="col-right" contenteditable="' + editable + '" data-bind="experience.' + i + '.period">' + escapeHtml(exp.period) + "</div>" +
          "</div>" +
          '<ul class="bullets">' +
          exp.bullets
            .map(
              (b, bi) =>
                '<li class="' + (b.hidden ? "is-hidden" : "") + '">' +
                bulletCtrl(state, "experience", i, bi, exp.bullets.length) +
                '<span contenteditable="' + editable + '" data-bind="experience.' + i + ".bullets." + bi + '.text">' + formatLeadHtml(b.text) + "</span>" +
                "</li>",
            )
            .join("") +
          "</ul>" +
          "</div>",
      )
      .join("") +
    "</section>";

  const projHtml =
    '<section class="section' + (state.hiddenSections.projects ? " is-hidden" : "") + '">' +
    renderSectionBar(state, "projects", "项目经历", "projects", "项目") +
    state.projects
      .map(
        (proj, i) =>
          '<div class="entry' + (proj.hidden ? " is-hidden" : "") + '">' +
          entryCtrl(state, "projects", i, state.projects.length, false) +
          '<div class="row-3col">' +
          '<div class="col-left" contenteditable="' + editable + '" data-bind="projects.' + i + '.name">' + escapeHtml(proj.name) + "</div>" +
          '<div class="col-center" contenteditable="' + editable + '" data-bind="projects.' + i + '.role">' + escapeHtml(proj.role) + "</div>" +
          '<div class="col-right" contenteditable="' + editable + '" data-bind="projects.' + i + '.period">' + escapeHtml(proj.period) + "</div>" +
          "</div>" +
          (proj.contrib
            ? '<p class="proj-line"><strong class="lead">项目简介：</strong><span contenteditable="' + editable + '" data-bind="projects.' + i + '.intro">' + escapeHtml(proj.intro) + "</span></p>" +
              '<p class="proj-line"><strong class="lead">职能贡献：</strong><span contenteditable="' + editable + '" data-bind="projects.' + i + '.contrib">' + escapeHtml(proj.contrib) + "</span></p>"
            : '<p class="proj-line"><span contenteditable="' + editable + '" data-bind="projects.' + i + '.intro">' + escapeHtml(proj.intro) + "</span></p>") +
          "</div>",
      )
      .join("") +
    "</section>";

  const campusHtml =
    state.hiddenSections.campus && state.campus.length === 0
      ? ""
      : '<section class="section' + (state.hiddenSections.campus ? " is-hidden" : "") + '">' +
        renderSectionBar(state, "campus", "校园经历", "campus", "校园") +
        state.campus
          .map(
            (c, i) =>
              '<div class="entry' + (c.hidden ? " is-hidden" : "") + '">' +
              entryCtrl(state, "campus", i, state.campus.length, true) +
              '<div class="row-3col">' +
              '<div class="col-left" contenteditable="' + editable + '" data-bind="campus.' + i + '.org">' + escapeHtml(c.org) + "</div>" +
              '<div class="col-center" contenteditable="' + editable + '" data-bind="campus.' + i + '.role">' + escapeHtml(c.role) + "</div>" +
              '<div class="col-right" contenteditable="' + editable + '" data-bind="campus.' + i + '.period">' + escapeHtml(c.period) + "</div>" +
              "</div>" +
              '<ul class="bullets">' +
              c.bullets
                .map(
                  (b, bi) =>
                    '<li class="' + (b.hidden ? "is-hidden" : "") + '">' +
                    bulletCtrl(state, "campus", i, bi, c.bullets.length) +
                    '<span contenteditable="' + editable + '" data-bind="campus.' + i + ".bullets." + bi + '.text">' + formatLeadHtml(b.text) + "</span>" +
                    "</li>",
                )
                .join("") +
              "</ul>" +
              "</div>",
          )
          .join("") +
        "</section>";

  const skillsHtml =
    '<section class="section' + (state.hiddenSections.skills ? " is-hidden" : "") + '">' +
    renderSectionBar(state, "skills", "技能特长", "skills", "技能") +
    '<ul class="bullets">' +
    state.skills
      .map(
        (s, i) =>
          '<li class="' + (s.hidden ? "is-hidden" : "") + '">' +
          flatItemCtrl(state, "skills", i, state.skills.length) +
          '<strong class="lead" contenteditable="' + editable + '" data-bind="skills.' + i + '.category">' + escapeHtml(s.category) + "</strong>" +
          '<strong class="lead">：</strong>' +
          '<span contenteditable="' + editable + '" data-bind="skills.' + i + '.text">' + escapeHtml(s.text) + "</span>" +
          "</li>",
      )
      .join("") +
    "</ul>" +
    "</section>";

  const awardsHtml =
    '<section class="section' + (state.hiddenSections.awards ? " is-hidden" : "") + '">' +
    renderSectionBar(state, "awards", "荣誉与成果", "awards", "荣誉") +
    '<ul class="bullets">' +
    state.awards
      .map(
        (a, i) =>
          '<li class="' + (a.hidden ? "is-hidden" : "") + '">' +
          flatItemCtrl(state, "awards", i, state.awards.length) +
          '<span contenteditable="' + editable + '" data-bind="awards.' + i + '.text">' + formatLeadHtml(a.text) + "</span>" +
          "</li>",
      )
      .join("") +
    "</ul>" +
    "</section>";

  const summaryHtml =
    '<section class="section' + (state.hiddenSections.summary ? " is-hidden" : "") + '">' +
    renderSectionBar(state, "summary", "综合评价", "summary", "评价") +
    '<ul class="bullets">' +
    state.summary
      .map(
        (s, i) =>
          '<li class="' + (s.hidden ? "is-hidden" : "") + '">' +
          flatItemCtrl(state, "summary", i, state.summary.length) +
          '<span contenteditable="' + editable + '" data-bind="summary.' + i + '.text">' + escapeHtml(s.text) + "</span>" +
          "</li>",
      )
      .join("") +
    "</ul>" +
    "</section>";

  pageEl.innerHTML = headerHtml + eduHtml + expHtml + projHtml + campusHtml + skillsHtml + awardsHtml + summaryHtml;
  if (!readOnly && state.hiddenSections.campus && state.campus.length === 0) {
    hiddenSecChipsEl.innerHTML = '<button type="button" class="restore-sec-btn" data-restore-sec="campus">+ 显示并添加校园经历</button>';
  } else {
    hiddenSecChipsEl.innerHTML = "";
  }
  requestAnimationFrame(updatePageGuides);
}

function setByPath(obj, pathStr, value) {
  const keys = pathStr.split(".");
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i += 1) {
    const k = /^\d+$/.test(keys[i]) ? Number(keys[i]) : keys[i];
    cur = cur[k];
  }
  const last = /^\d+$/.test(keys[keys.length - 1]) ? Number(keys[keys.length - 1]) : keys[keys.length - 1];
  cur[last] = value;
}

/* ---------- Editor Interactions ---------- */
pageEl.addEventListener("input", (e) => {
  if (snapshotPreview || !workspace) return;
  const target = e.target.closest("[data-bind]");
  if (!target) return;
  const cleanText = target.innerText.replace(/\r?\n/g, " ").trim();
  setByPath(getActiveVersion().data, target.dataset.bind, cleanText);
  markDirty();
  requestAnimationFrame(updatePageGuides);
});

pageEl.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const target = e.target.closest("[data-bind]");
  if (!target) return;
  if (target.closest(".row-3col") || target.closest(".meta-grid") || target.classList.contains("name") || target.classList.contains("job-title")) {
    e.preventDefault();
    target.blur();
  }
});

pageEl.addEventListener("paste", (e) => {
  if (!e.target.closest("[contenteditable='true']")) return;
  e.preventDefault();
  const text = (e.clipboardData || window.clipboardData).getData("text/plain");
  document.execCommand("insertText", false, text);
});

hiddenSecChipsEl.addEventListener("click", (e) => {
  if (snapshotPreview || !workspace) return;
  const btn = e.target.closest("[data-restore-sec]");
  if (!btn) return;
  const sec = btn.dataset.restoreSec;
  const state = getActiveVersion().data;
  state.hiddenSections[sec] = false;
  if (sec === "campus" && state.campus.length === 0) {
    state.campus.push({ org: "院级学生会", role: "负责人", period: "2022.09-2023.06", bullets: [{ text: "核心工作：点击直接编辑校园经历。", hidden: false }], hidden: false });
  }
  render();
  markDirty("已显示校园经历");
});

pageEl.addEventListener("click", (e) => {
  if (snapshotPreview || !workspace) return;
  if (e.target.closest("#photoBox") && !document.body.classList.contains("preview-mode")) {
    photoFileInput.click();
    return;
  }
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const state = getActiveVersion().data;
  const act = btn.dataset.act;
  const sec = btn.dataset.sec;
  const idx = Number(btn.dataset.idx);
  const bIdx = Number(btn.dataset.bidx);
  const dir = Number(btn.dataset.dir);

  if (act === "toggle-sec") {
    state.hiddenSections[sec] = !state.hiddenSections[sec];
  } else if (act === "add-entry") {
    if (sec === "education") state.education.push({ school: "学校名称", degree: "专业（学历）", period: "202X.09-202X.06", gpa: "", notes: "主修课程：点击编辑", hidden: false });
    if (sec === "experience") state.experience.unshift({ company: "公司名称 - 部门", role: "岗位名称", period: "2026.XX-至今", location: "", bullets: [{ text: "核心职责：点击这里直接编辑工作内容与量化成果。", hidden: false }], hidden: false });
    if (sec === "projects") state.projects.unshift({ name: "项目名称", role: "项目角色", period: "2026.XX-2026.XX", stack: [], intro: "点击编辑项目背景与目标。", contrib: "1. 点击编辑个人核心贡献与成果。", link: "", hidden: false });
    if (sec === "campus") state.campus.push({ org: "学生组织名称", role: "职务", period: "202X.09-202X.06", bullets: [{ text: "核心工作：点击编辑组织与统筹成果。", hidden: false }], hidden: false });
    if (sec === "skills") state.skills.push({ category: "新技能分类", text: "点击编辑技能描述。", hidden: false });
    if (sec === "awards") state.awards.push({ text: "点击编辑奖项或证书名称。", hidden: false });
    if (sec === "summary") state.summary.push({ text: "点击编辑综合评价要点。", hidden: false });
  } else if (act === "toggle-entry") {
    state[sec][idx].hidden = !state[sec][idx].hidden;
  } else if (act === "del-entry") {
    state[sec].splice(idx, 1);
  } else if (act === "move-entry") {
    const targetIdx = idx + dir;
    if (targetIdx >= 0 && targetIdx < state[sec].length) {
      const [moved] = state[sec].splice(idx, 1);
      state[sec].splice(targetIdx, 0, moved);
    }
  } else if (act === "add-bullet") {
    state[sec][idx].bullets.push({ text: "要点标题：点击直接编辑内容。", hidden: false });
  } else if (act === "toggle-bullet") {
    state[sec][idx].bullets[bIdx].hidden = !state[sec][idx].bullets[bIdx].hidden;
  } else if (act === "del-bullet") {
    state[sec][idx].bullets.splice(bIdx, 1);
  } else if (act === "move-bullet") {
    const arr = state[sec][idx].bullets;
    const targetIdx = bIdx + dir;
    if (targetIdx >= 0 && targetIdx < arr.length) {
      const [moved] = arr.splice(bIdx, 1);
      arr.splice(targetIdx, 0, moved);
    }
  }
  render();
  markDirty("已更新内容");
});

versionTabsEl.addEventListener("click", (e) => {
  const tab = e.target.closest("[data-ver-id]");
  if (!tab) return;
  const ws = getCurrentWorkspace();
  if (!ws) return;
  const nextId = tab.dataset.verId;
  if (nextId === ws.activeId) return;
  ws.activeId = nextId;
  render();
  if (!snapshotPreview) saveLocalDraft();
});

btnDuplicate.addEventListener("click", () => {
  if (!workspace || snapshotPreview) return;
  const cur = getActiveVersion();
  const name = prompt("请输入新简历存档名称（例如：字节-AI产品经理）：", cur.name + "-定制版");
  if (!name || !name.trim()) return;
  const tag = prompt("可选：简短标签（直接回车留空）：", "") || "";
  const newId = "custom_" + Date.now();
  workspace.versions.push({
    id: newId,
    name: name.trim(),
    tag: tag.trim(),
    updatedAt: new Date().toISOString(),
    data: deepClone(cur.data),
  });
  workspace.activeId = newId;
  render();
  markDirty("已新建存档");
});

btnRename.addEventListener("click", () => {
  if (!workspace || snapshotPreview) return;
  const cur = getActiveVersion();
  const name = prompt("修改当前存档名称：", cur.name);
  if (!name || !name.trim()) return;
  cur.name = name.trim();
  renderVersionTabs();
  markDirty("已重命名");
});

btnDeleteVer.addEventListener("click", () => {
  if (!workspace || snapshotPreview || workspace.versions.length <= 1) return;
  const cur = getActiveVersion();
  if (!confirm(`确定删除存档「${cur.name}」吗？（同步后仍可在 Git 历史中找回）`)) return;
  const idx = workspace.versions.findIndex((v) => v.id === cur.id);
  workspace.versions.splice(idx, 1);
  workspace.activeId = workspace.versions[Math.max(0, idx - 1)].id;
  render();
  markDirty("已删除存档");
});

/* ---------- Photo Upload & Compression ---------- */
function compressImageFile(file, maxWidth = 480, maxHeight = 640, quality = 0.86) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("读取图片失败"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("图片格式不支持"));
      img.onload = () => {
        let { width, height } = img;
        const ratio = Math.min(1, maxWidth / width, maxHeight / height);
        width = Math.max(1, Math.round(width * ratio));
        height = Math.max(1, Math.round(height * ratio));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

photoFileInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (!file || !workspace || snapshotPreview) return;
  try {
    const dataUri = await compressImageFile(file);
    workspace.sharedPhotoDataUri = dataUri;
    getActiveVersion().data.photoDataUri = "";
    render();
    markDirty("已更换照片");
  } catch (err) {
    showToast(err.message || "图片处理失败");
  }
});

/* ---------- Layout & Export Controls ---------- */
fontSlider.addEventListener("input", () => {
  if (!workspace || snapshotPreview) return;
  const state = getActiveVersion().data;
  state.layout.fontSize = Number(fontSlider.value);
  applyLayoutVars(state);
  markDirty();
  requestAnimationFrame(updatePageGuides);
});

lhSlider.addEventListener("input", () => {
  if (!workspace || snapshotPreview) return;
  const state = getActiveVersion().data;
  state.layout.lineHeight = Number(lhSlider.value);
  applyLayoutVars(state);
  markDirty();
  requestAnimationFrame(updatePageGuides);
});

btnCompact.addEventListener("click", () => {
  if (!workspace || snapshotPreview) return;
  const state = getActiveVersion().data;
  state.layout = deepClone(COMPACT_LAYOUT);
  applyLayoutVars(state);
  markDirty("已切换紧凑排版");
  requestAnimationFrame(updatePageGuides);
});

btnStandard.addEventListener("click", () => {
  if (!workspace || snapshotPreview) return;
  const state = getActiveVersion().data;
  state.layout = deepClone(DEFAULT_LAYOUT);
  applyLayoutVars(state);
  markDirty("已恢复标准字号");
  requestAnimationFrame(updatePageGuides);
});

btnPreview.addEventListener("click", () => {
  if (snapshotPreview) return;
  const isPreview = document.body.classList.toggle("preview-mode");
  btnPreview.classList.toggle("active", isPreview);
  btnPreview.textContent = isPreview ? "返回编辑模式" : "预览纯洁版";
  render();
});

function toStandardResumeJson(state) {
  return {
    profile: { ...state.profile, avatar: null },
    education: state.education.filter((e) => !e.hidden).map(({ hidden, ...rest }) => rest),
    experience: state.experience.filter((x) => !x.hidden).map((x) => ({
      company: x.company,
      role: x.role,
      period: x.period,
      location: x.location || "",
      bullets: x.bullets.filter((b) => !b.hidden).map((b) => b.text),
    })),
    projects: state.projects.filter((p) => !p.hidden).map((p) => ({
      name: p.name,
      role: p.role,
      period: p.period,
      stack: p.stack || [],
      desc: (p.intro ? "项目简介：" + p.intro : "") + (p.contrib ? "职能贡献：" + p.contrib : ""),
      link: p.link || null,
    })),
    campus: state.campus.filter((c) => !c.hidden).map((c) => ({
      org: c.org,
      role: c.role,
      period: c.period,
      bullets: c.bullets.filter((b) => !b.hidden).map((b) => b.text),
    })),
    skills: state.skills.filter((s) => !s.hidden).map((s) => ({
      category: s.category,
      items: [s.text],
    })),
    awards: state.awards.filter((a) => !a.hidden).map((a) => ({ year: "", title: a.text })),
    certifications: [],
    summary: state.summary.filter((s) => !s.hidden).map((s) => s.text).join("\n"),
  };
}

function downloadBlob(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

btnExportJson.addEventListener("click", () => {
  const cur = getActiveVersion();
  if (!cur) return;
  const out = { ...toStandardResumeJson(cur.data), _editorMeta: { name: cur.name, tag: cur.tag }, _editorState: cur.data };
  const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  downloadBlob(`${cur.data.profile.name || "resume"}-${cur.name}-${dateTag}.json`, JSON.stringify(out, null, 2), "application/json;charset=utf-8");
});

btnBackupAll.addEventListener("click", () => {
  const ws = getCurrentWorkspace();
  if (!ws) return;
  const cur = getActiveVersion();
  const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  downloadBlob(`${cur?.data?.profile?.name || "resume"}-全部简历存档备份-${dateTag}.json`, JSON.stringify(ws, null, 2), "application/json;charset=utf-8");
});

btnImportJson.addEventListener("click", () => {
  if (snapshotPreview) return;
  importTargetIsInit = false;
  jsonFileInput.click();
});

btnInitImport.addEventListener("click", () => {
  importTargetIsInit = true;
  jsonFileInput.click();
});

btnInitBlank.addEventListener("click", async () => {
  workspace = createBlankWorkspace();
  showEditorPanel();
  render();
  await syncToCloud({ customMessage: "init: create starter resume workspace" });
});

jsonFileInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (!file) return;
  const defaultName = file.name.replace(/\.json$/i, "");
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      if (parsed && parsed.version === 2 && Array.isArray(parsed.versions) && parsed.versions.length > 0) {
        if (!importTargetIsInit && workspace && !confirm(`检测到全版本备份（共 ${parsed.versions.length} 个存档），确认替换当前工作台并准备同步到 GitHub 吗？`)) {
          return;
        }
        if (!parsed.sharedPhotoDataUri && workspace?.sharedPhotoDataUri) {
          parsed.sharedPhotoDataUri = workspace.sharedPhotoDataUri;
        }
        workspace = normalizeWorkspace(parsed);
        showEditorPanel();
        render();
        if (importTargetIsInit) {
          await syncToCloud({ customMessage: "init: import multi-version resume workspace" });
        } else {
          markDirty("已导入全版本备份");
        }
        return;
      }

      let importedData = null;
      const importedName = parsed._editorMeta?.name || defaultName;
      if (parsed._editorState && parsed._editorState.profile) {
        importedData = ensureVersionData(parsed._editorState);
      } else if (parsed.profile) {
        importedData = convertStandardResumeToEditorData(parsed);
      }
      if (!importedData) throw new Error("未识别的简历 JSON 格式");

      if (!workspace) {
        workspace = {
          version: 2,
          activeId: "import_" + Date.now(),
          sharedPhotoDataUri: "",
          versions: [{ id: "import_" + Date.now(), name: importedName, tag: "已导入", updatedAt: new Date().toISOString(), data: importedData }],
        };
        workspace.activeId = workspace.versions[0].id;
        showEditorPanel();
        render();
        await syncToCloud({ customMessage: `init: import ${importedName}` });
        return;
      }
      const newId = "import_" + Date.now();
      workspace.versions.push({
        id: newId,
        name: importedName,
        tag: "已导入",
        updatedAt: new Date().toISOString(),
        data: importedData,
      });
      workspace.activeId = newId;
      render();
      markDirty("已导入为新存档");
    } catch (err) {
      alert("JSON 解析失败：" + err.message);
    }
  };
  reader.readAsText(file, "utf-8");
});

btnPrint.addEventListener("click", () => {
  const cur = getActiveVersion();
  if (!cur) return;
  document.title = (cur.data.profile.name || "简历") + "-" + cur.name;
  window.print();
});

/* ---------- Top Cloud Bar & Modals ---------- */
btnSyncNow.addEventListener("click", (e) => {
  let customMessage = "";
  if (e.shiftKey) {
    const note = prompt("输入本次 Git 提交说明（留空使用默认时间说明）：", "");
    if (note === null) return;
    customMessage = note.trim();
  }
  syncToCloud({ customMessage });
});

syncPill.addEventListener("click", () => {
  if (syncPill.classList.contains("conflict")) {
    conflictModal.classList.remove("hidden");
  } else if (syncPill.classList.contains("dirty")) {
    syncToCloud();
  }
});

btnPullLatest.addEventListener("click", () => loadRemoteWorkspace({ forcePull: false }));
btnHistory.addEventListener("click", openHistoryDrawer);
btnCloseHistory.addEventListener("click", () => historyDrawerBackdrop.classList.add("hidden"));
historyDrawerBackdrop.addEventListener("click", (e) => {
  if (e.target === historyDrawerBackdrop) historyDrawerBackdrop.classList.add("hidden");
});

btnConflictExport.addEventListener("click", () => btnBackupAll.click());
btnConflictPull.addEventListener("click", async () => {
  conflictModal.classList.add("hidden");
  await loadRemoteWorkspace({ forcePull: true });
});
btnConflictForce.addEventListener("click", async () => {
  if (!confirm("确定以当前屏幕内容覆盖远端最新版吗？（原远端内容仍会保留在 Git 提交历史中）")) return;
  conflictModal.classList.add("hidden");
  await syncToCloud({ forceOverwrite: true });
});

autoSyncCheck.checked = localStorage.getItem(AUTO_SYNC_PREF_KEY) !== "false";
autoSyncCheck.addEventListener("change", () => {
  localStorage.setItem(AUTO_SYNC_PREF_KEY, String(autoSyncCheck.checked));
  showToast(autoSyncCheck.checked ? "已开启自动同步（停笔 12 秒自动提交）" : "已切换为手动同步（按 Cmd/Ctrl+S 提交）");
});

async function handleLogout(confirmIfDirty = true) {
  if (confirmIfDirty && dirty) {
    if (!confirm("当前还有未同步到 GitHub 的改动，退出会清空本页内存与本地草稿。确定退出吗？")) return;
  }
  clearTimeout(autoSyncTimer);
  clearLocalDraft();
  if (adapter) {
    await adapter.logout();
  }
  adapter = null;
  workspace = null;
  remoteSha = null;
  dirty = false;
  snapshotPreview = null;
  pageEl.innerHTML = "";
  versionTabsEl.innerHTML = "";
  exitSnapshotUi();
  appShell.classList.add("hidden");
  authScreen.classList.remove("hidden");
  proxyPasswordInput.value = "";
  directTokenInput.value = "";
}

btnLogout.addEventListener("click", () => handleLogout(true));

/* ---------- Auth Bootstrapping ---------- */
async function enterApp(activeAdapter) {
  adapter = activeAdapter;
  repoBadge.textContent = `${adapter.repoLabel} · ${adapter.branch}`;
  authScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  await loadRemoteWorkspace({ forcePull: false });
}

tabProxyMode.addEventListener("click", () => setAuthMode("proxy"));
tabDirectMode.addEventListener("click", () => setAuthMode("direct"));

proxyLoginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  setAuthAlert("");
  btnProxyLogin.disabled = true;
  btnProxyLogin.textContent = "验证中...";
  try {
    const res = await fetch("/api/login", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        password: proxyPasswordInput.value,
        remember: proxyRememberInput.checked,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setAuthAlert(data.message || `登录失败（HTTP ${res.status}）`, "error");
      return;
    }
    await enterApp(new ProxyAdapter(data));
  } catch (err) {
    setAuthAlert("无法连接服务端代理接口，请检查网络或切换「GitHub 令牌直连」模式。", "error");
  } finally {
    btnProxyLogin.disabled = false;
    btnProxyLogin.textContent = "登录并拉取最新简历";
  }
});

directLoginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  setAuthAlert("");
  btnDirectLogin.disabled = true;
  btnDirectLogin.textContent = "连接验证中...";
  try {
    const cfg = {
      repo: directRepoInput.value.trim(),
      branch: directBranchInput.value.trim() || "main",
      filePath: directPathInput.value.trim() || "resume-workspace.json",
      token: directTokenInput.value.trim(),
    };
    const directAdapter = new DirectGitHubAdapter(cfg);
    await directAdapter.verifyRepoAccess();
    if (directRememberInput.checked) {
      localStorage.setItem(DIRECT_CFG_KEY, JSON.stringify(cfg));
      sessionStorage.removeItem(DIRECT_CFG_KEY);
    } else {
      sessionStorage.setItem(DIRECT_CFG_KEY, JSON.stringify(cfg));
      localStorage.removeItem(DIRECT_CFG_KEY);
    }
    await enterApp(directAdapter);
  } catch (err) {
    setAuthAlert(err.message || "连接私有仓库失败，请检查仓库名和令牌权限。", "error");
  } finally {
    btnDirectLogin.disabled = false;
    btnDirectLogin.textContent = "连接私有仓库";
  }
});

window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
    if (!appShell.classList.contains("hidden") && workspace && !snapshotPreview) {
      e.preventDefault();
      syncToCloud();
    }
  }
});

window.addEventListener("beforeunload", (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = "";
  }
});

window.addEventListener("resize", () => requestAnimationFrame(updatePageGuides));

async function bootstrap() {
  // 1. Probe whether backend proxy (/api/status) is available
  try {
    const res = await fetch("/api/status", { credentials: "same-origin", cache: "no-store" });
    const contentType = res.headers.get("content-type") || "";
    if (res.ok && contentType.includes("application/json")) {
      const status = await res.json();
      proxyAvailable = Boolean(status.proxyEnabled);
      if (status.authenticated) {
        await enterApp(new ProxyAdapter(status));
        return;
      }
      if (proxyAvailable && !status.configured) {
        setAuthMode("proxy");
        const missing = Array.isArray(status.missingEnv) && status.missingEnv.length ? status.missingEnv.join(", ") : "APP_PASSWORD / GITHUB_TOKEN / GITHUB_REPO";
        setAuthAlert(`服务端代理已部署，但尚未配置环境变量：${missing}。你也可以先切到「GitHub 令牌直连」使用。`, "info");
      } else {
        setAuthMode("proxy");
      }
      return;
    }
  } catch (_) {}

  // 2. Static-only hosting (e.g. GitHub Pages): disable proxy tab and restore saved direct PAT if any
  proxyAvailable = false;
  tabProxyMode.disabled = true;
  tabProxyMode.title = "当前为纯静态部署，未启用云端代理函数";
  setAuthMode("direct");
  setAuthAlert("当前处于纯静态托管环境，请使用 GitHub Fine-grained PAT 直连你的私有仓库。", "info");

  const savedRaw = sessionStorage.getItem(DIRECT_CFG_KEY) || localStorage.getItem(DIRECT_CFG_KEY);
  if (savedRaw) {
    try {
      const saved = JSON.parse(savedRaw);
      if (saved.repo && saved.token) {
        directRepoInput.value = saved.repo;
        directBranchInput.value = saved.branch || "main";
        directPathInput.value = saved.filePath || "resume-workspace.json";
        const directAdapter = new DirectGitHubAdapter(saved);
        await directAdapter.verifyRepoAccess();
        await enterApp(directAdapter);
      }
    } catch (_) {
      sessionStorage.removeItem(DIRECT_CFG_KEY);
      localStorage.removeItem(DIRECT_CFG_KEY);
    }
  }
}

bootstrap();
