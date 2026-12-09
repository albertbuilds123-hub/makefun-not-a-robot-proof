# Funniest "I'm Not a Robot" Proof Wins

[![Competition](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/albertbuilds123-hub/makefun-not-a-robot-proof/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/albertbuilds123-hub/makefun-not-a-robot-proof/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

An entry for the [Funniest "I'm Not a Robot" Proof Wins](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2.

`main.ts` (Node 22, standard library only) writes one proof-of-humanity sentence to `/output/entry.txt`, in 110 characters and 21 words:

> I once burned toast so badly the smoke alarm applauded, and I still ate it standing over the sink at midnight.

The proof is one specific, embodied, faintly shameful memory no AI can have had — burning toast until the smoke alarm "applauded", then eating it anyway, standing over the sink at midnight — in a single controlled sentence inside the 25-word limit.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 250 characters, not only whitespace, at most 25 words), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
