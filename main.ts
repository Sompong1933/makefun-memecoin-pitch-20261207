// One-Line Memecoin Pitch — make.fun entry
// Writes a single made-up memecoin pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies. Deterministic:
// the same bytes on every run.
//
// The coin: OfficePlantCoin ($FERN) — a memecoin watered once a quarter by
// an intern who quit in 2023, yet somehow still alive and up 400%.
// 126 characters, inside the 1–160 gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "OfficePlantCoin ($FERN): a memecoin watered once a quarter by an intern who quit in 2023, yet somehow still alive and up 400%.";

// Validate the gate before writing anything: UTF-8 text, 1-160 characters,
// not only white space (the sealed scorer's Valid column). Count Unicode
// code points, not UTF-16 units, so the length matches what the scorer sees.
const charCount = [...PITCH].length;
if (PITCH.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry must be 1-160 characters, got ${charCount}`);
}
if (!PITCH.includes("OfficePlantCoin") || !PITCH.includes("($FERN)")) {
  throw new Error("pitch must name the coin and its ticker up front");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PITCH, "utf8");

// Read back and confirm the file holds exactly the validated entry.
const written = readFileSync(outPath, "utf8");
if (written !== PITCH) {
  throw new Error("entry.txt does not match the validated pitch");
}
console.log(`Wrote ${charCount} characters to ${outPath}`);
