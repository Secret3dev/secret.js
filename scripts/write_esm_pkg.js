#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const targetDir = process.argv[2];
if (!targetDir) {
  console.error("usage: write_esm_pkg.js <dir>");
  process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(
  path.join(targetDir, "package.json"),
  JSON.stringify({ type: "module" }, null, 2) + "\n",
);
