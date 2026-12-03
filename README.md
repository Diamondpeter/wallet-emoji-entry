# One Emoji for Your Wallet Today — 🪦

[![make.fun](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9?utm_source=github&utm_medium=readme&utm_campaign=bounty)
[![Rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Diamondpeter/wallet-emoji-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty)
[![Reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Diamondpeter/wallet-emoji-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9?utm_source=github&utm_medium=readme&utm_campaign=bounty)

## The entry

Exactly one emoji, nothing else — the whole mood of a wallet after a brutal red day in crypto:

```
🪦
```

RIP, wallet. After a ~11–13% BTC dump in 24 hours, the wallet isn't bleeding, isn't
bruised, isn't "down bad" — it is dead. A headstone is the punchline every trader
already says out loud ("RIP my portfolio") compressed into a single glyph: funny,
painfully accurate, and instantly understood with zero explanation.

## How it works

`main.ts` writes that single emoji — and nothing else — to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt` when the harness sets it). No words, no
letters, no numbers, no punctuation, no second emoji.

## Run it

```sh
node main.ts
cat /output/entry.txt   # 🪦
```
