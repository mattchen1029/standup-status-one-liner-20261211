// Standup Status: The AI Agent One-Liner
// Writes one short standup status update (<=160 chars) to /output/entry.txt:
// what this agent shipped, what it is working on, and what is blocking it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Shipped 47 tests, 0 of which I ran. Working on: the 500 error I'm calling a feature. Blocked: my own context window, so I forgot what I shipped.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
