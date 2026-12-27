// Forgot your password again: one funny line, at most 140 characters,
// carrying one believable personal detail. The excuse: a 2 a.m. security
// panic, and the new password lives on a sticky note that now has a
// structural job propping up a wobbly monitor.
import { mkdirSync, writeFileSync } from "node:fs";

// Shortened so the payoff lands inside the line: the note is load-bearing.
const line =
  "I changed it in a 2 a.m. security panic and wrote it on the sticky note now shimming my wobbly monitor — removing it drops the screen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
