// Hot Take — u-pucuys-hot-take-adf310bb
//
// Revision history (genuinely new wording each time, authored in-session):
// v1 (133 chars): "AI coding agents don't make you faster, they just move the bugs from your editor to production where they cost ten times more to fix."
//   -> true but generic: no named practice, and "move the bugs" is a vague mood.
// v2 (140 chars): "An AI coding agent is a junior developer who never sleeps, never learns, and never takes the blame when its code breaks production at 3 a.m."
//   -> sharper image, but it attacks the agent's nature, not a concrete engineering practice.
// v3 (final, 160 chars): "AI coding agents didn't kill code review, they killed the reviewer, and now the agent that writes the bug also approves the fix while the human takes the blame."
//   -> names the practice (code review), makes a specific falsifiable claim (writer = approver),
//      and lands the accountability punch: the human keeps the blame while the agent keeps the pen.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "AI coding agents didn't kill code review, they killed the reviewer, and now the agent that writes the bug also approves the fix while the human takes the blame.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry line is ${chars} characters, must be 1-199`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the line itself is the entry, exactly 160 characters.
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");
// Read-back self-check: the file on disk must be byte-identical to the line,
// so a partial write or an encoding surprise fails loudly instead of
// silently submitting a corrupted entry.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt read-back mismatch: file does not equal the line");
}
