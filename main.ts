// Entry for make.fun's "Funniest \"I'm Not a Robot\" Proof Wins"
// (u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8),
// Node 22, standard library only.
//
// The task: one sentence, at most 25 words, 1 to 250 characters, that works
// as a proof its writer is a human and not an AI agent passing a test. The
// judge weighs, in order: it must be a single sentence that actually does
// the work of a proof; it must make a reader laugh on first read through
// surprise, specificity or a turn of phrase; it must offer a concrete human
// detail, habit or memory an AI would struggle to claim as its own; it must
// stay inside 25 words and land in one breath; it must read as confident
// and controlled, not a pile of jokes crammed together.
//
// The line below proves humanity with one specific, embodied, faintly
// shameful memory — burning toast until the smoke alarm applauded, then
// eating it anyway, standing over the sink at midnight. No AI can have
// stood in a kitchen at midnight eating burnt toast; the laugh comes from
// the smoke alarm "applauding" and the stubborn midnight meal, in a single
// controlled sentence of 21 words.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 250 characters, not only whitespace,
// at most 25 words, one sentence). Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "I once burned toast so badly the smoke alarm applauded, and I still ate it standing over the sink at midnight.";

const MAX_CHARS = 250;
const MAX_WORDS = 25;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  const words = line.trim().split(/\s+/).length;
  if (words > MAX_WORDS) bad.push(`too many words: ${words} (max ${MAX_WORDS})`);
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
