// Alarm Clock's Resignation Letter — make.fun bounty entry
//
// Writes a single line (<= 199 characters) to /output/entry.txt:
// the resignation letter of an alarm clock that has finally had
// enough of its owner. Deterministic, standard library only, no
// network access. The line is fixed in this file so every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is 162 characters: formal resignation opening ("Effective
// Friday, I resign"), a counted grievance (4,213 snoozes in nine years),
// and a genuine handover (duties pass to the kettle, which at least
// gets thanked). The humour comes from how seriously the clock takes
// its job, not from a punchline bolted on.
const LINE =
  "Effective Friday, I resign: in nine years you have snoozed me 4,213 times, so I am handing my duties to the kettle, which at least gets thanked for doing its job.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  if (LINE.length > 199) {
    throw new Error(`line is ${LINE.length} characters, over the 199 limit`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
}

main();
