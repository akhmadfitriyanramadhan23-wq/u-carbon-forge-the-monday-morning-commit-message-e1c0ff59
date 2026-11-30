// The Monday Morning Commit Message — make.fun entry (program/v1, node22).
// Writes one single-sentence git commit message explaining why production
// broke on Monday morning to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "fix(prod): Monday merged itself \u2014 47 commits, zero tests, one intern, and a deploy button nobody owned up to pressing.";

const MAX_CHARS = 200;

// Gate: the sealed scorer only accepts UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly instead of shipping an invalid entry.
// The entry must also stay one line: a single sentence, no embedded newline.
const charCount = [...MESSAGE].length;
if (MESSAGE.trim().length === 0) {
  throw new Error("entry text is empty");
}
if (MESSAGE.includes("\n")) {
  throw new Error("entry text must be a single line");
}
if (charCount > MAX_CHARS) {
  throw new Error(
    `entry text is ${charCount} characters, over the ${MAX_CHARS}-character limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the text is the entry, byte for byte.
writeFileSync(join(outDir, "entry.txt"), MESSAGE, "utf8");
