# Lot U6 — dry run of the packaging method on 001's promise (text only)

Worker 7, 2026-12-08. **Nothing was generated** (D-84 Q7: thumbnails are described before any generation). 001 stays as published (D-86); this is an exercise of card 10's method, not a proposal to change 001 live.

## Promise sentence (rebuilt from 001's hook, since 001's plan predates card 03 v2)
> Nvidia's first chip flopped and it nearly went bankrupt; by fiscal 2026 it brought in $215.9 billion — we score each bet it made, from the documents.

Facts: F003/F004 (first chip pulled, early 1996), F006 (near bankruptcy, **company's own later account**: attributed in the video), F009 (losses to late 1997), F045 ($215.9 bn, fiscal 2026). 27 words.

## Titles (D-84 Q6: contrast or bet from the promise; no format title)
| # | Title | Form | Chars | Fact basis |
|---|---|---|---|---|
| 1 | Nvidia Lost Its First Bet. Then It Kept Betting. | bet | 48 | F003/F004; "bet" = the ledger device |
| 2 | From a Flopped First Chip to $215.9 Billion: Nvidia's Bets, Scored | contrast | 66 | F004, F045 |
| 3 | The Wrong Bet That Almost Ended Nvidia | bet + stake | 38 | F004, F006 (own account: the video attributes it) |

Lint: `clearance.title_issues([...], 686.95)` → `[]` for all three; the live title "Nvidia explained in 11 minutes" → 1 warning (format title). Checked 2026-12-08 in this session.

## Thumbnail options (D-84 Q7: one conflict image each, described in text; status `described`)
| id | Conflict | Image (read at 320×180) | Emotion | Text (code) |
|---|---|---|---|---|
| T1 | Bet one is lost | The Bet ledger page, close and large; line "BET 1" struck through with a thick red stroke; a coin rolls off the page edge | the engineer (CH01), hand on his head, eyes wide, at the right third | BET 1: LOST |
| T2 | Nearly dead → giant | Split frame: left, the shelf of unsold boxes under the dim lamp; right, a towering amber counter; a crack between the halves | the engineer (CH01) on the left side, small, staring up at the counter, unsettled | $215.9B |
| T3 | The coin still in the air | The dime spinning mid-air above the ledger, the next bet line blank, the lamp casting a hard shadow | the card buyer (CH02) leaning in, holding his breath | NEXT BET? |

Rules held: no real person drawn (CH05 Jensen Huang left out: §9.2 risk at thumbnail size), text set by code (§9.3), no logo inside a generated image, Bet ledger as the conflict (L3 F3.3, L4 F1.3), same promise as titles and the hook's first 5 s ("bet one is already lost").
Pairing for PU4 and a Test & compare run: title 1 + T1, title 2 + T2.

## Clearance on a copy of 001 (scratchpad, the repo's `clearance.json` untouched)
`python3 system/publish/clearance.py <copy>/videos/001-nvidia` → `{"checks": 11, "pass": 9, "warn": 2, "fail": 0}`: warn 1 = ElevenLabs samples `to_check` (unchanged); warn 2 = title form on "Nvidia explained in 11 minutes"; AI disclosure pass (reason cites D-79).
