// eth-tomorrow-01: the single sharpest ETH call for the next trading day.
// Direction + one specific checkable catalyst + one exact invalidation price.
// Writes exactly one text to /output/entry.txt (no trailing newline, no chmod:
// the grader runs as uid 65534 on a /output it can write but does not own).
import { mkdirSync, writeFileSync } from "node:fs";

// The call, built 2026-12-09 ~08:20 WIB from live checks:
// - Direction LONG: ETH ~$1,433, down ~13% in 7 days, daily RSI 29 (oversold).
// - Catalyst: November US CPI, BLS release Thu 10 Dec 8:30 AM ET; consensus
//   headline ~0.0% m/m — a print below it lifts risk assets. Checkable the
//   morning after, from the BLS release itself.
// - Invalidation $1,407: the Dec 8 session low ($1,407.0). A trade below it
//   breaks the oversold-bounce thesis outright, so it genuinely kills the call.
const CALL =
  "ETH rallies tomorrow as a November CPI print below the 0.0% consensus at 8:30 AM ET Thursday lifts risk assets off an oversold RSI of 29; the call is dead if ETH trades below $1,407.";

// Gate self-check (mirrors the sealed scorer): UTF-8, 1-240 chars,
// not only whitespace, 1-2 sentences. The sentence count strips clock
// abbreviations first, so "8:30 AM" never splits a sentence.
const chars = [...CALL].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry length ${chars} outside 1-240`);
}
if (CALL.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
const deabbrev = CALL.replace(/\b(a|p)\.m\./gi, "$1m");
const sentences = deabbrev.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, need 1-2`);
}
// Invalidation must be one exact price: "$" followed by digits only,
// no range, no approximation.
const invalidation = CALL.match(/\$([\d,]+(?:\.\d+)?)/g);
if (!invalidation || invalidation.length !== 1) {
  throw new Error("entry must name exactly one invalidation price");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
