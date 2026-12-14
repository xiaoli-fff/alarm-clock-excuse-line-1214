// alarm-clock-excuse-line-1214
//
// One alarm-clock excuse line, in the clock's own voice. The field
// was saturated with nine snoozes, being thrown at the wall, union /
// workers'-comp filings and witness protection, so this goes a
// different way: the clock heard its owner crying at 2:13 a.m. and
// mercifully moved itself from the 7:00 shift to the 9:30 dentist.
// The closing beat is a new event, not a summary: the boss's
// voicemail lands while the owner is at the dentist.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  setup: string;
  turn: string;
  payoff: string;
}

const BEATS: Beats = {
  setup: "I heard you crying into your pillow at 2:13 a.m.,",
  turn: "so I moved myself from your 7:00 shift to your 9:30 dentist",
  payoff: "your boss just left a voicemail asking why you're there.",
};

function buildLine(beats: Beats): string {
  return `${beats.setup} ${beats.turn} — ${beats.payoff}`;
}

const LINE = buildLine(BEATS);

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry length ${line.length} outside 1-200 chars`);
  }
  if (line !== line.trim()) {
    throw new Error("leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry contains a newline");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
