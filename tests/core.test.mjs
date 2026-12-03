import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  utf8ToBase64,
  base64ToUtf8,
  timingSafeEqualStrings,
  createSessionToken,
  verifySessionToken,
  handleApiRequest,
} from "../lib/core.mjs";
import { handleNodeRequest } from "../server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function makeSampleWorkspace(name = "测试候选人", versionName = "国央企版") {
  return {
    version: 2,
    activeId: "gov",
    sharedPhotoDataUri: "data:image/jpeg;base64,/9j/4AAQSkZJRg==",
    versions: [
      {
        id: "gov",
        name: versionName,
        tag: "通用",
        updatedAt: "2026-12-03T07:00:00.000Z",
        data: {
          profile: { name, title: "算法工程师" },
          education: [],
          experience: [],
          projects: [],
          campus: [],
          skills: [],
          awards: [],
          summary: [],
        },
      },
    ],
  };
}

function createMockGitHubFetch() {
  let currentSha = null;
  const blobs = new Map();
  const commits = [];

  return {
    blobs,
    commits,
    async fetchImpl(url, options = {}) {
      const parsed = new URL(url);
      const method = (options.method || "GET").toUpperCase();
      const p = parsed.pathname;

      if (p.includes("/contents/") && method === "GET") {
        const ref = parsed.searchParams.get("ref") || "main";
        let targetSha = currentSha;
        if (ref !== "main") {
          const commit = commits.find((c) => c.sha === ref);
          targetSha = commit ? commit.blobSha : null;
        }
        if (!targetSha) {
          return new Response(JSON.stringify({ message: "Not Found" }), { status: 404 });
        }
        const contentB64 = blobs.get(targetSha);
        const simulateLarge = parsed.searchParams.get("ref") === "large-blob-test";
        if (simulateLarge) {
          return new Response(JSON.stringify({ sha: targetSha, size: 1500000, content: "" }), { status: 200 });
        }
        return new Response(
          JSON.stringify({
            sha: targetSha,
            size: contentB64.length,
            content: contentB64.replace(/(.{60})/g, "$1\n"),
          }),
          { status: 200 },
        );
      }

      if (p.includes("/git/blobs/") && method === "GET") {
        const blobSha = p.split("/").pop();
        const contentB64 = blobs.get(blobSha);
        if (!contentB64) return new Response("Not Found", { status: 404 });
        return new Response(JSON.stringify({ sha: blobSha, content: contentB64 }), { status: 200 });
      }

      if (p.includes("/contents/") && method === "PUT") {
        const body = JSON.parse(options.body);
        if (currentSha && body.sha !== currentSha) {
          return new Response(JSON.stringify({ message: "does not match" }), { status: 409 });
        }
        const nextBlobSha = `blob_${commits.length + 1}`;
        const nextCommitSha = `commit_${commits.length + 1}_abcdef1234`;
        blobs.set(nextBlobSha, body.content);
        currentSha = nextBlobSha;
        const commitObj = {
          sha: nextCommitSha,
          blobSha: nextBlobSha,
          commit: {
            message: body.message,
            committer: { date: new Date().toISOString() },
            author: { name: "Test Bot", date: new Date().toISOString() },
          },
        };
        commits.unshift(commitObj);
        return new Response(
          JSON.stringify({
            content: { sha: nextBlobSha },
            commit: commitObj,
          }),
          { status: 200 },
        );
      }

      if (p.endsWith("/commits") && method === "GET") {
        return new Response(JSON.stringify(commits), { status: 200 });
      }

      return new Response("Unhandled mock route", { status: 500 });
    },
    setLargeBlobRef(commitSha, blobSha) {
      commits.push({ sha: commitSha, blobSha, commit: { message: "large", committer: { date: new Date().toISOString() } } });
    },
  };
}

test("utf8ToBase64 and base64ToUtf8 preserve Chinese and large payloads", () => {
  const text = JSON.stringify({ name: "简历测试中文🎉", padding: "甲乙丙丁".repeat(25000) });
  const encoded = utf8ToBase64(text);
  const decoded = base64ToUtf8(encoded);
  assert.equal(decoded, text);
});

test("timingSafeEqualStrings and HMAC session tokens validate properly", async () => {
  assert.equal(await timingSafeEqualStrings("secret-123", "secret-123"), true);
  assert.equal(await timingSafeEqualStrings("secret-123", "secret-124"), false);
  assert.equal(await timingSafeEqualStrings("short", "much-longer-string"), false);

  const env = { APP_PASSWORD: "pw", SESSION_SECRET: "super-secret-key" };
  const token = await createSessionToken(env, 60);
  assert.equal(await verifySessionToken(env, token), true);
  assert.equal(await verifySessionToken(env, token + "x"), false);
  assert.equal(await verifySessionToken({ ...env, SESSION_SECRET: "wrong-key" }, token), false);

  const expired = await createSessionToken(env, -10);
  assert.equal(await verifySessionToken(env, expired), false);
});

test("full auth, sync, conflict detection, history rollback, blob fallback, and logout lifecycle", async () => {
  const env = {
    APP_PASSWORD: "my-strong-password",
    SESSION_SECRET: "test-session-secret-32chars-minimum",
    GITHUB_TOKEN: "ghp_mock_token",
    GITHUB_REPO: "alice/resume-vault",
    GITHUB_BRANCH: "main",
    GITHUB_FILE_PATH: "resume-workspace.json",
  };
  const mockGh = createMockGitHubFetch();
  const apiOpts = { fetchImpl: mockGh.fetchImpl, skipAuthDelay: true };

  // 1. Unauthenticated status hides repo details
  const statusUnauth = await handleApiRequest(new Request("https://resume.example.com/api/status"), env, apiOpts);
  assert.equal(statusUnauth.status, 200);
  const statusBody = await statusUnauth.json();
  assert.deepEqual(statusBody, { proxyEnabled: true, configured: true, authenticated: false });

  // 2. Unauthenticated workspace access is blocked
  const blockedGet = await handleApiRequest(new Request("https://resume.example.com/api/workspace"), env, apiOpts);
  assert.equal(blockedGet.status, 401);

  // 3. Wrong password rejected
  const badLogin = await handleApiRequest(
    new Request("https://resume.example.com/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "wrong" }),
    }),
    env,
    apiOpts,
  );
  assert.equal(badLogin.status, 401);

  // 4. Correct password returns HttpOnly Secure cookie
  const goodLogin = await handleApiRequest(
    new Request("https://resume.example.com/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "my-strong-password", remember: true }),
    }),
    env,
    apiOpts,
  );
  assert.equal(goodLogin.status, 200);
  const setCookie = goodLogin.headers.get("set-cookie");
  assert.ok(setCookie.includes("HttpOnly"));
  assert.ok(setCookie.includes("Secure"));
  const cookiePair = setCookie.split(";")[0];

  // 5. Initial GET on empty repo returns exists: false
  const emptyGet = await handleApiRequest(
    new Request("https://resume.example.com/api/workspace", { headers: { Cookie: cookiePair } }),
    env,
    apiOpts,
  );
  assert.equal(emptyGet.status, 200);
  assert.equal((await emptyGet.json()).exists, false);

  // 6. First PUT creates file and returns sha + commit
  const wsV1 = makeSampleWorkspace("张三", "初版");
  const put1 = await handleApiRequest(
    new Request("https://resume.example.com/api/workspace", {
      method: "PUT",
      headers: { Cookie: cookiePair, "Content-Type": "application/json" },
      body: JSON.stringify({ workspace: wsV1, sha: null, message: "init: v1" }),
    }),
    env,
    apiOpts,
  );
  assert.equal(put1.status, 200);
  const put1Data = await put1.json();
  assert.equal(put1Data.sha, "blob_1");
  const commit1Sha = put1Data.commit.sha;

  // 7. Second PUT with valid sha succeeds
  const wsV2 = makeSampleWorkspace("张三", "二版");
  const put2 = await handleApiRequest(
    new Request("https://resume.example.com/api/workspace", {
      method: "PUT",
      headers: { Cookie: cookiePair, "Content-Type": "application/json" },
      body: JSON.stringify({ workspace: wsV2, sha: put1Data.sha, message: "update: v2" }),
    }),
    env,
    apiOpts,
  );
  assert.equal(put2.status, 200);
  assert.equal((await put2.json()).sha, "blob_2");

  // 8. Stale sha returns 409 CONFLICT
  const conflictPut = await handleApiRequest(
    new Request("https://resume.example.com/api/workspace", {
      method: "PUT",
      headers: { Cookie: cookiePair, "Content-Type": "application/json" },
      body: JSON.stringify({ workspace: wsV1, sha: "blob_1", message: "stale" }),
    }),
    env,
    apiOpts,
  );
  assert.equal(conflictPut.status, 409);
  assert.equal((await conflictPut.json()).error, "CONFLICT");

  // 9. History lists both commits and historical ref returns exact v1 snapshot
  const histRes = await handleApiRequest(
    new Request("https://resume.example.com/api/history", { headers: { Cookie: cookiePair } }),
    env,
    apiOpts,
  );
  assert.equal(histRes.status, 200);
  const histData = await histRes.json();
  assert.equal(histData.commits.length, 2);
  assert.equal(histData.commits[0].message, "update: v2");

  const oldSnapRes = await handleApiRequest(
    new Request(`https://resume.example.com/api/workspace?ref=${encodeURIComponent(commit1Sha)}`, { headers: { Cookie: cookiePair } }),
    env,
    apiOpts,
  );
  assert.equal(oldSnapRes.status, 200);
  const oldSnap = await oldSnapRes.json();
  assert.equal(oldSnap.workspace.versions[0].name, "初版");

  // 10. Large file (>1MB) falls back to Git Blobs API cleanly
  mockGh.setLargeBlobRef("large-blob-test", "blob_2");
  const largeRes = await handleApiRequest(
    new Request("https://resume.example.com/api/workspace?ref=large-blob-test", { headers: { Cookie: cookiePair } }),
    env,
    apiOpts,
  );
  assert.equal(largeRes.status, 200);
  assert.equal((await largeRes.json()).workspace.versions[0].name, "二版");

  // 11. Logout clears cookie
  const logoutRes = await handleApiRequest(
    new Request("https://resume.example.com/api/logout", { method: "POST", headers: { Cookie: cookiePair } }),
    env,
    apiOpts,
  );
  assert.equal(logoutRes.status, 200);
  assert.ok(logoutRes.headers.get("set-cookie").includes("Max-Age=0"));
});

function createMockRes() {
  const headers = {};
  const res = {
    statusCode: 200,
    headers,
    body: Buffer.alloc(0),
    setHeader(k, v) { headers[k.toLowerCase()] = v; },
    writeHead(status, h = {}) {
      this.statusCode = status;
      for (const [k, v] of Object.entries(h)) headers[k.toLowerCase()] = v;
    },
    end(chunk) {
      if (chunk) this.body = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
    },
  };
  return res;
}

test("local HTTP server serves empty-shell public files with noindex headers and zero PII", async () => {
  const publicDir = path.resolve(__dirname, "..", "public");
  for (const file of ["index.html", "app.js", "styles.css"]) {
    const text = fs.readFileSync(path.join(publicDir, file), "utf8");
    assert.equal(text.includes("data:image/jpeg;base64,"), false, `${file} must not embed personal photo data`);
    assert.equal(text.includes("initial-resume-data"), false, `${file} must not embed initial resume snapshot`);
    assert.equal(/1[3-9]\d{9}/.test(text), false, `${file} must not contain real phone numbers`);
  }

  const env = { APP_PASSWORD: "pw", GITHUB_TOKEN: "tk", GITHUB_REPO: "u/r" };

  const htmlRes = createMockRes();
  await handleNodeRequest({ url: "/", method: "GET", headers: { host: "127.0.0.1" } }, htmlRes, env);
  assert.equal(htmlRes.statusCode, 200);
  assert.ok(htmlRes.headers["x-robots-tag"].includes("noindex"));
  const html = htmlRes.body.toString("utf8");
  assert.ok(html.includes('id="authScreen"'));

  const statusRes = createMockRes();
  await handleNodeRequest({ url: "/api/status", method: "GET", headers: { host: "127.0.0.1" } }, statusRes, env);
  assert.equal(statusRes.statusCode, 200);
  assert.deepEqual(JSON.parse(statusRes.body.toString("utf8")), { proxyEnabled: true, configured: true, authenticated: false });

  const traversalRes = createMockRes();
  await handleNodeRequest({ url: "/../package.json", method: "GET", headers: { host: "127.0.0.1" } }, traversalRes, env);
  assert.equal(traversalRes.statusCode, 404);
});
