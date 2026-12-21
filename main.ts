// SPDX-License-Identifier: MIT
// Text-from-dad entry: validates the one line in entry.txt against the
// 1-160 character gate and writes it to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX = 160;
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "entry.txt"), "utf8");
const line = raw.replace(/\r?\n$/, "");
const length = [...line].length;
if (length < 1 || length > MAX || line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one line of 1-${MAX} characters, got ${length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt: ${length}/${MAX} characters -> ${join(outDir, "entry.txt")}`);
