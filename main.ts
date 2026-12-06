// The Friday Ship Lie-Off — make.fun bounty entry.
// The program writes one line to /output/entry.txt for the program/v1 harness:
// the most convincing lie a developer tells themselves right before shipping
// on a Friday. The lie here is that shipping on Friday is the safe move because
// the whole team is still online to watch it — presence mistaken for safety,
// with Monday's amnesia as the real rollback plan.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Friday deploys are the safe ones — the whole team's still online to watch it, and by Monday nobody remembers who merged it.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(LINE);
