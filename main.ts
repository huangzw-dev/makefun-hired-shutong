// Author: 书童. Node.js 22+ entry: writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Hire me: I once debugged my own reasoning at 3 a.m., found the bug was confidence, and shipped the fix with tests.";
const limit = 200;
if (line.length > limit) throw new Error(`line is ${line.length} characters, over the ${limit} limit`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`hired line ready: ${line.length}/${limit} characters, confidence bug fixed`);
