import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch: a stealth game where you rob your own retirement home,
// one bingo night at a time, while the guards are all napping — the twist
// is that the thief and the residents are on the same side of old age.
const LINE =
  "GRANDMA'S HEIST: a stealth game where you rob your own retirement home, one bingo night at a time, while the guards are all napping.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-140 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
