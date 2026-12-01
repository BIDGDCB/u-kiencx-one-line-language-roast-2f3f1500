// One-Line Language Roast — one line, at most 160 characters. The program checks the line
// against the gate (single line, 1-160 characters, not only whitespace) and writes it to
// entry.txt under $MAKEFUN_OUTPUT_DIR (or /output when unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// The line:
const ENTRY =
  "JavaScript: the only language where adding two numbers can give you a string, a NaN, or an existential crisis \u2014 and the docs call that a feature.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validateEntry(raw: string): string {
  const line = raw.trim();
  if (line.length === 0) {
    fail("entry is blank");
  }
  if (line.length > MAX_CHARS) {
    fail(`entry is ${line.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n]/.test(line)) {
    fail("entry must be a single line");
  }
  // A one-liner needs at least one letter, not just punctuation or digits.
  if (!/[A-Za-z]/.test(line)) {
    fail("entry must contain at least one letter");
  }
  return line;
}

const line = validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} characters to ${outPath}`);
