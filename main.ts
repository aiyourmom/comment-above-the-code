import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "// The author left in 2021. This function still calls his laptop. Nobody has told it yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer requires 1-200 UTF-8 characters, not only
// whitespace, one line. Fail loudly instead of writing an invalid entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, gate requires 1-200`);
}
if (ENTRY.trim().length === 0) throw new Error("entry is only whitespace");
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  throw new Error("entry contains control characters");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`saved ${[...ENTRY].length} characters to entry.txt`);
