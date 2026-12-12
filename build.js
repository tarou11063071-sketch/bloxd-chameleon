#!/usr/bin/env node
/*
 * build.js — src/*.js を番号順に結合して Bloxd.io の World Code に貼れる
 * dist_world_code.js を出力する。
 *
 *   node build.js            ビルド + 構文チェック
 *   node build.js --pretty   インデントを残す（デバッグ用）
 *
 * 処理:
 *   1. src/ の *.js をファイル名順に結合
 *   2. コメントを除去（Bloxd は "//" コメントを正しく扱えない場合があるため）
 *      ※ 文字列・テンプレート文字列の中身は保持。src では正規表現リテラルを使わないこと
 *   3. 空行・行頭/行末の空白を除去（改行は保持するので ASI の挙動は変わらない）
 *   4. vm.Script と `node --check` で構文チェック
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const ROOT = __dirname;
const SRC = path.join(ROOT, "src");
const OUT = path.join(ROOT, "dist_world_code.js");
const pretty = process.argv.includes("--pretty");

function stripComments(src, file) {
  let out = "";
  let i = 0;
  const n = src.length;
  let mode = "code"; // code | ' | " | `
  const stack = []; // "{" or "${"
  while (i < n) {
    const ch = src[i];
    const nx = src[i + 1];
    if (mode === "code") {
      if (ch === "/" && nx === "/") {
        while (i < n && src[i] !== "\n") i++;
        continue;
      }
      if (ch === "/" && nx === "*") {
        const end = src.indexOf("*/", i + 2);
        if (end < 0) throw new Error(file + ": 閉じていないブロックコメント");
        const body = src.slice(i, end + 2);
        out += body.includes("\n") ? "\n" : " ";
        i = end + 2;
        continue;
      }
      if (ch === "'" || ch === '"' || ch === "`") {
        mode = ch;
        out += ch;
        i++;
        continue;
      }
      if (ch === "{") stack.push("{");
      if (ch === "}") {
        const top = stack.pop();
        if (top === "${") {
          mode = "`";
          out += ch;
          i++;
          continue;
        }
      }
      out += ch;
      i++;
      continue;
    }
    if (ch === "\\") {
      out += ch + (nx === undefined ? "" : nx);
      i += 2;
      continue;
    }
    if (mode === "`") {
      if (ch === "`") mode = "code";
      else if (ch === "$" && nx === "{") {
        stack.push("${");
        mode = "code";
        out += "${";
        i += 2;
        continue;
      }
      out += ch;
      i++;
      continue;
    }
    if (ch === "\n") throw new Error(file + ": 文字列が閉じていません");
    if (ch === mode) mode = "code";
    out += ch;
    i++;
  }
  if (mode !== "code") throw new Error(file + ": 文字列/テンプレートが閉じていません");
  return out;
}

function compact(code) {
  return code
    .split("\n")
    .map((l) => (pretty ? l.replace(/\s+$/, "") : l.trim()))
    .filter((l) => l.length > 0)
    .join("\n");
}

function build() {
  const files = fs
    .readdirSync(SRC)
    .filter((f) => f.endsWith(".js"))
    .sort();
  if (!files.length) throw new Error("src/ に .js がありません");
  const parts = [];
  for (const f of files) {
    const raw = fs.readFileSync(path.join(SRC, f), "utf8");
    parts.push(compact(stripComments(raw, f)));
  }
  const pkg = (() => {
    const m = fs.readFileSync(path.join(SRC, files[0]), "utf8").match(/VERSION:\s*"([^"]+)"/);
    return m ? m[1] : "?";
  })();
  const header =
    "/* HueHide World Code v" + pkg + " | built " + new Date().toISOString() +
    " | generated from src/ by build.js - edit src/, not this file */";
  const code = header + "\n" + parts.join("\n") + "\n";
  fs.writeFileSync(OUT, code);

  // 構文チェック 1: vm.Script（実行はしない）
  new vm.Script(code, { filename: "dist_world_code.js" });
  // 構文チェック 2: node --check
  execFileSync(process.execPath, ["--check", OUT], { stdio: "pipe" });

  const lines = code.split("\n").length;
  console.log("✔ built " + path.relative(ROOT, OUT) + " (" + files.length + " files, " + code.length + " chars, " + lines + " lines)");
  console.log("  files: " + files.join(", "));
  console.log("✔ syntax OK (vm.Script + node --check)");
}

try {
  build();
} catch (e) {
  console.error("✘ build failed: " + (e && e.message ? e.message : e));
  if (e && e.stderr) console.error(String(e.stderr));
  process.exit(1);
}
