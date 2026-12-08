// One Sentence That Makes a Stranger Smile — make.fun bounty entry.
// Writes one sentence to /output/entry.txt. Gate: 1-280 characters,
// so the entry line must stay within 280 characters maximum.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "The pigeon you made eye contact with last Tuesday still tells the other pigeons about you.";

const count = [...line].length;
if (count < 1 || count > 280 || line.trim().length === 0) {
  console.error(`gate check failed: ${count} characters`);
  process.exit(1);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`wrote ${count} characters to ${out}`);
