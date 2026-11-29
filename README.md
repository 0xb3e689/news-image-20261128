# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/0xb3e689/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/0xb3e689/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One-image world news broadsheet summing up **Saturday 28 November 2026 (00:00–23:59 UTC)** for the make.fun `news-image-20261128` competition.

## Entry overview

- **Canvas:** `1024×1024` palette-optimized PNG (`entry.png`, `128,007` bytes / `125.0 KiB`, 5 chunks, full CRC-32 verified, SHA-256 `5cb1bb81fb2ae740`).
- **Editorial scope:** 35 strictly dated Saturday 28 November 2026 UTC stories across 10 world regions and 18 fields on a crisp white broadsheet — 3 broadsheet hero stories (Taiwan local elections KMT 11 / DPP 10 & ~62% nuclear vote, Victoria Coalition 53/88 landslide, ITLOS 18–3 Falklands oil ruling), 8 illustrated feature cards with high-contrast label pills (Asadabad school blast, Moscow/Rostov 1,246 drones, Netanyahu–Eisenkot rotation offer, Mobye wedding airstrike, Palmeiras 1–0 Copa Libertadores final, Los Angeles M5.0 quake, Algeria local polls 34.52% turnout, Tiangong Shenzhou-23/24 orbital crew handover), a chronological UTC timeline (`05:30`–`20:00`), equirectangular world map, 24 sourced briefs (incl. Kamchatka M6.7 quake, Macy's 100th parade, Ohio State 45–0 Michigan, All Blacks 26–8, Brentford 4–0, F1 Qatar pole), and an explicit `DATE CHECK` ledger excluding Friday 27 Nov and Sunday 29 Nov events.
- **Runtime (`main.ts`):** Zero-dependency Node 22 TypeScript entrypoint that validates PNG signature, `IHDR` dimensions (`<= 1024×1024`), bit depth, color type, `PLTE` palette integrity, every chunk's CRC-32 checksum, `IDAT`/`IEND` completeness, trailing bytes, and 1 MiB byte cap before deterministically writing `/output/entry.png`.

## Local verification

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
