// One Word From Your Ex — entry: "Beige"
//
// The word my ex would use to describe me. Not cruel, not kind —
// just beige. Flat, forgettable, and painfully true: the colour of
// a person who never quite became a memory, only a background.
// One word, no explanation, no punchline needed.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: exactly one word, byte-exact, no trailing newline —
// the gate allows 1–24 UTF-8 characters, so assert it here and
// fail loudly instead of shipping an invalid entry.
const WORD = "Beige";
const bytes = Buffer.from(WORD, "utf8");
if (bytes.length < 1 || bytes.length > 24) {
  throw new Error(`entry word must be 1-24 characters, got ${bytes.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);
