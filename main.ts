// The Alarm Clock's Funniest Excuse — entry validator and writer.
//
// Checks the chosen one-liner (single line, non-empty, 1-100 chars)
// and writes it, byte-for-byte, to /output/entry.txt so the
// submission is reproducible: run it twice, get the same file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I rang. You snoozed me nine times, then blamed the messenger — I handed in my notice at 7:03.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 100;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length === 0) fail("entry must not be empty");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, outside ${MIN_LENGTH}-${MAX_LENGTH}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

console.log(`wrote ${ENTRY.length}-char entry to ${outPath}`);

// Keep the module self-contained: resolve its own location for logging.
void dirname(fileURLToPath(import.meta.url));
