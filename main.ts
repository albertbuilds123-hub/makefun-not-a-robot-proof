// Funniest "I'm Not a Robot" Proof — make.fun entry.
// One sentence, at most 25 words, proving its writer is definitely human.
// Writes it to /output/entry.txt and reads it back to confirm it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I burnt the toast so badly the smoke alarm applauded, then ate it standing over the sink at midnight because the plates were dirty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
const words = LINE.split(/\s+/).filter(Boolean).length;
if (words > 25) throw new Error(`proof is ${words} words, limit is 25`);
if (LINE.length < 1 || LINE.length > 250) {
  throw new Error(`proof is ${LINE.length} chars, gate is 1-250`);
}
console.log(`wrote ${LINE.length} chars (${words} words) to ${outFile}`);
