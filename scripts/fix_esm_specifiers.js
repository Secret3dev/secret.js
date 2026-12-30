#!/usr/bin/env node
"use strict";

/**
 * Rewrites extensionless relative import/export specifiers (including "." and
 * dynamic import() expressions) in emitted ESM JS files so both Node.js native
 * ESM and modern bundlers resolve them cleanly.
 */

const fs = require("fs");
const path = require("path");

const rootDir = process.argv[2];
if (!rootDir) {
  console.error("usage: fix_esm_specifiers.js <esm-dist-dir>");
  process.exit(1);
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.isFile() && entry.name.endsWith(".js")) out.push(full);
  }
  return out;
}

function resolveSpecifier(fromFile, spec) {
  if (!spec.startsWith(".") || /\.(?:mjs|cjs|js|json)$/.test(spec)) {
    return spec;
  }
  const baseDir = path.dirname(fromFile);
  const direct = path.resolve(baseDir, spec + ".js");
  if (fs.existsSync(direct)) {
    return spec + ".js";
  }
  const idx = path.resolve(baseDir, spec, "index.js");
  if (fs.existsSync(idx)) {
    return spec.replace(/\/$/, "") + "/index.js";
  }
  return spec;
}

const files = walk(path.resolve(rootDir));
const relPattern = /(\b(?:from|import)\s*["'])(\.[^"']*)(["'])/g;
const dynImportPattern = /(\bimport\s*\(\s*["'])(\.[^"']*)(["']\s*\))/g;
const m0StarPattern = /import \* as _m0 from ["']protobufjs\/minimal(?:\.js)?["'];?/g;
const pkgRewritePattern = /(\b(?:from|import)\s*["'])protobufjs\/minimal(["'])/g;

for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  const updated = src
    .replace(relPattern, (match, pre, spec, post) => {
      const fixed = resolveSpecifier(file, spec);
      return `${pre}${fixed}${post}`;
    })
    .replace(dynImportPattern, (match, pre, spec, post) => {
      const fixed = resolveSpecifier(file, spec);
      return `${pre}${fixed}${post}`;
    })
    .replace(m0StarPattern, `import _m0 from "protobufjs/minimal.js";`)
    .replace(pkgRewritePattern, `$1protobufjs/minimal.js$2`);
  if (updated !== src) {
    fs.writeFileSync(file, updated);
  }
}
