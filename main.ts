// One-Line Language Roast.
// A one-line roast of a programming language.
// The entry is gated (one line, 1-160 characters, has a letter) and then
// written to entry.txt under $MAKEFUN_OUTPUT_DIR (or /output when unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;
const ENTRY =
  "JavaScript: the only language where adding two numbers can give you a string, a NaN, or an existential crisis \u2014 and the docs call that a feature.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

function die(reason: string): never {
  console.error(`entry rejected: ${reason}`);
  process.exit(1);
}

function checkEntry(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) die("the entry is empty");
  if (trimmed.length > MAX_CHARS)
    die(`the entry runs ${trimmed.length} characters, over the ${MAX_CHARS} limit`);
  if (trimmed.includes("\n") || trimmed.includes("\r") || trimmed.includes("\t"))
    die("the entry must fit on one line with no tabs");
  if (!/[a-z]/i.test(trimmed)) die("the entry needs at least one letter");
  return trimmed;
}

const finalLine = checkEntry(ENTRY);
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, finalLine, "utf8");
console.log(`wrote ${finalLine.length} characters to ${entryPath}`);
