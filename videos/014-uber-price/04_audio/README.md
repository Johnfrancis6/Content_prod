# 04_audio, 014: the final English voice (session 5, pass 1, 2027-01-01)
Script v2, word for word. **9:57.8** (597.83 s), 1,634 words, 164 words a minute with the silences. Nobody has listened to it by ear yet: Franco does.

| File | Where | What |
|---|---|---|
| `voice.flac` | Drive | the whole voice, 48 kHz mono, -16.1 LUFS, peak -1.4 dBFS. **Every time below and in the JSON files is counted from its first sample** |
| `S01.flac` … `S08.flac` | Drive | one per chapter; put end to end they are `voice.flac`, sample for sample |
| `014_voice_franco.mp3` | Drive | light copy for Franco |
| `takes.tar`, `verify.json` | Drive | all the takes and their checks; second reading of the finished file |
| `lines.json` | Git | each line: voice text, chosen take, what was heard, error, pace |
| `words.json` | Git | each word: start, end |
| `blocks.json` | Git | each scene and line: start, end, silence after |

Made again with `system/thumbs/film_014/` (its README; choices in `choices.json`). `blocks.json` names the chapter file of each scene, but its times are those of the whole film.

## Chapters
S01 37.7 s · S02 52.3 s · S03 107.8 s · S04 48.4 s · S05 93.3 s · S06 110.9 s · S07 66.7 s · S08 80.9 s. A chapter file starts 0.45 s before its first word.

## Scenes
| Scene | | Voice starts | Voice ends | Seconds | Silence after |
|---|---|---|---|---|---|
| B01.01 | Same ride, two prices | 0.40 (0:00.40) | 20.49 (0:20.49) | 20.1 | 1.1 |
| B01.02 | The question | 21.59 (0:21.59) | 36.71 (0:36.71) | 15.1 | 1.4 |
| B02.01 | The merchant | 38.11 (0:38.11) | 89.01 (1:29.01) | 50.9 | 1.4 |
| B03.01 | A black car | 90.41 (1:30.41) | 124.69 (2:04.69) | 34.3 | 1.1 |
| B03.02 | Umbrellas | 125.79 (2:05.79) | 164.72 (2:44.72) | 38.9 | 1.1 |
| B03.03 | The storm | 165.82 (2:45.82) | 196.78 (3:16.78) | 31.0 | 1.4 |
| B04.01 | The reasons leave | 198.18 (3:18.18) | 230.21 (3:50.21) | 32.0 | 1.1 |
| B04.02 | First answer | 231.31 (3:51.31) | 245.15 (4:05.15) | 13.8 | 1.4 |
| B05.01 | How big is the gap | 246.55 (4:06.55) | 271.54 (4:31.54) | 25.0 | 1.1 |
| B05.02 | He rolls it | 272.64 (4:32.64) | 338.42 (5:38.42) | 65.8 | 1.4 |
| B06.01 | One foot out the door | 339.82 (5:39.82) | 382.51 (6:22.51) | 42.7 | 1.1 |
| B06.02 | Same price, two faces | 383.61 (6:23.61) | 407.65 (6:47.65) | 24.0 | 1.1 |
| B06.03 | The two spirits | 408.75 (6:48.75) | 431.21 (7:11.21) | 22.5 | 1.1 |
| B06.04 | The switch you have | 432.31 (7:12.31) | 449.29 (7:29.29) | 17.0 | 1.4 |
| B07.01 | Sam | 450.69 (7:30.69) | 484.11 (8:04.11) | 33.4 | 1.1 |
| B07.02 | Two ways to count | 485.21 (8:05.21) | 516.03 (8:36.03) | 30.8 | 1.4 |
| B08.01 | The answer | 517.43 (8:37.43) | 561.14 (9:21.14) | 43.7 | 1.1 |
| B08.02 | Next door | 562.24 (9:22.24) | 596.63 (9:56.63) | 34.4 | 1.2 |

The film ends 1.2 s after the last word (silence asked by the script).

## Page turns between chapters
- S01 → next chapter: silence from 36.71 to 38.11 (1.4 s)
- S02 → next chapter: silence from 89.01 to 90.41 (1.4 s)
- S03 → next chapter: silence from 196.78 to 198.18 (1.4 s)
- S04 → next chapter: silence from 245.15 to 246.55 (1.4 s)
- S05 → next chapter: silence from 338.42 to 339.82 (1.4 s)
- S06 → next chapter: silence from 449.29 to 450.69 (1.4 s)
- S07 → next chapter: silence from 516.03 to 517.43 (1.4 s)

## Time stop (B07.01, L07.01.04)
silence 466.05 to 466.85 (0.8 s, the scene freezes here) · "Stop." at 466.85 · "Look" 468.01 · "Eight" 469.47 · speech ends 473.30 (6.4 s, limit 7) · silence to 474.25 (0.95 s, sits back, wink, restart).

## Call to subscribe (L04.02.02)
238.36 to 241.24 (2.9 s, limit 5).

## Words that carry a picture
| Picture | Word | Starts at |
|---|---|---|
| the two prices | L01.01.02 "eighty-nine" | 8.13 |
| Nina's price | L01.01.02 "sixty-six" | 10.33 |
| question written in the notebook | L01.02.03 "So" | 34.55 |
| the causes drop in the box | L02.01.04 "length" | 63.78 |
| hat over his eyes | L02.01.05 "Uber" | 77.97 |
| napkin, the sum starts | L03.01.03 "Three" | 113.82 |
| 22.70 circled | L03.01.03 "twenty-two" | 118.04 |
| umbrellas become cars | L03.02.02 "Now" | 137.30 |
| pop-up, yes | L03.02.04 "yes" | 162.96 |
| bolt and pop-up leave | L04.01.01 "No" | 201.61 |
| Kalanick leaves | L04.01.04 "Kalanick" | 222.69 |
| he is gone | L04.01.04 "What" | 228.13 |
| forty-two percent | L05.01.01 "forty-two" | 256.91 |
| the die is taken out | L05.01.02 "die" | 271.08 |
| five hundred | L05.02.03 "hundred" | 291.01 |
| 506 circled | L05.02.03 "six" | 295.20 |
| die onto the map of cars | L05.02.04 "Uber" | 299.11 |
| the coupon goes to the door | L06.01.03 "The" | 354.88 |
| $82.08 crossed out | L06.02.01 "eighty-two" | 390.77 |
| the switch | L06.04.01 "Privacy" | 440.45 |
| a car has been waiting | L06.04.02 "somebody's" | 446.59 |
| insurance tray | L07.01.05 "Insurance" | 475.61 |
| umbrella | L08.01.02 "moment" | 525.18 |
| die | L08.01.02 "die" | 530.47 |
| coupon | L08.01.02 "coupon" | 532.34 |
| the car they share | L08.02.03 "One" | 579.65 |
| thirty-three | L08.02.03 "thirty-three" | 583.01 |
