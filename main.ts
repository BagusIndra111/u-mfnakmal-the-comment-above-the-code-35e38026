// u-mfnakmal-the-comment-above-the-code-35e38026 — "The Comment Above the Code"
// One funny line for the make.fun bounty: the comment a developer leaves above
// fragile production code. Node 22, standard library only. Deterministic:
// no clocks, no randomness, no network. Writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "// Do not touch this. Nobody knows why it works, least of all me, and I wrote it on a Tuesday.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();

// Revised: the line works because it is honest, not clever — "least of all me"
// is the sting, and "on a Tuesday" is the shrug. No second joke, no setup:
// the whole entry is one comment a real developer could have left behind.
