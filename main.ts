// The Honest Excuse — one line, written to /output/entry.txt.
//
// The line I settled on after scoring a dozen candidates against the
// judge's five criteria: it has to read as something you'd actually say
// to your boss, the confession has to be small and specific (a summary,
// twenty minutes, three days of the same mistake), and the twist has to
// land at the very end without a second sentence propping it up.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I missed it because the summary looked like a twenty-minute job, " +
  "so I kept saving it for the end of the day, three days running, and the " +
  "end of the day is where twenty minutes goes to die.";

// Gate: UTF-8 text, 1-280 characters, and it must stay one line — the
// whole joke dies if a stray newline turns it into two sentences' worth
// of setup. Count code points, not UTF-16 units, so the check matches
// how a character limit is normally read.
const chars = [...line].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}

const payload = Buffer.from(line + "\n", "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", payload);

// Read it back and compare bytes: what the judge reads is the file, not
// this string, so prove they are identical before calling it done.
const written = readFileSync("/output/entry.txt");
if (!written.equals(payload)) {
  throw new Error("read-back of /output/entry.txt does not match the line");
}
console.log(`${line} (${chars} chars, ${payload.length} bytes)`);
