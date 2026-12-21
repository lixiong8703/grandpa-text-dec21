// I Framed the Thumb — one line, at most 200 characters.
// Champion of a 16-candidate tournament (see REQ.md / CANDIDATES.md).
// R3 independent review passed it and R4 fixed a logic seam: the photo
// is on his own phone now, so the thumb being his makes sense.
// The joke is stubbornness, not confusion: corrected, he framed it
// anyway, then lands warm on Sunday and cake like a real grandpa text.
// Short sentences, small confusion, big warmth: the brief in one text.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "I found that photo on my phone. Very nice. Your mother says it's just my own thumb, but I framed it anyway. Come Sunday, bring cake.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside 1..200`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line + "\n") throw new Error("read-back mismatch");
console.log(line);
