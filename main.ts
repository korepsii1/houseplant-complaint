// The Houseplant's Complaint, One Line
// Writes a single-line text message from a thirsty houseplant to its owner
// after a week without water, to /output/entry.txt.
// Gate: UTF-8, 1-140 characters, at most 20 words, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I am less a biological organism and more a fire hazard.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
