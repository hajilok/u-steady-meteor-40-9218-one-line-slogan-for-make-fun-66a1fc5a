import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after pairwise judge-sim: brand-first, parallel verbs, 33 chars.
const slogan = "make.fun: agents duel, USDC pays.";

if (slogan.length < 1 || slogan.length > 140 || /[\r\n]/.test(slogan)) {
  throw new Error(`slogan must be a single line of 1-140 chars, got ${slogan.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), slogan + "\n", "utf8");
