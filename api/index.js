import { handleApiRequest } from "../lib/core.mjs";

async function readRawBody(req) {
  if (req.method === "GET" || req.method === "HEAD") return undefined;
  if (typeof req.body === "string" || Buffer.isBuffer(req.body)) return req.body;
  if (req.body && typeof req.body === "object") return JSON.stringify(req.body);
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return chunks.length ? Buffer.concat(chunks) : undefined;
}

export default async function handler(req, res) {
  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
  const url = `${proto}://${host}${req.url}`;
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers || {})) {
    if (Array.isArray(v)) {
      v.forEach((item) => headers.append(k, item));
    } else if (v !== undefined) {
      headers.set(k, String(v));
    }
  }
  const body = await readRawBody(req);
  const webReq = new Request(url, { method: req.method, headers, body });
  const webRes = await handleApiRequest(webReq, process.env);

  res.statusCode = webRes.status;
  webRes.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });
  const outBuf = Buffer.from(await webRes.arrayBuffer());
  res.end(outBuf);
}
