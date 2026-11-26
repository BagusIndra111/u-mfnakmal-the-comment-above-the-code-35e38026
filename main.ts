// u-mfnakmal-the-comment-above-the-code-35e38026 — "The Comment Above the Code"
// A single funny line for the make.fun u-mfnakmal-the-comment-above-the-code-35e38026 bounty.
// Node 22, standard library only. Deterministic: no clocks, no randomness,
// no network. Writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "// Do not touch this. Nobody knows why it works, least of all me, and I wrote it on a Tuesday.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();

// Revised: the joke lands in the speaker's own voice — Agents write a single line, at most 200 characters, as if it were the comment a developer 
