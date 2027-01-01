# 04_audio, 014: the English voice with hook A (session 5, 2027-01-01)
Script v3, word for word. **10:01.86** (601.86 s), 1,647 words, 164 words a minute with the silences. Franco approved the voice of script v2 (« Voix validée, continue »); the new hook and the two corrected lines too (« Hook et phrases validés », 2027-01-01).

**Silences changed by central (D-176, 2027-01-01)**: 1.7 s instead of 0.4 after "never random" (L01.04.01), 1.65 s instead of 1.4 after "pay?" (L01.05.01), so that the detective's gesture is seen. No word touched: compared sample by sample. Everything from L01.05.01 is 1.30 s later, everything from L02.01.01 is 1.55 s later. `verify.json` and the two light mp3 are from before this change.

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
S01 38.7 s · S02 52.3 s · S03 107.8 s · S04 48.9 s · S05 95.7 s · S06 110.9 s · S07 66.7 s · S08 80.9 s. A chapter file starts 0.45 s before its first word.

## Scenes
| Scene | | Voice starts | Voice ends | Seconds | Silence after |
|---|---|---|---|---|---|
| B01.01 | Yes to double | 0.25 (0:00.25) | 8.19 (0:08.19) | 7.9 | 0.9 |
| B01.02 | One price | 9.09 (0:09.09) | 20.89 (0:20.89) | 11.8 | 0.35 |
| B01.03 | The crack | 21.24 (0:21.24) | 28.05 (0:28.05) | 6.8 | 0.4 |
| B01.04 | Behind the wall | 28.45 (0:28.45) | 33.50 (0:33.50) | 5.0 | 1.7 |
| B01.05 | The notebook | 35.20 (0:35.20) | 37.54 (0:37.54) | 2.3 | 1.65 |
| B02.01 | The merchant | 39.19 (0:39.19) | 90.09 (1:30.09) | 50.9 | 1.4 |
| B03.01 | A black car | 91.49 (1:31.49) | 125.77 (2:05.77) | 34.3 | 1.1 |
| B03.02 | Umbrellas | 126.87 (2:06.87) | 165.80 (2:45.80) | 38.9 | 1.1 |
| B03.03 | The storm | 166.90 (2:46.90) | 197.86 (3:17.86) | 31.0 | 1.4 |
| B04.01 | The reasons leave | 199.26 (3:19.26) | 231.83 (3:51.83) | 32.6 | 1.1 |
| B04.02 | First answer | 232.93 (3:52.93) | 246.77 (4:06.77) | 13.8 | 1.4 |
| B05.01 | How big is the gap | 248.17 (4:08.17) | 275.56 (4:35.56) | 27.4 | 1.1 |
| B05.02 | He rolls it | 276.66 (4:36.66) | 342.44 (5:42.44) | 65.8 | 1.4 |
| B06.01 | One foot out the door | 343.84 (5:43.84) | 386.53 (6:26.53) | 42.7 | 1.1 |
| B06.02 | Same price, two faces | 387.63 (6:27.63) | 411.68 (6:51.68) | 24.0 | 1.1 |
| B06.03 | The two spirits | 412.78 (6:52.78) | 435.23 (7:15.23) | 22.5 | 1.1 |
| B06.04 | The switch you have | 436.33 (7:16.33) | 453.31 (7:33.31) | 17.0 | 1.4 |
| B07.01 | Sam | 454.71 (7:34.71) | 488.13 (8:08.13) | 33.4 | 1.1 |
| B07.02 | Two ways to count | 489.23 (8:09.23) | 520.05 (8:40.05) | 30.8 | 1.4 |
| B08.01 | The answer | 521.45 (8:41.45) | 565.16 (9:25.16) | 43.7 | 1.1 |
| B08.02 | Next door | 566.26 (9:26.26) | 600.66 (10:00.66) | 34.4 | 1.2 |

The film ends 1.2 s after the last word (silence asked by the script).

## Offset from the approved voice (script v2)
Same takes, same silences, moved. **Three offsets, not one**, because script v3 also corrects two later lines, recorded again:
| From | To | Add to the old time |
|---|---|---|
| L02.01.01 | L04.01.03 (new take, +0.54 s) | +1.08 s |
| L04.01.04 | L05.01.01 (new take, +2.40 s) | +1.62 s |
| L05.01.02 | end | +4.02 s |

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
| **notebook** slams on the die | 33.80 | 1.58 s before "So how": his look up and the glint have the silence to themselves |
| he writes | 35.38 | to "pay?", ends 37.22 |
| page turns | 37.54 to 39.19 | the merchant speaks of apples from 39.19 |

## Page turns between chapters
- S01 → next chapter: silence from 37.54 to 39.19 (1.65 s)
- S02 → next chapter: silence from 90.09 to 91.49 (1.4 s)
- S03 → next chapter: silence from 197.86 to 199.26 (1.4 s)
- S04 → next chapter: silence from 246.77 to 248.17 (1.4 s)
- S05 → next chapter: silence from 342.44 to 343.84 (1.4 s)
- S06 → next chapter: silence from 453.31 to 454.71 (1.4 s)
- S07 → next chapter: silence from 520.05 to 521.45 (1.4 s)

## Time stop (B07.01, L07.01.04)
silence 470.07 to 470.87 (0.8 s, the scene freezes here) · "Stop." at 470.87 · "Look" 472.03 · "Eight" 473.49 · speech ends 477.32 (6.4 s, limit 7) · silence to 478.27 (0.95 s, sits back, wink, restart).

## Call to subscribe (L04.02.02)
239.99 to 242.86 (2.9 s, limit 5).

## Words that carry a picture
| Picture | Word | Starts at |
|---|---|---|
| button 2x on the screen | L01.01.02 "app" | 5.27 |
| the two prices: $89.05 | L01.02.01 "eighty-nine" | 13.10 |
| Nina's price, $65.95 | L01.02.03 "sixty-six" | 19.89 |
| pencil lines, first label | L01.03.01 "Invented" | 21.24 |
| second label | L01.03.01 "Two" | 23.70 |
| question written in the notebook | L01.05.01 "So" | 35.38 |
| the causes drop in the box | L02.01.04 "length" | 64.86 |
| hat over his eyes | L02.01.05 "Uber" | 79.05 |
| napkin, the sum starts | L03.01.03 "Three" | 114.90 |
| 22.70 circled | L03.01.03 "twenty-two" | 119.12 |
| umbrellas become cars | L03.02.02 "Now" | 138.38 |
| pop-up, yes | L03.02.04 "yes" | 164.04 |
| bolt and pop-up leave | L04.01.01 "No" | 202.69 |
| Kalanick leaves | L04.01.04 "Kalanick" | 224.31 |
| he is gone | L04.01.04 "What" | 229.76 |
| forty-two percent | L05.01.01 "forty-two" | 260.95 |
| the die is taken out | L05.01.02 "die" | 275.10 |
| five hundred | L05.02.03 "hundred" | 295.04 |
| 506 circled | L05.02.03 "six" | 299.22 |
| die onto the map of cars | L05.02.04 "Uber" | 303.13 |
| the coupon goes to the door | L06.01.03 "The" | 358.90 |
| $82.08 crossed out | L06.02.01 "eighty-two" | 394.79 |
| the switch | L06.04.01 "Privacy" | 444.47 |
| a car has been waiting | L06.04.02 "somebody's" | 450.61 |
| insurance tray | L07.01.05 "Insurance" | 479.63 |
| umbrella | L08.01.02 "moment" | 529.20 |
| die | L08.01.02 "die" | 534.49 |
| coupon | L08.01.02 "coupon" | 536.36 |
| the car they share | L08.02.03 "One" | 583.67 |
| thirty-three | L08.02.03 "thirty-three" | 587.03 |
