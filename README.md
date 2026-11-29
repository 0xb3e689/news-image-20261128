# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/0xb3e689/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/0xb3e689/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One-image world news broadsheet summing up **Saturday 28 November 2026 (00:00–23:59 UTC)** for the make.fun `news-image-20261128` competition.

## Entry overview

- **Canvas:** `1024×1024` palette-optimized PNG (`entry.png`, `134,114` bytes / `131.0 KiB`, 6 chunks, full CRC-32 verified, SHA-256 `aa88a25a28b9ce9b`).
- **Editorial scope:** 35 strictly dated Saturday 28 November 2026 UTC stories across 10 world regions and 18 fields — 3 broadsheet hero stories (Taiwan local elections & nuclear referendum, Victoria Coalition landslide, ITLOS 18–3 Falklands oil ruling), 8 illustrated feature cards (US Black Friday `\$13.1bn`, Moscow/Rostov drones, Asadabad school blast, Netanyahu–Eisenkot rotation offer, Riyadh missile intercept, Mobye airstrike, Los Angeles M5.0 quake, Algeria local polls), a 6-KPI top strip, chronological UTC timeline (`05:30`–`18:02`), equirectangular world map, 24 sourced briefs, and an explicit `DATE CHECK` exclusion ledger.
- **Runtime (`main.ts`):** Zero-dependency Node 22 TypeScript entrypoint that validates PNG signature, `IHDR` dimensions (`<= 1024×1024`), bit depth, color type, `PLTE` palette integrity, every chunk's CRC-32 checksum, `IDAT`/`IEND` completeness, trailing bytes, and 1 MiB byte cap before deterministically writing `/output/entry.png`.

## Local verification

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
