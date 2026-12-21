// I Framed the Thumb — one line, at most 200 characters. R4 revised after independent R3 review.
// Champion of a 16-candidate tournament (see REQ.md / CANDIDATES.md).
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
