#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const utRoot = path.resolve(__dirname, "..", "..");
const generatedDir = path.join(utRoot, "resume", "html", "generated");
const defaultOutputJson = path.join(generatedDir, "resume-workspace-seed.json");

function findDefaultSourceHtml() {
  if (!fs.existsSync(generatedDir)) return "";
  const match = fs.readdirSync(generatedDir).find((name) => name.endsWith("-多版本简历编辑器.html"));
  return match ? path.join(generatedDir, match) : "";
}

const inputPath = process.argv[2] ? path.resolve(process.argv[2]) : findDefaultSourceHtml();
const outputPath = process.argv[3] ? path.resolve(process.argv[3]) : defaultOutputJson;

if (!inputPath || !fs.existsSync(inputPath)) {
  console.error(`Source file not found: ${inputPath}`);
  process.exit(1);
}

const raw = fs.readFileSync(inputPath, "utf8");
let workspace;

if (inputPath.endsWith(".html")) {
  const match = raw.match(/<script id="initial-resume-data"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) {
    console.error("Could not find #initial-resume-data script block in HTML.");
    process.exit(1);
  }
  workspace = JSON.parse(match[1]);
} else {
  workspace = JSON.parse(raw);
}

if (!workspace || !Array.isArray(workspace.versions) || workspace.versions.length === 0) {
  console.error("Invalid workspace payload: expected version 2 multi-version workspace JSON.");
  process.exit(1);
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(workspace, null, 2), "utf8");
console.log(`Exported seed workspace (${workspace.versions.length} versions) to:\n${outputPath}`);
