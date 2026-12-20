#!/usr/bin/env node
/**
 * 发布到 GitHub Pages（gh-pages 分支，无需 workflow 权限）
 * 线上：https://loveelfvery.github.io/invitecode/
 */
import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SITE_URL = "https://loveelfvery.github.io/invitecode/";
const REPO = "https://github.com/loveelfvery/invitecode.git";
const ROOT = process.cwd();

const PUBLISH_PATHS = ["index.html", "css", "js", "data", "public/.nojekyll"];

function run(cmd, args, opts = {}) {
  const useShell = opts.shell ?? process.platform === "win32";
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      stdio: "inherit",
      shell: useShell,
      ...opts,
    });
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`${cmd} exit ${code}`)),
    );
  });
}

function runGit(args, cwd) {
  return run("git", args, { cwd, shell: false });
}

function stageStaticFiles(stage) {
  for (const rel of PUBLISH_PATHS) {
    const src = join(ROOT, rel);
    if (!existsSync(src)) {
      throw new Error(`missing publish path: ${rel}`);
    }
    const destName = rel === "public/.nojekyll" ? ".nojekyll" : rel;
    const dest = join(stage, destName);
    mkdirSync(join(dest, ".."), { recursive: true });
    cpSync(src, dest, { recursive: rel.endsWith("/") || !rel.includes(".") });
  }
}

async function main() {
  const stage = mkdtempSync(join(tmpdir(), "invitecode-pages-"));
  console.log("== deploy: stage ==", stage);
  stageStaticFiles(stage);

  await runGit(["init"], stage);
  await runGit(["add", "-A"], stage);
  await runGit(["commit", "-m", "deploy: invitecode site"], stage);
  await runGit(["branch", "-M", "gh-pages"], stage);
  await runGit(["remote", "add", "origin", REPO], stage);
  console.log("== deploy: push gh-pages ==");
  await runGit(["push", "-f", "origin", "gh-pages"], stage);

  rmSync(stage, { recursive: true, force: true });
  console.log(`== deploy: OK → ${SITE_URL} ==`);
}

main().catch((err) => {
  console.error("== deploy: FAIL ==", err.message || err);
  process.exit(1);
});