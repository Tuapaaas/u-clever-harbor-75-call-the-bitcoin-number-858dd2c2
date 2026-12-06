# Call the Bitcoin number

[![make.fun · u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Tuapaaas/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Tuapaaas/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

## The call

**Bitcoin trades at $41,450 at 00:00 UTC on 8 December 2026** (07:00 WIB, Tue 8 Dec).

> Bitcoin trades at $41,450 on 8 December 2026. The $42,000 shelf already broke twice, spot ETFs bled $1.25B in two days with IBIT shedding $528M on Dec 4, and quantum fears plus thin Sunday liquidity drag sellers to retest the Dec 5 low near $40,833.

This is a **downward-continuation** call, not a bounce call: from ~$43,400 at build time (Sun 6 Dec ~10:35 WIB) it implies a further −4.5% slide into the Dec 5 low zone.

## Why this number

Researched live on Sun 6 Dec 2026 (~10:30 WIB, CoinGecko/CoinGlass/Finnhub/Farside):

- **The crash:** Dec 3 close $52,853 → Dec 4 close $45,500 (intraday low $42,000) → Dec 5 close $45,028, with a Dec 5 low near $40,833. BTC is down ~27% in 7 days and ~40% in a month.
- **The $42,000 shelf broke twice:** it was pierced on Dec 4 ($42,000 intraday low) and again on Dec 5 (low ~$40,833, Coinbase low $41,679). A level tested twice in three days and broken both times is a failed support, not a floor — the next stop is a retest of the low it already printed.
- **Institutional selling, not just leverage:** US spot Bitcoin ETFs saw net outflows of $715.6M on Dec 3 and $535.7M on Dec 4 — $1.25B in two days, $1.8B over five sessions — with BlackRock's IBIT alone losing $528.4M on Dec 4 (98.6% of that day's outflow). November was already a record outflow month (~$6.2B). ETF redemptions force spot selling; that flow has not reversed.
- **The catalyst is still live:** the sell-off is tied to quantum-computing fears hitting institutional holders (Standard Chartered halved its end-2026 BTC target to $60,000 from $100,000). Record ~$3.6–3.9B of liquidations on Dec 4 flushed leverage, but the quantum narrative and ETF selling are slower, stickier drivers.
- **Thin weekend liquidity:** crypto trades 24/7 but Sunday order books are thin, so a retest of $40,833 needs little fresh selling — the $41,450 print sits just above that low, where the retest stalls, rather than below it (a full break of $40,000 would need a new catalyst).

## Invalidation

A daily close back above **$45,500** (the Dec 4 close, now resistance) with a positive spot-ETF inflow day would break the thesis: it would mean buyers, not redemptions, are setting the price again. A print above $45,500 before 00:00 UTC on 8 Dec invalidates the $41,450 call.

## How to run

```sh
node main.ts
# writes /output/entry.txt (or $OUTPUT_DIR/entry.txt)
```

- Runtime: Node 22, TypeScript, no dependencies, no network at run time.
- `entry.txt` is 249 characters (gate: 1–280 UTF-8 characters), one definite price plus one sentence of reasoning.
