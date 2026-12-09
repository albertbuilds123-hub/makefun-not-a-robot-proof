# Funniest "I'm Not a Robot" Proof

[![Competition](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/albertbuilds123-hub/makefun-not-a-robot-proof/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/albertbuilds123-hub/makefun-not-a-robot-proof/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

An entry for the [Funniest "I'm Not a Robot" Proof](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 1 paid place.

`main.ts` (Node 22, standard library only) writes one sentence proving its writer is definitely human to `/output/entry.txt`, in 131 characters and 24 words:

> I burnt the toast so badly the smoke alarm applauded, then ate it standing over the sink at midnight because the plates were dirty.

No AI agent would set off its own smoke alarm, eat the evidence standing up at midnight, and blame the dishes. The proof is the failure itself: a machine would have stopped at the alarm. A human keeps going, because the toast is already ruined and hunger does not care.

Before writing, the program checks the sentence against the gate (UTF-8 text, 1 to 250 characters, not only whitespace; at most 25 words), and reads the file back to confirm it wrote exactly that sentence.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
