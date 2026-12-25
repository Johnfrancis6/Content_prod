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

## v5-ink (2026-12-21): base v2 look "ink" (D-112), palette provisional (`wddrive:channel/characters/v5-ink/`)

| File | Bytes | sha256 | Drive id |
|---|---|---|---|
| `v5-ink/CastLineupInk.png` | 341,541 | `0a3f0577f3a88131…` | `1biI-aijJtMdyYQegew8nKbXnyGbdrtOt` |
| `v5-ink/CastSheetInk-founder.png` | 263,705 | `8f569e5fd33a334a…` | `1PSqoJ8BI8aXc6aSUSEuEKdLmkO9aOlIZ` |
| `v5-ink/CastSheetInk-investor.png` | 302,982 | `0a2cf34f0e26aab5…` | `1Wg3o-_NOZK0TxyRoloW09mNjpn1RcV7p` |
| `v5-ink/InkDemo.mp4` | 1,037,717 | `f034f07d5c66521b…` | `1sKXGRSIRWwLyhgrP3CYa5O-hlSJpR2Bh` |

Sharp ink lines (no wobble, Franco 2026-12-21), light marker texture on fills, clothes mapped to the palette (`palette.ts`; hand-picked colours in `characters.json` `ink`). InkDemo: 10 s, walk-in, present, marker chart drawn on screen, notes fly away (gag), panic + sweat, investor facepalm. Render ≈ 27 s for 10 s (4 CPU, 2026-12-21). v1 sheets unchanged (`check_sheets.py`: 17 × 99 dB). Waiting for Franco's OK on look and palette before `BASE_VERSION` 2.x.

## v6-retouch (2026-12-21): sticker retouched from Franco's reference (D-113), study (`wddrive:channel/characters/v6-retouch/`)

| File | Bytes | sha256 | Drive id |
|---|---|---|---|
| `v6-retouch/CastLineupS2.png` | 677,396 | `8b4923cbabdaf6d2…` | `1HWgM22myuSmYWl2otOog0bTdcx6dy1v_` |
| `v6-retouch/CastSheetS2-founder.png` | 615,576 | `bb526d6119db62ff…` | `1R8YaVj2Ite2jc5PLhH96Uw89uA_bAE95` |
| `v6-retouch/CastSheetS2-warren-buffett.png` | 691,541 | `3510102ffa80c5d6…` | `1Qr-T8E4EWsr41Z7j-4kOV-A8EViZEunU` |

Look `sticker2` (`look.tsx` `RETOUCH`): big round white eyes close together with a black pupil that follows `look`/`turn` (lids cut the white from the top), outline × 0.85 (Franco: « rend les personnages plus nettes »: thicker, crisper than the first study's × 0.62), eye outline 7.5, hands × 0.65; sheets rendered at 2× (3840×2160); characters with glasses keep the v1 eye spacing. From the first reference `wddrive:channel/style/refs/ref_franco_01.webp`; more references to come. v1 sheets unchanged (`check_sheets.py`). Waiting for Franco's OK.

## v7-caricature (2026-12-22): stronger, playful caricature, study (`wddrive:channel/characters/v7-caricature/`)

| File | Bytes | sha256 | Drive id |
|---|---|---|---|
| `v7-caricature/CaricatureCompare1.png` | 836,864 | `04b95465e9cca53f…` | `1f01PR6xn4Umiwjh92hldf6ekMvSpweD4` |
| `v7-caricature/CaricatureCompare2.png` | 874,837 | `b85e8504692fdb8d…` | `1UpWtDokVDfw4b5IdmAGGV8E9OFJxW7LE` |
| `v7-caricature/CaricatureCompare3.png` | 808,825 | `b824b18da341faf5…` | `1OsmvTw6KpHQmc4RL9behxmHqU14Svgsb` |
| `v7-caricature/CaricatureViews1.png` | 868,916 | `59e2e2af182820e4…` | `1YhToUuGhogS-sxKwCCoOTalzvKpbVCRg` |
| `v7-caricature/CaricatureViews2.png` | 828,655 | `dd8acd51a3a5ea35…` | `1Ti34tYUri4SzcdvZF88s4CYgY_7dRRbG` |

Look `sticker3` (`caricature.tsx`), asked by Franco 2026-12-22 (more caricature, a bit playful, a bit more recognisable, slightly larger). Per person: head outline, hair volume, nose, ears, brows, glasses, clothes details; `STRENGTH` (0.55) is the dial for more or less. CaricatureCompare1–3 show `sticker2` above `sticker3`. Checked: v1 sheets 17 × 99 dB; `sticker2` line-up and Jensen sheet pixel-identical. **Franco's OK 2026-12-22 (D-116)**: base 2.1, from 006; 005 stays on `sticker2` (D-114).

## v8-anonymous (2026-12-23): anonymous people in black and white (D-117, `wddrive:channel/characters/v8-anonymous/`)

| File | Bytes | sha256 |
|---|---|---|
| `v8-anonymous/anonymes_planche.png` | 294745 | `2a13718cc93e5e57…` |
| `v8-anonymous/anonymes_demo.mp4` | 4252878 | `ed0233176a953135…` |

`PlainSheet` (still) and `PlainDemo` (13 s, 1080p, no sound, stand-in set). `check_sheets.py`: 17 × 99 dB, existing characters unchanged. Waiting for Franco's look.

## v9-companies (2026-12-23): companies as characters (D-118, `wddrive:channel/characters/v9-companies/`)

| File | Bytes | sha256 |
|---|---|---|
| `v9-companies/entreprises_planche.png` | 256001 | `e7bac3012de3729e…` |

Still `CompanySheet` (`company.tsx`). Logos: `LIC-LOGO-0001`.

## v10-badges (2026-12-23): name badges (D-119, `wddrive:channel/characters/v10-badges/`)

| File | Bytes | sha256 |
|---|---|---|
| `v10-badges/badges_planche.png` | 338527 | `0182b2cc1d004fb5…` |
| `v10-badges/badges_demo.mp4` | 1754119 | `5f4d06e902e043db…` |

Still `BadgeSheet`, composition `BadgeDemo` (11 s, no sound, stand-in set).

## v11-openai (2026-12-23): Sam Altman, Ilya Sutskever, Sarah Friar for 006 (`wddrive:channel/characters/v11-openai/`)

| File | Bytes | sha256 | Drive id |
|---|---|---|---|
| `v11-openai/CaricatureViews3.png` | 854819 | `60d6a724bc1c267f…` | `1P0M6pm_OsKDpcnfGbahCHsEt0g7jaoXC` |
| `v11-openai/CastSheetS3-ilya-sutskever.png` | 743671 | `59ad7f1adb28f0af…` | `1vramwewKWUXlcc3EXMjckLlYHVZJNrYP` |
| `v11-openai/CastSheetS3-sam-altman.png` | 757892 | `2856feab6293d287…` | `1eBK9ZhYzzHJ6p89eEelm6XMFK6VvEpUx` |
| `v11-openai/CastSheetS3-sarah-friar.png` | 898091 | `c6a04840854dd15c…` | `19PR6np0oaT7HQIjMqRuFknr3PFQr0Rmt` |

Look `sticker3`, 3840×2160. New hair parts: `tousled`, `receding`, `long` (front, side and back views). Traits set from public photos (viewed only, not kept). Descriptions approved by Franco at V2 of 006; sheets approved the same day (« Dessins OK »). Regression: 16 existing sheets at 99 dB; `CastLineup` reference renewed because three people were added.

## v12-asml (2026-12-24): Bob, Hiroo Kinoshita, Christophe Fouquet and five companies for 007 (`wddrive:channel/characters/v12-asml/`)

| File | Bytes | sha256 |
|---|---|---|
| `v12-asml/CaricatureViews4.png` | 801526 | `b46458f12c35b284…` |
| `v12-asml/CastSheetS3-christophe-fouquet.png` | 757668 | `e436ecb782e64a33…` |
| `v12-asml/CastSheetS3-cn-engineer.png` | 751448 | `36886d0e6ea00a38…` |
| `v12-asml/CastSheetS3-hiroo-kinoshita.png` | 751975 | `aaa6ed4129e13bce…` |
| `v12-asml/CompanySheet007.png` | 396281 | `dc36c5d3e199f92a…` |

Look `sticker3`, 3840×2160. New hair part `crop` (front and side), lab coat extras, badge on an invented character (`badge: true`). Traits from public portraits (viewed only, not kept). Descriptions approved by Franco at V2 of 007; sheets approved the same day (« Dessins et scènes OK »). Regression: 19 existing sheets at 99 dB; `CastLineup` reference renewed because three people were added.

## v13-tesla-spacex (2026-12-25): Robyn Denholm for 008 (`wddrive:channel/characters/v13-tesla-spacex/`)

| File | Bytes | sha256 |
|---|---|---|
| `v13-tesla-spacex/CaricatureViews5.png` | 373050 | `08588e55ce5203fe…` |
| `v13-tesla-spacex/CastSheetS3-robyn-denholm.png` | 844042 | `c74ceb0aa8459842…` |

Look `sticker3`, 3840×2160. New hair part `pixie` (front, side and back). Traits from a public 2018 conference photo (viewed only, not kept): hair is short, not shoulder-length as the description said. Drawing approved by Franco (« Créer Denholm », N0021); **sheet waiting for his OK**. Regression: 22 existing sheets at 99 dB; `CastLineup` reference renewed because one person was added.
