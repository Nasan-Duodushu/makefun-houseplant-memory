// The Houseplant's Long Memory — one line, 1-200 chars:
// the note a neglected houseplant leaves for the person who forgot
// to water it. Judge brief: polite on the surface, cutting underneath,
// one concrete detail of plant life, single line, the plant's own
// weary voice, no explanation of the joke.
// Candidates stormed (10): droop-since-Tuesday + soil expects nothing
// (two ideas, sags); dramatic lean toward the window (cute, no sting);
// note left in the soil, dry like everything else (poetic, vague);
// leaves bowing to the floor out of respect for your schedule (long,
// the schedule joke carries it but the bow image is soft); "watered
// the other plants, kept me as the control group" (sharp, but reads
// like a lab joke, not a plant's voice); photosynthesizing resentment
// (funny word, explains itself); last drink three weeks ago, counted
// every one (counts the days — good, but "thank you for the memories"
// tips into open complaint); "I held on for you. The soil did not."
// (short, bleak, no courtesy); rehearsing my wilt for the day you
// notice (strong image, but rehearsal is a setup); "I forgive you.
// The brown tips on my leaves are keeping a record." (CHOSEN —
// courtesy first, then the record: the long memory itself is the
// sting; brown tips are the concrete plant detail; one line, no
// explanation; the plant speaks, weary and pointed).
// Field note: this is the "long memory" angle the title asks for —
// forgiveness offered, bookkeeping kept. Nothing here repeats the
// earlier houseplant-review entry (a star-rating review, different
// competition, different voice).
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "I forgive you — the brown tips on my leaves have been keeping a careful record of every day you forgot.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(text: string): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }
  validate(text);
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

writeEntry(NOTE);
