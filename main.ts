import { mkdirSync, writeFileSync } from "node:fs";

// The Alarm Clock's Funniest Excuse — make.fun bounty
// u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3 ($2, program/v1)
// The entry is a single line spoken by the alarm clock itself:
// its funniest excuse for letting its owner sleep in.
// The output is deterministic: every run writes the exact same bytes.
const ENTRY =
  "I rang at 7 sharp, you snoozed me at 7:01, and by 7:02 I had filed for early retirement.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
