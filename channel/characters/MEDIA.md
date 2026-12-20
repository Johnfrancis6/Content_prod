# Character renders on Drive (`wddrive:channel/characters/v1/`, 2026-12-14, session 14)

Markdown, not JSON: the channel/ validator accepts only files that have a schema, and the validators stay unchanged while 002 runs.

| File | Bytes | sha256 |
|---|---|---|
| `CastLineup.png` | 231,309 | `8fe04ee447f37381…` |
| `CastSheet-blase.png` | 204,016 | `a666bcf0047fde64…` |
| `CastSheet-ceo.png` | 223,754 | `f3c68195345a8623…` |
| `CastSheet-elon-musk.png` | 217,149 | `19ab413600e7f135…` |
| `CastSheet-engineer.png` | 205,345 | `1d9b3fb3cea73797…` |
| `CastSheet-founder.png` | 214,662 | `0a453a2ca4196a8a…` |
| `CastSheet-investor.png` | 213,524 | `dd68418680bc6cdc…` |
| `CastSheet-journalist.png` | 236,948 | `e573dcbec58f1c92…` |
| `CharDemo_v1.mp4` | 441,465 | `65e9ce8bad8f0327…` |

Remake: `cd system/remotion && npx remotion still src/characters/index.ts <CastSheet-id|CastLineup> out.png`, `npx remotion render src/characters/index.ts CharDemo out.mp4`.

## v2 (2026-12-14): walk with planted feet, gestures with holds (`wddrive:channel/characters/v2/`)

| File | Bytes | sha256 |
|---|---|---|
| `v2/CharDemo_v2.mp4` | 1,024,440 | `a6813343e90321fc…` |
| `v2/WalkTest_v1.mp4` | 605,414 | `6753dd955d0f9927…` |

## v3 (2026-12-14): lip-sync from the real voice and line weight under zoom (`wddrive:channel/characters/v3/`)

| File | Bytes | sha256 |
|---|---|---|
| `v3/LipTest_v1.mp4` | 1,154,428 | `4a09c5d2b6dbf431…` |

LipTest carries two 002 voice lines (CH41, CH11): internal test, not for publication.

## v4 (2026-12-20): 004-buffett cast, base 1.2 (`wddrive:channel/characters/v4/`)

| File | Bytes | sha256 |
|---|---|---|
| `v4/CastSheet-warren-buffett.png` | 247,350 | `59b01ddb1210ea36…` |
| `v4/CastSheet-seabury-stanton.png` | 244,965 | `a20c25c5e2aa9970…` |

Buffett: description approved at 004 V2 (N0013), belly added on Franco's request (2026-12-20). Era variants 1964 / 1985 / child defined, not yet rendered.
