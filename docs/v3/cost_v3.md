# What v3 costs and delivers (measured 2026-12-22)

Method of `cost_002.md`. Sources, all read 2026-12-22 (UTC) unless dated: **[S]** `list_sessions`, `list_events`; **[G]** full `git log` (clone unshallowed); **[J]** `state.json`, `notes.json`, `validations.json`, `evals.json`; **[Y]** YouTube Data API; **[C]** Cloudflare GraphQL analytics and pricing page. 001–002 = v2; 003 = v3; 004 = v3.1, unfinished.

## 1. Production per video
| Measured | 001 | 002 | 003 | 004 so far | Decided | Assumed |
|---|---|---|---|---|---|---|
| Sessions (false starts) [S] | 22 (baseline 2026-12-13) | 25 | **9** (0) | 3 (0) | ≤ 12 (D-91) | 002 = 24 (2) under v3's false-start rule |
| Length, min [Y] | 11.5 | 12.7 | 16.3 | ≈ 13.3 (script) | follows story (D-94) | — |
| Folder commits [G] | 71 | 111 | 80 | 26 | — | — |
| Start → public, days [S, G, Y] | 1.8 | 4.0 | **6.4** | open since 12-18 | — | — |
| Active hours: commit gaps < 60 min [G] | 11.6 | 13.6 | 9.4 | 2.3 | — | proxy, undercounts |
| Versions: facts / script / audio / picture / mix [J] | no `state.json` | 6 / 15 / 15 / 2 / 1 | 4 / 2 / 1 / **5** / 2 | 3 / 2 / – / – / – | — | — |
| Notes: blocking / major / minor [J] | 0 / 21 / 59 | 2 / 54 / 99 | 1 / 25 / 43 | 0 / 13 / 34 | — | — |
| By source: fact-check / Braintrust / Franco / other | 20 / 28 / 18 / 14 | 52 / 54 / 25 / 24 | 30 / 25 / 14 / 0 | 22 / 15 / 10 / 0 | Braintrust once (D-90) | Franco notes ≈ his decisions |
| Franco's minutes [J] | none | 15 (1 gate) | 20 (1 gate) | none | every gate (E10) | time saved: **unproven** |
| Franco's scores [J] | voice 3 | 3, rejected, 4, 4 | 4, 4, 3.5; **V4 missing** | V1 4; P, V2 unscored | — | — |

- 003: A1, B1, C1–C3, D1–D4. 004: A1, B1, C1; C2 never opened.
- Uncounted system/channel sessions since 12-13: 7 (v2: 18, audit and upgrade).
- 003's four longest waits before publication total 117 h of 154 h: V1 52 h, script 26 h, sound 26 h, music 13 h [G]. Assumed: all waited on Franco (nights included).
- 004 waits for the V-INTER voice (Drive folder empty) and a length decision since 12-20 01:26.
- List-price equivalent (not a bill) [S]: 003 ≈ $148 (D3: $31), 004 ≈ $32; v2 not measured.

## 2. Criteria E1–E11
| | 003 measured | 004 measured |
|---|---|---|
| E1, E2 | pass; 1 blocking + 14 major fact-check notes closed | pass per handover; 5 major closed; `evals.json` empty |
| E3 | pass, after 9 picture faults found and fixed on v5 | not reached |
| E4 | pass, 16.3 min | open: ≈ 13.3 vs 15–17 min |
| E5 | not given | not reached |
| E6 | pass, 0 wrong name or figure | not reached |
| E7 | pass, 0 fail (animatic, D1, v5) | not reached |
| E8 | −14.0 LUFS, −2.4 dBTP pass; music-under-voice gap not recorded | not reached |
| E9 | 10 pass, 1 warning, 0 fail | not reached |
| E10 | **1 of 4 gates complete** (V2) | 0 of 3 |
| E11 | not applicable at A; packaging done at D4 | P picked; hook promise at ≈ 35 s vs 30 s |

**Who caught what (003).** Fact-check: N0046, blocking. Franco: weak hook (V3). E3: 9 faults. **Missed by E7 and by E3 at D1**: framing faults across all 10 sections, wrong person receiving the White House calls; found in D3, the pass Franco requested (`views/D3_corrections_fr.md`). Session D3: 20 of 80 commits, mix included.

**Escaped errors**: `channel/errors.jsonl` has 0 rows, never written: "not logged", not "none".

**Gate skipped**: 003 went public 12-20 23:00, no V4 recorded.

## 3. Session start
| Measured (`wc -w`) | Words | Decided | Assumed |
|---|---|---|---|
| CLAUDE + overview + sessions | 1,558 | — | — |
| + A card, `weekly.md` | 2,710 | ≤ 3,000 (D-90) | — |
| + B card, characters, 004 handover | 3,404 | ≤ 3,000 | cards read whole |
| + C card, characters, animation, voices, 004 handover | **5,270** | ≤ 3,000 | same |
| + D card, animation, sound, lessons, 003 handover | **4,550** | ≤ 3,000 | same |

v2: 25,000–28,000 (≈ −80 %). 004's handover: 695 words (limit 600). First request of 004 C1: 90,280 tokens; assumed cause: tools and plugins (check: same start, plugins off).

**Handoff**: the 12 sessions ended at 21–46 % of a 1M-token window; none reached 50 % or 80 % (D-95). Assumed: no earlier compaction.

## 4. Weekly program, 2026-W52
| Measured | Decided | Assumed |
|---|---|---|
| Sunday: 1 h 24, start to last pick, Franco's answers included [S, G] | ≤ 4 h (D-104) | his reading time inside it |
| 6 ideas, 18 thumbnail ideas, 3 rounds | 6 ideas | — |
| `lessons.md`: no Studio numbers | each Sunday | — |
| **0 of 2 due videos started** (Mon 12-21, Tue 12-22: no 005 folder) | 6 videos/week | 6 full-track videos ≈ 54 sessions; light track untested |
| FLUX.2 [dev] images before code 4006: 12-20 **5** (45,882 neurons), 12-21 **3** (44,495) [C] | 3 thumbnails per video day | "5/day" is unreliable |
| Free allocation 10,000 neurons/day; above, $0.011 per 1,000 on Workers Paid [C] | free route (D-102) | strict limit ≈ 1 image/day; paid ≈ $0.10–0.16 each + plan fee (unchecked) |

## 5. Audience — waiting for Franco
No CTR, retention or traffic numbers received; no YouTube OAuth variables set.

| Public views [Y], 20:47 UTC | Views | Live title | Planned title |
|---|---|---|---|
| 001 (day 16) | 23 | The rise of NVidia | Nvidia explained in 11 minutes |
| 002 (day 8) | 21 | Anthropic explained in 12 minutes. | none of the 3 in `publish.json` |
| 003 (day 2) | 2 | Who Really Brought Jensen Huang Back? | alternative; main pick was "How One Man Walking Out Erased $1 Trillion" |
| 003 Shorts ×3 | 48 / 89 / 127 | — | — |

Subscribers: 0. Better packaging is **unproven**: too few views, and live titles differ from picks (003 may be a Test & Compare variant; asked 12-21).

## 6. Readiness for 005 (D-113–D-115)
**Ready**: `CastLineupS2` and `CastSheetS2-jensen-huang` render; `check_sheets.py` ok for v1; 19/19 voice clips match their listed sha256 prefix; set references D1–D3 on Drive.

**Gaps**
- Jensen's `sticker2` eyes overflow his glasses; names overlap on the line-up sheet.
- `channel/music/` is empty: no channel track (D-105).
- French voice generation untested (D-111).
- Voice names missing (LIC-EL-0014–0016); LIC-CFAPI-0001 terms unread.

## 7. Open points
`STATE.md` still says 003 is in block D; 002's G4 and 003's V4 are unrecorded; `overview.md` and `weekly.md` say "5 images/day". Recommendations: `research_notes/evaluation_systeme_v3_fr.md`.
