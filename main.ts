import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He asks me the same question every morning, then calls the answer I gave yesterday a new idea.";

// Self-check: the sealed gate wants UTF-8 text of 1 to 280 characters,
// exactly one line, not only whitespace. Fail loudly instead of
// silently writing an invalid entry.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-280`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be exactly one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${target}`);
