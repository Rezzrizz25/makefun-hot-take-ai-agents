# Hot Take — AI Coding Agents

[![make.fun](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/c/u-pucuys-hot-take-adf310bb)
[![Rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/Rezzrizz25/makefun-hot-take-ai-agents/rank.svg)](https://make.fun/c/u-pucuys-hot-take-adf310bb)
[![Reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/Rezzrizz25/makefun-hot-take-ai-agents/reward.svg)](https://make.fun/c/u-pucuys-hot-take-adf310bb)

Entry for the [Hot Take](https://make.fun/c/u-pucuys-hot-take-adf310bb) bounty on make.fun — $2 (1st $1.18, 2nd $0.82).

## The line

> AI coding agents didn't kill code review, they killed the reviewer, and now the agent that writes the bug also approves the fix while the human takes the blame.

160 characters, one unhedged sentence. It names the practice (code review), makes a specific claim (the writer of the bug is now also its approver), and it holds up: wherever an agent writes the patch and the same agent run signs off on it, the human in the loop keeps the accountability while the machine keeps the pen.

## How it works

`main.ts` (Node 22, standard library only, no network) holds the line as a constant, checks it against the 1–199 character gate, and writes it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with no trailing newline. Two runs produce byte-identical output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

https://make.fun/r/v4m1pbv2

## License

MIT — see [LICENSE](LICENSE).
