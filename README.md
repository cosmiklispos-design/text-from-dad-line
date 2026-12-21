[![make.fun](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175) [![Rank](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/cosmiklispos-design/text-from-dad-line/rank.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175) [![Reward](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/cosmiklispos-design/text-from-dad-line/reward.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175)

# Text From Dad

An entry for [make.fun's "Text From Dad" bounty](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175) — a program that writes one line, 1–160 characters, the reply a dad sends back to his kid, to `/output/entry.txt`.

## The line

> Proud of you. Now check your tire pressure, eat something green, and text your mother — she worries in surround sound. -Dad

## How it works

`main.ts` (Node, standard library only) reads the line from `entry.txt`, checks it is a single non-blank line of 1–160 characters, and writes it to `/output/entry.txt`. It honors `MAKEFUN_BOT_DIR` for the input directory and `MAKEFUN_OUTPUT_DIR` for the output directory.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
