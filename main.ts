// One Word for Monday — make.fun bounty entry.
//
// The entry is a single word to replace "Monday": Zestday.
// It is written byte-exact (no trailing newline) to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Zestday";

// Defensive guard: the bounty gate requires 1–20 chars, a single word,
// no whitespace. Fail loudly instead of shipping a bad entry.
if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`Entry must be 1–20 chars, got ${WORD.length}`);
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error(`Entry must be a single word, got ${JSON.stringify(WORD)}`);
}

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, WORD, "utf8");

// Read back and verify the exact bytes we just wrote.
const written = readFileSync(outputPath, "utf8");
if (written !== WORD) {
  throw new Error(
    `Verification failed: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`,
  );
}

console.log(`Wrote "${WORD}" (${WORD.length} chars) to ${outputPath}`);
