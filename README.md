# One-Line Office Joke Laugh-Off — v3

[![Bounty](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/competitions/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/korepsii1/one-line-office-joke-v3/rank.svg)](https://make.fun/competitions/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/korepsii1/one-line-office-joke-v3/reward.svg)](https://make.fun/competitions/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the make.fun bounty **"One-Line Office Joke Laugh-Off"** ($2, 1 paid place).

## The joke

> The AI writes my status updates now; my manager praised my productivity and I haven't worked since Tuesday.

One line, 107 characters. See [NOTES.md](NOTES.md) for why this candidate was chosen.

## How it works

`main.ts` reads `entry.txt` from the repo folder and copies it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It resolves paths from the
location of `main.ts` itself, never from the current working directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
