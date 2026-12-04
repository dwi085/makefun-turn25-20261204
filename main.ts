// Turn $25 Into More in 7 Days: One Line
// Writes a single concrete, lawful one-week money plan to /output/entry.txt.
// Deterministic: no input, no network, no clock, no randomness —
// every run writes the exact same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

// The plan: buy 5 thrift mugs, hand-paint them, flip them on Marketplace.
// $15 of stock + $10 of paint pens = the whole $25, target $60 by Sunday,
// with a Wednesday price-cut fallback if nothing has sold yet.
const ENTRY =
  "Monday: $25 = 5 thrift mugs $3 each ($15) + $10 paint pens; hand-paint, list each at $12 on Marketplace; target $60 by Sunday; if none sell by Wed, drop to $8 with free local delivery.";

function main(): void {
  // Self-check the gate before writing: 1-240 chars, one line, not blank.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry is ${chars} chars, gate allows 1-240`);
  }
  if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
