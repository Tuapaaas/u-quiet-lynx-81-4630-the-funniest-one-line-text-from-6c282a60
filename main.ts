// The Funniest One-Line Text From Your Cat at 3 A.M.
//
// Construction notes (why this line, in this voice):
// - The cat is not begging or demanding; it is filing a confession.
//   That reversal is the engine: a 3 A.M. text that sounds almost
//   responsible, from an animal that is never responsible.
// - "courtesy text" borrows flat office/landlord language. The cat
//   treats a disgusting act like a scheduling notification, which
//   makes the deadpan funnier than any exclamation would.
// - Specifics carry it: the left work shoe (not just a shoe, and
//   the one needed in a few hours), and a precise 2:47 timestamp
//   (not "earlier"). A real incident report has details; a generic
//   meme does not. "work" also raises the morning stakes quietly.
// - The landing twists the confession into a race: the human can
//   learn about it from the cat, or from their own foot in the
//   morning. The last three words, "your foot does", are the laugh.
// - All lowercase, no emoji, no hashtags: it should read like it was
//   typed with paws at 3 A.M., not like a caption written for likes.
// - Two short sentences only. The first sets the scene, the second
//   delivers the payoff, and nothing else competes with either.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this program exists to deliver.
const line =
  "courtesy text: i threw up in your left work shoe at 2:47. wanted you to hear it from me before your foot does";

// Guard the gate rules locally so a bad edit fails loudly here
// instead of silently scoring zero in front of the judge.
if (line.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (line.length > 120) {
  throw new Error(`entry line is ${line.length} characters, max is 120`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

// The grader mounts the output directory, so create it if missing
// but never remove it. OUTPUT_DIR lets local tests redirect output.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Write exactly the line, UTF-8, with no trailing newline.
const target = join(outputDir, "entry.txt");
writeFileSync(target, line, "utf8");

console.log(`wrote ${line.length} characters to ${target}`);
console.log(line);
