# 04_audio, 014: the English voice with hook A (session 5, 2027-01-01)
Script v3, word for word. **10:00.30** (600.30 s), 1,647 words, 165 words a minute with the silences. Franco approved the voice of script v2 (« Voix validée, continue »); the new hook and the two corrected lines too (« Hook et phrases validés », 2027-01-01).

| File | Where | What |
|---|---|---|
| `voice.flac` | Drive | the whole voice, 48 kHz mono, -16.1 LUFS, peak -1.4 dBFS. **Every time below and in the JSON files is counted from its first sample** |
| `S01.flac` … `S08.flac` | Drive | one per chapter; put end to end they are `voice.flac`, sample for sample |
| `014_hook_A_franco.mp3`, `014_voice_v3_franco.mp3` | Drive | light copies for Franco: the hook alone, the whole voice |
| `approved_v2/` | Drive | the voice Franco approved, complete, with its own times: kept until he approves the new hook |
| `takes.tar`, `verify.json` | Drive | all the takes and their checks; second reading of the finished file |
| `lines.json` | Git | each line: voice text, chosen take, what was heard, error, pace |
| `words.json` | Git | each word: start, end |
| `blocks.json` | Git | each scene and line: start, end, silence after |

Made again with `system/thumbs/film_014/` (its README; choices in `choices.json`). `blocks.json` names the chapter file of each scene, but its times are those of the whole film.

## Chapters
S01 37.2 s · S02 52.3 s · S03 107.8 s · S04 48.9 s · S05 95.7 s · S06 110.9 s · S07 66.7 s · S08 80.9 s. A chapter file starts 0.45 s before its first word.

## Scenes
| Scene | | Voice starts | Voice ends | Seconds | Silence after |
|---|---|---|---|---|---|
| B01.01 | Yes to double | 0.25 (0:00.25) | 8.19 (0:08.19) | 7.9 | 0.9 |
| B01.02 | One price | 9.09 (0:09.09) | 20.89 (0:20.89) | 11.8 | 0.35 |
| B01.03 | The crack | 21.24 (0:21.24) | 28.05 (0:28.05) | 6.8 | 0.4 |
| B01.04 | Behind the wall | 28.45 (0:28.45) | 33.50 (0:33.50) | 5.0 | 0.4 |
| B01.05 | The notebook | 33.90 (0:33.90) | 36.24 (0:36.24) | 2.3 | 1.4 |
| B02.01 | The merchant | 37.64 (0:37.64) | 88.54 (1:28.54) | 50.9 | 1.4 |
| B03.01 | A black car | 89.94 (1:29.94) | 124.22 (2:04.22) | 34.3 | 1.1 |
| B03.02 | Umbrellas | 125.32 (2:05.32) | 164.25 (2:44.25) | 38.9 | 1.1 |
| B03.03 | The storm | 165.35 (2:45.35) | 196.31 (3:16.31) | 31.0 | 1.4 |
| B04.01 | The reasons leave | 197.71 (3:17.71) | 230.28 (3:50.28) | 32.6 | 1.1 |
| B04.02 | First answer | 231.38 (3:51.38) | 245.22 (4:05.22) | 13.8 | 1.4 |
| B05.01 | How big is the gap | 246.62 (4:06.62) | 274.01 (4:34.01) | 27.4 | 1.1 |
| B05.02 | He rolls it | 275.11 (4:35.11) | 340.89 (5:40.89) | 65.8 | 1.4 |
| B06.01 | One foot out the door | 342.29 (5:42.29) | 384.98 (6:24.98) | 42.7 | 1.1 |
| B06.02 | Same price, two faces | 386.08 (6:26.08) | 410.13 (6:50.13) | 24.0 | 1.1 |
| B06.03 | The two spirits | 411.23 (6:51.23) | 433.68 (7:13.68) | 22.5 | 1.1 |
| B06.04 | The switch you have | 434.78 (7:14.78) | 451.76 (7:31.76) | 17.0 | 1.4 |
| B07.01 | Sam | 453.16 (7:33.16) | 486.58 (8:06.58) | 33.4 | 1.1 |
| B07.02 | Two ways to count | 487.68 (8:07.68) | 518.50 (8:38.50) | 30.8 | 1.4 |
| B08.01 | The answer | 519.90 (8:39.90) | 563.61 (9:23.61) | 43.7 | 1.1 |
| B08.02 | Next door | 564.71 (9:24.71) | 599.11 (9:59.11) | 34.4 | 1.2 |

The film ends 1.2 s after the last word (silence asked by the script).

## Offset from the approved voice (script v2)
Same takes, same silences, moved. **Three offsets, not one**, because script v3 also corrects two later lines, recorded again:
| From | To | Add to the old time |
|---|---|---|
| L02.01.01 | L04.01.03 (new take, +0.54 s) | -0.47 s |
| L04.01.04 | L05.01.01 (new take, +2.40 s) | +0.07 s |
| L05.01.02 | end | +2.47 s |

## Hook A, marks
Held silences: before the click, and after "sixty-six". The others are 0.3 to 0.4 s.
| Mark | Time | Against the voice |
|---|---|---|
| rain goes dull | 7.95 | "yes" ends at 7.93 |
| **click**, button becomes the **doorbell** | 8.60 | 0.67 s after "yes", 0.50 s before "Today" (9.10) |
| **pumpkin falls** | 20.70 | 0.27 s after "sixty-six" ends (20.43); the voice comes back at 21.24 |
| pencil lines, first label | 21.24 | "Invented" |
| second label | 23.69 | "Two" |
| **crack** opens | 25.72 | "So where"; $23 readable on "twenty-three", 26.49 |
| hat pulled down | 29.18 | "base price" |
| hand opens on the **die** | 31.51 | "But some prices" |
| die thrown, then the map | 32.62 | "tests"; the three cars on "random", 33.04 to 33.34 |
| **notebook** slams on the die | 33.80 | 0.28 s before "So how" |
| he writes | 34.08 | to "pay?", ends 35.92 |
| page turns | 36.24 to 37.64 | the merchant speaks of apples from 37.64 |

## Page turns between chapters
- S01 → next chapter: silence from 36.24 to 37.64 (1.4 s)
- S02 → next chapter: silence from 88.54 to 89.94 (1.4 s)
- S03 → next chapter: silence from 196.31 to 197.71 (1.4 s)
- S04 → next chapter: silence from 245.22 to 246.62 (1.4 s)
- S05 → next chapter: silence from 340.89 to 342.29 (1.4 s)
- S06 → next chapter: silence from 451.76 to 453.16 (1.4 s)
- S07 → next chapter: silence from 518.50 to 519.90 (1.4 s)

## Time stop (B07.01, L07.01.04)
silence 468.52 to 469.32 (0.8 s, the scene freezes here) · "Stop." at 469.32 · "Look" 470.48 · "Eight" 471.94 · speech ends 475.77 (6.4 s, limit 7) · silence to 476.72 (0.95 s, sits back, wink, restart).

## Call to subscribe (L04.02.02)
238.44 to 241.31 (2.9 s, limit 5).

## Words that carry a picture
| Picture | Word | Starts at |
|---|---|---|
| button 2x on the screen | L01.01.02 "app" | 5.27 |
| the two prices: $89.05 | L01.02.01 "eighty-nine" | 13.10 |
| Nina's price, $65.95 | L01.02.03 "sixty-six" | 19.89 |
| pencil lines, first label | L01.03.01 "Invented" | 21.24 |
| second label | L01.03.01 "Two" | 23.70 |
| question written in the notebook | L01.05.01 "So" | 34.08 |
| the causes drop in the box | L02.01.04 "length" | 63.31 |
| hat over his eyes | L02.01.05 "Uber" | 77.50 |
| napkin, the sum starts | L03.01.03 "Three" | 113.35 |
| 22.70 circled | L03.01.03 "twenty-two" | 117.57 |
| umbrellas become cars | L03.02.02 "Now" | 136.83 |
| pop-up, yes | L03.02.04 "yes" | 162.49 |
| bolt and pop-up leave | L04.01.01 "No" | 201.14 |
| Kalanick leaves | L04.01.04 "Kalanick" | 222.76 |
| he is gone | L04.01.04 "What" | 228.21 |
| forty-two percent | L05.01.01 "forty-two" | 259.40 |
| the die is taken out | L05.01.02 "die" | 273.55 |
| five hundred | L05.02.03 "hundred" | 293.49 |
| 506 circled | L05.02.03 "six" | 297.67 |
| die onto the map of cars | L05.02.04 "Uber" | 301.58 |
| the coupon goes to the door | L06.01.03 "The" | 357.35 |
| $82.08 crossed out | L06.02.01 "eighty-two" | 393.24 |
| the switch | L06.04.01 "Privacy" | 442.92 |
| a car has been waiting | L06.04.02 "somebody's" | 449.06 |
| insurance tray | L07.01.05 "Insurance" | 478.08 |
| umbrella | L08.01.02 "moment" | 527.65 |
| die | L08.01.02 "die" | 532.94 |
| coupon | L08.01.02 "coupon" | 534.81 |
| the car they share | L08.02.03 "One" | 582.12 |
| thirty-three | L08.02.03 "thirty-three" | 585.48 |
