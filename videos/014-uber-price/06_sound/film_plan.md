# 014 · Sound of the whole film, final mix (2027-01-02, sound session, pass 2)
**Nobody has listened to this mix by ear**: everything below is measured. Made by `system/thumbs/film_014/film_mix.py` from `film_cues.txt`, `film_palette.txt`, `film_beds.json` (the only masters of times and levels; this page is written from them), checked by `film_check.py`.
Drive `06_sound/final/`: `014_film_mix.wav` (48 kHz, 24 bits), stems voice, music, ambience, effects, and `sounds/` (every file used). The stems are at the level of the film; their sum is the mix before its limiter (-1.6 dB at most).

## Measured
- Length: 28889600 samples = 18056 frames of `014_picture_v2_silent.mp4` (601.8667 s), exact. Blocks: 1176 + 1569 + 3233 + 4337 + 3326 + 2003 + 2412.
- -13.9 LUFS, true peak -1.6 dBTP, no clipped sample. From 0 to 39.20: the approved hook mix, sample for sample; the same gain (-0.7 dB) after it, voice stem untouched.
- Words: every line of the film was read by speech recognition on the full mix and on the voice alone. 2 line(s) less well read with the sound than without (`measured.json`, `words`). Effects are lowered under every word (9 dB under it, 14 under names, numbers and key words).
- 454 effects after the hook (48 a minute; the hook has 41 in 39 s), 150 recorded files with the ambiences; no file over 3.3% of the cues. Music: 32 passages, 365 s, 4 tracks, no silent hole.
- Same weight: umbrella, die, coupon [-16.7, -16.7, -16.7] dBFS; the two trays [-12.5, -12.5]; the two calculators put down [-21.7, -21.7]; their keys [-18.7, -18.7].
- Time stop, 470.08 to 478.02: music and ambience at zero.

## Joins between blocks (LUFS of ambience and music, 0.3 s before and after)
- hook|b02: -120.7 / -66.6 (the hook ends on its page, without ambience; the market fades in over 1.5 s)
- b02|b03: -39.7 / -39.5
- b03|b04: -45.2 / -44.2
- b04|b06: -46.9 / -47.0
- b06|b07: -42.8 / -42.5
- b07|b08: -44.1 / -44.5

## Music
| From | To | Track | From (s in the track) | Why, and what cuts it |
|---|---|---|---|---|
| 40.20 | 57.50 | `3_playful` (LIC-MUS-0003) | 39.20 | the merchant; stops on the apple without a price |
| 61.95 | 78.82 | `2_poised` (LIC-MUS-0002) | 149.12 | the phone explained; the brim cuts it |
| 91.80 | 126.05 | `2_poised` (LIC-MUS-0002) | 27.42 | the napkin: a price with a rule; first drop cuts it |
| 127.30 | 136.04 | `3_playful` (LIC-MUS-0003) | 58.19 | umbrellas; the umbrella cuts it |
| 138.20 | 151.88 | `6_energy` (LIC-MUS-0005) | 0.00 | Halloween, surge; the whip cuts it |
| 153.88 | 164.05 | `6_energy` (LIC-MUS-0005) | 14.84 | more drivers; YES cuts it |
| 177.55 | 193.45 | `2_poised` (LIC-MUS-0002) | 61.70 | three decisions; the hand on the switch cuts it |
| 200.00 | 215.40 | `1_calm` (LIC-MUS-0001) | 0.00 | 2016, the tidy screen; the wall cuts it |
| 232.94 | 238.85 | `2_poised` (LIC-MUS-0002) | 78.84 | the turn of the story |
| 249.50 | 260.84 | `2_poised` (LIC-MUS-0002) | 85.70 | the gap; 42.4 % cuts it |
| 262.80 | 272.40 | `2_poised` (LIC-MUS-0002) | 97.70 | a gap, no cause |
| 276.68 | 282.88 | `3_playful` (LIC-MUS-0003) | 12.25 | the merchant; he lets the die go |
| 284.50 | 302.25 | `3_playful` (LIC-MUS-0003) | 30.01 | a hundred customers; the die goes over the edge |
| 303.20 | 321.15 | `2_poised` (LIC-MUS-0002) | 102.84 | Uber tests too: the explaining track, no opinion |
| 329.30 | 338.30 | `3_playful` (LIC-MUS-0003) | 49.00 | a small die; $23 cuts it |
| 348.13 | 359.90 | `3_playful` (LIC-MUS-0003) | 0.00 | the lamps; he brakes |
| 362.40 | 368.90 | `3_playful` (LIC-MUS-0003) | 24.50 | the one who hugs |
| 369.05 | 386.40 | `2_poised` (LIC-MUS-0002) | 125.10 | the two papers: one music over both |
| 387.64 | 396.62 | `1_calm` (LIC-MUS-0001) | 62.76 | two living rooms; same price |
| 402.45 | 411.35 | `1_calm` (LIC-MUS-0001) | 41.23 | the banner |
| 415.28 | 425.55 | `3_playful` (LIC-MUS-0003) | 12.25 | the two spirits |
| 436.33 | 444.65 | `1_calm` (LIC-MUS-0001) | 51.07 | the switch cuts it |
| 461.13 | 470.07 | `2_poised` (LIC-MUS-0002) | 143.98 | two envelopes; time stops |
| 478.28 | 484.62 | `2_poised` (LIC-MUS-0002) | 153.40 | insurance; the tear cuts it |
| 489.30 | 499.20 | `2_poised` (LIC-MUS-0002) | 0.00 | where the money goes |
| 500.40 | 517.25 | `2_poised` (LIC-MUS-0002) | 95.98 | two ways to count: one music over both calculators |
| 526.00 | 539.90 | `1_calm` (LIC-MUS-0001) | 0.00 | never one price: same level on the three landings |
| 559.60 | 565.15 | `1_calm` (LIC-MUS-0001) | 59.68 | the napkin again |
| 566.30 | 575.93 | `3_playful` (LIC-MUS-0003) | 52.06 | Leo's turn; the doorbell cuts it |
| 580.50 | 582.60 | `3_playful` (LIC-MUS-0003) | 3.64 | the first second again, muffled as in the hook |
| 583.67 | 588.90 | `6_energy` (LIC-MUS-0005) | 29.69 | one car |
| 593.95 | 598.14 | `6_energy` (LIC-MUS-0005) | 37.11 | the car goes; stops on the question |

`3_playful` = the merchant, the spirits, Leo next door; `2_poised` = the explanations; `1_calm` = the tidy screen and the answer; `6_energy` = Halloween and the shared car. When two things are compared (two papers, two calculators), one music runs over both. None in the office, on Kalanick's departure, on the page turns. `4_tension` is not used (D-141).

## Ambience
| From | To | File | Level (LUFS) | Place |
|---|---|---|---|---|
| 39.20 | 90.70 | `544338` (LIC-FS-0235) | -42 | market, kept very low |
| 71.90 | 84.00 | `435221` (LIC-FS-0138) | -46 | small rain on the phone |
| 90.40 | 104.00 | `330427` (LIC-FS-0105) | -41 | San Francisco, evening |
| 91.50 | 97.60 | `238229` (LIC-FS-0186) | -45 | cable car on the hill |
| 103.80 | 126.95 | `396421` (LIC-FS-0202) | -43 | inside the car, engine |
| 126.00 | 126.95 | `563291` (LIC-FS-0240) | -42 | first rain on the car |
| 126.90 | 138.20 | `787950` (LIC-FS-0139) | -38 | rain on the awning |
| 138.20 | 151.90 | `435221` (LIC-FS-0138) | -40 | Halloween, rain |
| 151.90 | 154.00 | `787950` (LIC-FS-0139) | -41 | the empty stand |
| 154.00 | 170.90 | `435221` (LIC-FS-0138) | -41 | street, rain |
| 169.30 | 177.40 | `256862` (LIC-FS-0047) | -38 | the storm |
| 174.80 | 193.00 | `435221` (LIC-FS-0138) | -43 | rain at the window, stops by itself |
| 177.00 | 198.40 | `135097` (LIC-FS-0073) | -46 | the room with the switch |
| 198.30 | 207.60 | `203304` (LIC-FS-0184) | -44 | the empty screen, a large room |
| 207.60 | 215.40 | `435221` (LIC-FS-0138) | -41 | street, rain |
| 215.40 | 232.00 | `203304` (LIC-FS-0184) | -44 | the white wall |
| 231.50 | 247.60 | `135097` (LIC-FS-0073) | -46 | notebook |
| 247.20 | 252.90 | `330427` (LIC-FS-0105) | -41 | two doors, dusk |
| 252.80 | 273.30 | `135097` (LIC-FS-0073) | -46 | wall of phones, table |
| 273.30 | 302.70 | `544338` (LIC-FS-0235) | -42 | market, kept very low |
| 302.50 | 322.30 | `473699` (LIC-FS-0213) | -42 | the city map at night |
| 322.10 | 343.20 | `135097` (LIC-FS-0073) | -46 | no place |
| 342.90 | 387.00 | `211192` (LIC-FS-0019) | -44 | the shop, a small clock |
| 342.90 | 387.00 | `135097` (LIC-FS-0073) | -46 | the shop, its room |
| 386.90 | 408.90 | `869293` (LIC-FS-0284) | -44 | two living rooms |
| 408.70 | 412.20 | `197805` (LIC-FS-0183) | -40 | the goldfish |
| 412.10 | 435.90 | `135097` (LIC-FS-0073) | -46 | night, the notebook |
| 435.80 | 454.00 | `402658` (LIC-FS-0084) | -44 | kitchen |
| 449.50 | 453.00 | `577503` (LIC-FS-0245) | -42 | a car waits outside, through the glass |
| 453.70 | 470.07 | `330427` (LIC-FS-0105) | -42 | night street |
| 478.03 | 520.80 | `330427` (LIC-FS-0105) | -42 | the world starts again |
| 520.50 | 546.75 | `473699` (LIC-FS-0213) | -43 | street at nightfall |
| 546.70 | 559.50 | `203304` (LIC-FS-0184) | -44 | office in daylight |
| 546.70 | 559.50 | `211192` (LIC-FS-0019) | -45 | its clock |
| 559.40 | 565.90 | `330427` (LIC-FS-0105) | -41 | street |
| 565.30 | 580.50 | `473699` (LIC-FS-0213) | -45 | night falls, quieter |
| 580.50 | 582.60 | `435221` (LIC-FS-0138) | -38 | first second of the film: its rain |
| 582.50 | 601.87 | `330427` (LIC-FS-0105) | -43 | night street |

## Silences kept
- 84.60: glint on the glasses: silence, as in the hook
- 229.60: nobody: silence
- 238.90: nothing moves
- 275.60: rest: a die
- 400.00: WRITTEN SILENCE
- 473.96: nothing but his voice
- 598.60: WHAT DO YOU SEE?: rest

Over 6 s without an effect, and why:
- 90.62 to 97.0: Kalanick stands still; the cable car and the street are heard
- 228.32 to 235.42: his departure, the empty room, the light comes in: rest asked by the script
- 405.32 to 411.5: one sentence over two phones; then the bubbles of the goldfish

## Only close to the real thing
- Dice on glass: a tap on a window pane. Mouse: a guinea pig. Scan of the face: an office scanner. Digits rolling: a small ratchet, soft. Heads, cars, arrows: taps on cardboard and plastic. Price: a drop of water made with the mouth.
- "Message Pop" (879790) and "Digital Notification Blips" (879788) say on their own pages that they come from a browser synthesizer. They are not used after the hook (D-98). The approved hook still has 879790 four times (5.15, 12.28, 19.42, 25.58): left as approved, to be decided by central.
- Long repetitions are thinned out: 29 apples = 4 sounds, 29 phones = 10, 8 notes = 4, 9 stamps = 5.
- Effects are Freesound's high-quality MP3 previews, as in the earlier videos.

## Effects, in order
Peak in the mix before the gain, dBFS. "Under" = lowered for that word.
| Time | What | File | Licence | Peak | Under |
|---|---|---|---|---|---|
| 39.50 | his hand leaves the hat | `399586` | LIC-FS-0161 | -27.0 |  |
| 40.95 | THE apple rises on the pile | `552448` | LIC-FS-0238 | -16.1 | tags |
| 41.30 | the mouse's head comes out of the apples | `669049` | LIC-FS-0258 | -20.7 |  |
| 42.40 | Nina's finger stops at the apple | `552448` | LIC-FS-0238 | -16.0 |  |
| 46.05 | down to the crate, the mouse plays dead | `683411` | LIC-FS-0265 | -16.0 |  |
| 48.22 | $2 pops | `174718` | LIC-FS-0005 | -21.9 | two |
| 49.95 | the apples go, one after the other (29 steps, heard as four) | `552448` | LIC-FS-0238 | -16.0 |  |
| 50.18 | the apples go, one after the other (29 steps, heard as four) | `552448` | LIC-FS-0238 | -18.9 |  |
| 50.42 | the apples go, one after the other (29 steps, heard as four) | `552448` | LIC-FS-0238 | -16.0 |  |
| 50.66 | the apples go, one after the other (29 steps, heard as four) | `552448` | LIC-FS-0238 | -16.1 |  |
| 50.78 | Leo runs in | `682771` | LIC-FS-0262 | -12.0 |  |
| 53.90 | $3 pops | `174718` | LIC-FS-0005 | -12.6 | three |
| 54.95 | $2 pops, seen by the merchant | `174718` | LIC-FS-0005 | -16.0 |  |
| 55.30 | the mouse winks | `800274` | LIC-FS-0279 | -16.5 |  |
| 55.74 | Leo takes the apple | `552448` | LIC-FS-0238 | -13.6 | he |
| 58.44 | a finger asks: $3 | `174718` | LIC-FS-0005 | -18.0 |  |
| 59.02 | the price falls and goes out | `676454` | LIC-FS-0260 | -18.0 |  |
| 61.20 | the crates slide away, the posts close in | `683413` | LIC-FS-0267 | -22.8 |  |
| 61.42 | the awning narrows | `870601` | LIC-FS-0285 | -23.5 |  |
| 61.95 | the phone has closed round the merchant | `683412` | LIC-FS-0266 | -25.7 |  |
| 63.50 | Nina taps the glass | `368682` | LIC-FS-0198 | -16.2 |  |
| 65.18 | the road lands in the box | `552449` | LIC-FS-0239 | -12.0 |  |
| 66.29 | the clock lands | `552446` | LIC-FS-0237 | -12.0 |  |
| 67.12 | the cloud lands, soft | `339362` | LIC-FS-0193 | -21.9 |  |
| 67.94 | the car lands | `339364` | LIC-FS-0194 | -14.4 |  |
| 69.62 | the little people land | `552444` | LIC-FS-0236 | -15.3 |  |
| 70.25 | he digs in the box | `683411` | LIC-FS-0265 | -20.3 |  |
| 70.75 | he pulls out $20 | `676453` | LIC-FS-0259 | -14.6 |  |
| 71.95 | it starts to rain on the phone | `163731` | LIC-FS-0172 | -25.4 |  |
| 72.80 | the price flips from $20 to $25 | `84322` | LIC-FS-0178 | -12.5 |  |
| 77.45 | Leo pops in beside her | `641387` | LIC-FS-0149 | -16.0 |  |
| 78.82 | the brim comes down over the picture | `399586` | LIC-FS-0161 | -14.0 |  |
| 83.05 | Leo's hand drops | `399586` | LIC-FS-0161 | -22.7 |  |
| 85.55 | she dives into the straw | `669049` | LIC-FS-0258 | -25.9 |  |
| 86.60 | three tugs | `669049` | LIC-FS-0258 | -24.6 |  |
| 86.95 | three tugs | `669049` | LIC-FS-0258 | -21.9 |  |
| 87.30 | three tugs | `669049` | LIC-FS-0258 | -23.8 |  |
| 87.45 | the napkin comes out | `572017` | LIC-FS-0243 | -18.0 |  |
| 87.90 | it unfolds | `444431` | LIC-FS-0130 | -27.0 |  |
| 88.70 | it flies to the lens and covers it | `676456` | LIC-FS-0261 | -18.0 |  |
| 89.63 | red pin | `702326` | LIC-FS-0269 | -18.0 |  |
| 90.62 | the page turns | `484953` | LIC-FS-0221 | -18.0 |  |
| 97.00 | his finger taps the phone | `725663` | LIC-FS-0163 | -12.0 |  |
| 97.55 | the black car comes up, passes us and stops | `249916` | LIC-FS-0187 | -24.0 |  |
| 99.55 | the rear door opens | `123019` | LIC-FS-0179 | -25.4 | you |
| 100.95 | the door closes | `629315` | LIC-FS-0253 | -15.6 |  |
| 101.25 | the two cars drive side by side on the wet road | `462862` | LIC-FS-0142 | -26.9 |  |
| 101.66 | coins land on the roofs (heard on the black car) | `485719` | LIC-FS-0224 | -16.0 |  |
| 101.94 | coins between them | `400116` | LIC-FS-0131 | -16.0 |  |
| 102.22 | coins land on the roofs (heard on the black car) | `485722` | LIC-FS-0225 | -17.4 |  |
| 102.50 | coins between them | `485719` | LIC-FS-0224 | -16.0 |  |
| 102.78 | coins land on the roofs (heard on the black car) | `485723` | LIC-FS-0226 | -17.7 |  |
| 105.15 | he takes out the napkin | `572017` | LIC-FS-0243 | -26.4 |  |
| 107.55 | the $8 post stands up | `552449` | LIC-FS-0239 | -12.0 |  |
| 109.05 | the first $4.90 post | `552446` | LIC-FS-0237 | -17.8 |  |
| 112.10 | second and third posts | `339364` | LIC-FS-0194 | -20.6 |  |
| 112.35 | second and third posts | `552444` | LIC-FS-0236 | -19.1 |  |
| 112.60 | the three posts light up | `395125` | LIC-FS-0201 | -16.0 |  |
| 113.00 | the three posts light up | `253659` | LIC-FS-0127 | -21.4 |  |
| 113.70 | the three posts light up | `395125` | LIC-FS-0201 | -16.0 |  |
| 114.55 | example, three miles | `551691` | LIC-FS-0166 | -16.0 |  |
| 114.90 | 3 x 4.90 | `365893` | LIC-FS-0196 | -20.7 |  |
| 116.05 | = 14.70 | `551691` | LIC-FS-0166 | -16.0 |  |
| 117.65 | + 8 | `365893` | LIC-FS-0196 | -20.8 |  |
| 118.50 | the line | `439265` | LIC-FS-0010 | -17.9 |  |
| 119.05 | 22.70 | `551691` | LIC-FS-0166 | -16.0 |  |
| 120.45 | the red circle | `751055` | LIC-FS-0276 | -15.6 |  |
| 124.90 | grandmother's finger on the napkin | `444431` | LIC-FS-0130 | -23.2 |  |
| 126.14 | first drops on the car windows | `596517` | LIC-FS-0251 | -27.0 |  |
| 126.38 | first drops on the car windows | `596517` | LIC-FS-0251 | -27.0 |  |
| 126.60 | first drops on the car windows | `596517` | LIC-FS-0251 | -27.0 |  |
| 126.78 | first drops on the car windows | `596517` | LIC-FS-0251 | -27.0 |  |
| 127.90 | he counts the umbrellas with his finger | `702326` | LIC-FS-0269 | -16.0 |  |
| 131.88 | the slate: $12 to $20 | `822704` | LIC-FS-0280 | -17.7 | raises |
| 132.15 | one walks away after each price | `682773` | LIC-FS-0263 | -16.0 |  |
| 132.50 | the slate: $12 to $20 | `447925` | LIC-FS-0208 | -13.8 | price |
| 133.10 | the slate: $12 to $20 | `822705` | LIC-FS-0281 | -15.1 | it |
| 133.25 | one walks away after each price | `682773` | LIC-FS-0263 | -16.0 |  |
| 133.75 | the slate: $12 to $20 | `822704` | LIC-FS-0280 | -14.5 |  |
| 134.35 | the slate: $12 to $20 | `822705` | LIC-FS-0281 | -13.8 | people |
| 134.50 | one walks away after each price | `682773` | LIC-FS-0263 | -16.8 | away |
| 136.06 | Nina opens the fifth umbrella | `235494` | LIC-FS-0185 | -14.0 |  |
| 136.87 | the water falls on Leo's head | `506526` | LIC-FS-0146 | -14.2 |  |
| 138.45 | the red roof drives off, rain | `708840` | LIC-FS-0145 | -16.0 |  |
| 139.97 | "Halloween night, 2011" | `256749` | LIC-FS-0156 | -16.0 |  |
| 140.85 | the blue, yellow, green and purple cars pass close to us (read on the pictures) | `462862` | LIC-FS-0142 | -16.0 |  |
| 141.40 | the blue, yellow, green and purple cars pass close to us (read on the pictures) | `708840` | LIC-FS-0145 | -17.9 |  |
| 142.05 | the blue, yellow, green and purple cars pass close to us (read on the pictures) | `462862` | LIC-FS-0142 | -17.0 |  |
| 142.55 | the blue, yellow, green and purple cars pass close to us (read on the pictures) | `708840` | LIC-FS-0145 | -20.4 | and |
| 146.47 | the phone changes to 2x and YES | `174718` | LIC-FS-0005 | -12.0 |  |
| 148.60 | "surge" | `256750` | LIC-FS-0157 | -16.0 |  |
| 150.52 | the phones of the crowd swell | `702327` | LIC-FS-0270 | -16.0 |  |
| 150.75 | the phones of the crowd swell | `702328` | LIC-FS-0271 | -16.0 |  |
| 150.98 | the phones of the crowd swell | `702326` | LIC-FS-0269 | -16.0 |  |
| 151.86 | whip to the empty stand | `60013` | LIC-FS-0001 | -18.0 |  |
| 152.45 | the merchant shrugs | `641387` | LIC-FS-0149 | -24.7 |  |
| 154.00 | the driver's phone shows 2x | `174718` | LIC-FS-0005 | -16.0 |  |
| 154.30 | he walks to his door | `682773` | LIC-FS-0263 | -16.0 |  |
| 155.05 | drivers get in, one after the other | `689226` | LIC-FS-0268 | -12.0 |  |
| 155.55 | the drivers behind | `629315` | LIC-FS-0253 | -18.8 |  |
| 155.95 | drivers get in, one after the other | `574248` | LIC-FS-0244 | -12.6 |  |
| 156.15 | the cars start to move | `371832` | LIC-FS-0199 | -17.9 |  |
| 156.45 | the drivers behind | `689226` | LIC-FS-0268 | -16.2 |  |
| 156.85 | drivers get in, one after the other | `778418` | LIC-FS-0278 | -16.2 | come |
| 157.35 | the cars start to move | `371832` | LIC-FS-0199 | -16.0 |  |
| 159.90 | the map becomes 2x and YES | `174718` | LIC-FS-0005 | -21.3 |  |
| 164.06 | the finger presses YES | `534103` | LIC-CTA-0001 | -14.0 |  |
| 164.25 | the white car arrives | `447974` | LIC-FS-0209 | -18.0 |  |
| 169.35 | the wind rises | `726316` | LIC-FS-0275 | -18.6 |  |
| 169.80 | the candle goes out | `406646` | LIC-FS-0204 | -27.0 |  |
| 171.90 | one car comes through the dark | `462862` | LIC-FS-0142 | -27.0 |  |
| 174.90 | the electrician's torch | `440498` | LIC-FS-0055 | -21.7 |  |
| 177.50 | FLIP 1 | `131599` | LIC-FS-0028 | -15.3 | doubles |
| 177.78 | "1" | `822704` | LIC-FS-0280 | -18.6 |  |
| 178.50 | coins laid one by one, two piles | `485722` | LIC-FS-0225 | -16.3 |  |
| 179.10 | coins laid one by one, two piles | `485723` | LIC-FS-0226 | -16.0 |  |
| 179.72 | coins laid one by one, two piles | `400116` | LIC-FS-0131 | -16.0 |  |
| 180.35 | coins laid one by one, two piles | `485719` | LIC-FS-0224 | -16.0 |  |
| 180.95 | coins laid one by one, two piles | `485722` | LIC-FS-0225 | -16.6 |  |
| 181.25 | FLIP 2 | `131599` | LIC-FS-0028 | -21.4 | the |
| 181.95 | Uber's coins go up the pipe to the drivers | `336571` | LIC-FS-0192 | -17.0 |  |
| 182.30 | "2" | `447925` | LIC-FS-0208 | -23.8 |  |
| 183.10 | Uber's coins go up the pipe to the drivers | `336567` | LIC-FS-0190 | -18.3 |  |
| 184.25 | Uber's coins go up the pipe to the drivers | `336568` | LIC-FS-0191 | -16.9 |  |
| 185.20 | Uber's coins go up the pipe to the drivers | `336571` | LIC-FS-0192 | -16.0 |  |
| 185.60 | FLIP 3 | `131599` | LIC-FS-0028 | -15.6 | prices |
| 187.40 | the tap of Uber's fee is closed | `876087` | LIC-FS-0286 | -16.4 |  |
| 187.95 | "3" | `822705` | LIC-FS-0281 | -24.0 |  |
| 189.10 | one coin more for the drivers | `485723` | LIC-FS-0226 | -16.0 |  |
| 194.10 | a hand closes on the switch | `501014` | LIC-FS-0229 | -27.0 |  |
| 196.00 | the picture becomes a drawing in the notebook | `676454` | LIC-FS-0260 | -27.0 |  |
| 196.32 | "when it moves, you can see it" | `365893` | LIC-FS-0196 | -27.0 |  |
| 198.35 | the page turns | `484951` | LIC-FS-0220 | -18.0 |  |
| 201.95 | the 2x sign comes loose | `590155` | LIC-FS-0248 | -16.0 |  |
| 202.55 | a man carries the 2x away | `485421` | LIC-FS-0223 | -16.0 |  |
| 203.10 | the bolt hits the floor | `706840` | LIC-FS-0272 | -15.9 |  |
| 203.25 | and slides to the cleaner's feet | `472098` | LIC-FS-0171 | -16.0 |  |
| 204.40 | the pop-up is carried out by the door | `485421` | LIC-FS-0223 | -17.7 |  |
| 210.00 | a car comes from the end of the street | `708840` | LIC-FS-0145 | -16.9 |  |
| 213.70 | the wet napkin goes down | `572017` | LIC-FS-0243 | -16.0 |  |
| 215.52 | five blows behind the wall | `342535` | LIC-FS-0060 | -18.0 |  |
| 215.95 | five blows behind the wall | `457741` | LIC-FS-0211 | -18.0 |  |
| 216.10 | plaster falls | `569734` | LIC-FS-0241 | -27.0 |  |
| 216.40 | five blows behind the wall | `342535` | LIC-FS-0060 | -18.0 |  |
| 216.95 | five blows behind the wall | `457741` | LIC-FS-0211 | -18.0 |  |
| 217.10 | plaster falls | `569739` | LIC-FS-0242 | -27.0 |  |
| 217.50 | five blows behind the wall | `342535` | LIC-FS-0060 | -18.0 |  |
| 218.60 | ten people carry the platform | `590154` | LIC-FS-0247 | -27.0 |  |
| 220.35 | first push | `590155` | LIC-FS-0248 | -27.0 |  |
| 220.90 | second push, the beam goes up | `590154` | LIC-FS-0247 | -27.0 |  |
| 222.50 | the price turns: $20 becomes $25 | `638697` | LIC-FS-0256 | -13.2 | anymore |
| 222.95 | the cleaner puts the bolt away | `706841` | LIC-FS-0273 | -27.0 |  |
| 224.66 | the keys touch the wood | `146335` | LIC-FS-0180 | -18.0 |  |
| 225.72 | "2017: stops running Uber" | `256749` | LIC-FS-0156 | -27.0 |  |
| 227.15 | he walks out | `485421` | LIC-FS-0223 | -27.0 |  |
| 228.32 | "2019: leaves the board" | `256750` | LIC-FS-0157 | -27.0 |  |
| 235.42 | the napkin is pinned | `702328` | LIC-FS-0271 | -13.6 |  |
| 236.10 | "the rule" | `551691` | LIC-FS-0166 | -16.0 |  |
| 237.00 | "2016" | `551691` | LIC-FS-0166 | -16.0 |  |
| 237.77 | the phone screen is pinned | `702327` | LIC-FS-0270 | -13.6 |  |
| 238.35 | "the result" | `365893` | LIC-FS-0196 | -19.8 |  |
| 239.85 | Subscribe pops up | `174718` | LIC-FS-0005 | -18.0 |  |
| 240.68 | finger on the button | `534103` | LIC-CTA-0001 | -18.0 |  |
| 243.05 | the button goes | `702327` | LIC-FS-0270 | -27.0 |  |
| 244.10 | the corner of the page lifts | `46625` | LIC-FS-0175 | -27.0 |  |
| 245.35 | "next: in Uber's own words" | `551691` | LIC-FS-0166 | -27.0 |  |
| 247.35 | the page turns | `484950` | LIC-FS-0219 | -18.0 |  |
| 250.35 | six neighbours, each lit by a phone | `702328` | LIC-FS-0271 | -16.0 |  |
| 250.78 | six neighbours, each lit by a phone | `702326` | LIC-FS-0269 | -16.0 |  |
| 251.19 | six neighbours, each lit by a phone | `702327` | LIC-FS-0270 | -16.0 |  |
| 252.95 | the wall of phones lights up (one in three is heard) | `253659` | LIC-FS-0127 | -17.3 |  |
| 253.25 | the wall of phones lights up (one in three is heard) | `395125` | LIC-FS-0201 | -16.0 |  |
| 253.55 | the wall of phones lights up (one in three is heard) | `253659` | LIC-FS-0127 | -22.5 |  |
| 253.85 | the wall of phones lights up (one in three is heard) | `395125` | LIC-FS-0201 | -16.0 |  |
| 254.15 | the wall of phones lights up (one in three is heard) | `253659` | LIC-FS-0127 | -19.3 |  |
| 254.45 | the wall of phones lights up (one in three is heard) | `395125` | LIC-FS-0201 | -16.0 |  |
| 254.55 | label of the test | `256749` | LIC-FS-0156 | -20.9 |  |
| 254.75 | the wall of phones lights up (one in three is heard) | `253659` | LIC-FS-0127 | -19.1 |  |
| 255.05 | the wall of phones lights up (one in three is heard) | `395125` | LIC-FS-0201 | -16.0 |  |
| 255.35 | the wall of phones lights up (one in three is heard) | `253659` | LIC-FS-0127 | -21.2 |  |
| 255.65 | the wall of phones lights up (one in three is heard) | `395125` | LIC-FS-0201 | -16.0 |  |
| 257.88 | the low column rises | `683411` | LIC-FS-0265 | -21.8 |  |
| 258.58 | the high column rises | `683413` | LIC-FS-0267 | -17.2 |  |
| 260.05 | the arrow measures the gap | `751055` | LIC-FS-0276 | -12.0 |  |
| 260.86 | 42.4 % | `256750` | LIC-FS-0157 | -14.0 |  |
| 264.20 | 17 phones turn green | `253659` | LIC-FS-0127 | -18.0 |  |
| 264.50 | 17 phones turn green | `395125` | LIC-FS-0201 | -16.0 |  |
| 264.80 | 17 phones turn green | `253659` | LIC-FS-0127 | -16.8 |  |
| 267.10 | the magnifying glass on the map | `683413` | LIC-FS-0267 | -16.0 |  |
| 267.78 | ten cars vanish | `702328` | LIC-FS-0271 | -16.0 |  |
| 268.05 | ten cars vanish | `702326` | LIC-FS-0269 | -16.0 |  |
| 268.35 | ten cars vanish | `702327` | LIC-FS-0270 | -18.7 |  |
| 268.62 | ten cars vanish | `702328` | LIC-FS-0271 | -16.0 |  |
| 268.95 | ten cars vanish | `702326` | LIC-FS-0269 | -16.0 |  |
| 270.78 | he opens his hands | `399586` | LIC-FS-0161 | -20.3 |  |
| 273.85 | he takes the die out | `641387` | LIC-FS-0149 | -24.2 |  |
| 275.12 | the die hits the counter | `558204` | LIC-FS-0162 | -14.0 |  |
| 278.40 | the merchant's hand on the counter | `552449` | LIC-FS-0239 | -16.0 |  |
| 280.00 | the slate "$11?" | `822704` | LIC-FS-0280 | -17.2 | pay |
| 283.12 | the die hits the counter | `506914` | LIC-FS-0232 | -18.0 |  |
| 283.42 | each time nearer | `558204` | LIC-FS-0162 | -24.6 |  |
| 283.70 | each time nearer | `506914` | LIC-FS-0232 | -27.0 |  |
| 284.50 | a hundred customers appear | `758223` | LIC-FS-0277 | -13.4 | hundred |
| 286.60 | a large die falls on the square | `388676` | LIC-FS-0200 | -18.0 |  |
| 286.80 | the crowd splits into 50 and 50 | `758223` | LIC-FS-0277 | -12.0 |  |
| 287.12 | its bounces | `339364` | LIC-FS-0194 | -16.0 |  |
| 287.27 | slate $10 | `822705` | LIC-FS-0281 | -16.7 | ten |
| 287.62 | its bounces | `388676` | LIC-FS-0200 | -17.6 | ten |
| 288.00 | its bounces | `388676` | LIC-FS-0200 | -17.6 |  |
| 288.42 | slate $11 | `822704` | LIC-FS-0280 | -16.1 | eleven |
| 289.28 | the small die rolls on the counter | `596041` | LIC-FS-0173 | -16.0 |  |
| 289.78 | a pencil mark for each one who buys | `365890` | LIC-FS-0195 | -12.0 |  |
| 290.25 | a pencil mark for each one who buys | `365890` | LIC-FS-0195 | -16.2 | and |
| 290.75 | a pencil mark for each one who buys | `365890` | LIC-FS-0195 | -12.0 |  |
| 291.20 | a pencil mark for each one who buys | `365890` | LIC-FS-0195 | -12.0 |  |
| 291.65 | a pencil mark for each one who buys | `365890` | LIC-FS-0195 | -12.0 |  |
| 292.05 | a pencil mark for each one who buys | `365890` | LIC-FS-0195 | -12.0 |  |
| 292.50 | $10 | `365893` | LIC-FS-0196 | -12.0 |  |
| 293.50 | 50 | `439265` | LIC-FS-0010 | -12.0 |  |
| 294.00 | x 10 | `551691` | LIC-FS-0166 | -12.0 |  |
| 294.90 | = 500 | `365893` | LIC-FS-0196 | -25.0 | five |
| 295.50 | $11 | `551691` | LIC-FS-0166 | -12.0 |  |
| 296.75 | four people leave the row | `682773` | LIC-FS-0263 | -12.0 |  |
| 297.01 | four people leave the row | `682773` | LIC-FS-0263 | -12.0 |  |
| 297.27 | four people leave the row | `682773` | LIC-FS-0263 | -15.1 | away |
| 297.53 | four people leave the row | `682773` | LIC-FS-0263 | -14.0 | away |
| 298.00 | x 11 | `551691` | LIC-FS-0166 | -13.1 | and |
| 298.40 | = 506 | `365893` | LIC-FS-0196 | -13.8 | and |
| 299.32 | the red circle on 506 | `751055` | LIC-FS-0276 | -12.0 |  |
| 302.00 | one finger pushes the die | `596040` | LIC-FS-0250 | -19.3 |  |
| 302.35 | it goes over the edge | `676453` | LIC-FS-0259 | -27.0 |  |
| 303.20 | it hits the map | `725663` | LIC-FS-0163 | -10.0 |  |
| 303.50 | among the little cars | `506914` | LIC-FS-0232 | -17.5 |  |
| 303.75 | among the little cars | `558204` | LIC-FS-0162 | -16.3 |  |
| 303.95 | among the little cars | `506914` | LIC-FS-0232 | -20.8 |  |
| 305.02 | "Confirmed by Uber, November 2026" | `256749` | LIC-FS-0156 | -17.7 |  |
| 307.56 | the die jumps | `84322` | LIC-FS-0178 | -26.5 |  |
| 308.15 | it lands on a car, which lights up | `497545` | LIC-FS-0164 | -18.0 |  |
| 308.70 | it lands on a car, which lights up | `497545` | LIC-FS-0164 | -18.0 |  |
| 309.40 | it lands on a car, which lights up | `497545` | LIC-FS-0164 | -18.0 |  |
| 310.00 | it lands on a car, which lights up | `497545` | LIC-FS-0164 | -19.9 | random |
| 311.35 | a lit car drives through the streets | `462862` | LIC-FS-0142 | -19.7 |  |
| 312.00 | people along the route raise a hand | `702327` | LIC-FS-0270 | -16.0 |  |
| 312.48 | people along the route raise a hand | `702328` | LIC-FS-0271 | -16.0 |  |
| 312.96 | people along the route raise a hand | `702326` | LIC-FS-0269 | -16.0 |  |
| 315.32 | "Uber's own website" | `256750` | LIC-FS-0157 | -18.7 |  |
| 315.60 | ten riders walk in | `758223` | LIC-FS-0277 | -20.0 |  |
| 317.40 | small arrows over them | `702327` | LIC-FS-0270 | -16.0 |  |
| 317.80 | small arrows over them | `702328` | LIC-FS-0271 | -16.1 |  |
| 319.20 | ten cars drive in | `462862` | LIC-FS-0142 | -26.2 |  |
| 321.15 | six red circles | `751055` | LIC-FS-0276 | -18.0 |  |
| 321.45 | six red circles | `751055` | LIC-FS-0276 | -16.2 |  |
| 321.75 | six red circles | `751055` | LIC-FS-0276 | -18.0 |  |
| 322.78 | the blindfold is tied on the die | `682870` | LIC-FS-0264 | -27.0 |  |
| 323.00 | somebody walks past the die | `682773` | LIC-FS-0263 | -27.0 |  |
| 324.90 | somebody walks past the die | `682773` | LIC-FS-0263 | -27.0 |  |
| 327.02 | Leo nose to nose with the die | `506914` | LIC-FS-0232 | -27.0 |  |
| 330.05 | the die jumps in his hand | `596041` | LIC-FS-0173 | -16.0 |  |
| 331.62 | a white card "price" | `84322` | LIC-FS-0178 | -16.0 |  |
| 332.28 | a thin slice comes off | `397609` | LIC-FS-0203 | -14.9 | ten |
| 336.05 | two hands like a scale | `399586` | LIC-FS-0161 | -16.0 |  |
| 338.32 | $23 appears | `174718` | LIC-FS-0005 | -18.0 |  |
| 340.02 | his phone: $98.95 crossed out | `638697` | LIC-FS-0256 | -27.0 |  |
| 343.15 | the page turns | `484948` | LIC-FS-0218 | -18.0 |  |
| 344.98 | Leo hugs his lamp | `641387` | LIC-FS-0149 | -27.0 |  |
| 349.55 | the merchant walks along the lamps | `485421` | LIC-FS-0223 | -16.0 |  |
| 350.15 | four tags turn to $40 | `84322` | LIC-FS-0178 | -12.0 |  |
| 350.50 | four tags turn to $40 | `638697` | LIC-FS-0256 | -12.0 |  |
| 350.85 | four tags turn to $40 | `84322` | LIC-FS-0178 | -12.1 |  |
| 351.17 | four tags turn to $40 | `84322` | LIC-FS-0178 | -17.1 | dollars |
| 353.28 | he squeezes the lamp | `399586` | LIC-FS-0161 | -16.7 | it |
| 355.15 | the door opens a little | `50697` | LIC-FS-0176 | -16.0 |  |
| 355.24 | the little bell | `494565` | LIC-FS-0227 | -19.9 |  |
| 357.10 | the big coupon wiggles | `676456` | LIC-FS-0261 | -17.8 | coupon |
| 358.10 | he runs to the door | `638510` | LIC-FS-0255 | -13.5 | leaving |
| 359.92 | he brakes, the bell rings | `494565` | LIC-FS-0227 | -18.0 |  |
| 360.88 | "A QUARTER OFF" goes up | `676454` | LIC-FS-0260 | -18.0 |  |
| 361.47 | $40 is crossed out | `751055` | LIC-FS-0276 | -18.0 |  |
| 361.82 | $30 | `174718` | LIC-FS-0005 | -27.0 |  |
| 362.10 | the door closes a little | `123019` | LIC-FS-0179 | -16.0 |  |
| 365.25 | the small coupon stays stuck on the lampshade | `552446` | LIC-FS-0237 | -12.0 |  |
| 365.36 | $40 is crossed out | `751055` | LIC-FS-0276 | -12.0 |  |
| 365.74 | $36 | `174718` | LIC-FS-0005 | -17.5 |  |
| 366.55 | Leo walks out, the lamp in his arms | `485421` | LIC-FS-0223 | -12.0 |  |
| 367.50 | the door, its bell | `494565` | LIC-FS-0227 | -16.0 |  |
| 367.97 | the two labels | `256749` | LIC-FS-0156 | -16.0 |  |
| 373.20 | the cat's paw on the file | `339362` | LIC-FS-0193 | -20.7 |  |
| 373.45 | the first file opens | `511639` | LIC-FS-0233 | -22.0 |  |
| 375.40 | a DISCOUNT coupon lands on the last rider | `651514` | LIC-FS-0257 | -18.0 |  |
| 376.15 | that rider steps to the door | `702326` | LIC-FS-0269 | -18.7 |  |
| 378.50 | the light passes to Uber's paper | `395125` | LIC-FS-0201 | -16.0 |  |
| 378.90 | Uber's paper opens, with the same care | `511639` | LIC-FS-0233 | -27.0 |  |
| 380.25 | arrow down, "always lowers" | `751055` | LIC-FS-0276 | -12.0 |  |
| 381.97 | arrow up crossed out | `751055` | LIC-FS-0276 | -12.0 |  |
| 383.20 | the personal file appears | `676454` | LIC-FS-0260 | -22.4 | and |
| 384.12 | it is crossed out | `751055` | LIC-FS-0276 | -12.0 |  |
| 387.45 | Nina lifts her phone | `641387` | LIC-FS-0149 | -16.0 |  |
| 388.00 | $65.95 | `174718` | LIC-FS-0005 | -16.0 |  |
| 392.95 | the other rider: $65.95 | `174718` | LIC-FS-0005 | -12.0 |  |
| 394.57 | $82.08 above | `174718` | LIC-FS-0005 | -22.6 |  |
| 395.17 | it is crossed out | `751055` | LIC-FS-0276 | -16.9 |  |
| 395.60 | the rider bounces on the sofa | `154785` | LIC-FS-0181 | -15.7 | it |
| 396.64 | two price cards, the same | `638697` | LIC-FS-0256 | -19.1 | same |
| 397.92 | the rider dances on the rug | `638510` | LIC-FS-0255 | -27.0 |  |
| 399.03 | the tiny party horn, on the left only | `170583` | LIC-FS-0182 | -18.5 |  |
| 402.47 | the banner drops | `452379` | LIC-FS-0210 | -20.0 | banner |
| 405.32 | label | `256750` | LIC-FS-0157 | -16.6 |  |
| 411.50 | the goldfish winks | `163731` | LIC-FS-0172 | -27.0 |  |
| 415.26 | the mischievous spirit pops up | `623709` | LIC-FS-0252 | -14.2 | of |
| 418.25 | the first half of the page slides in | `651514` | LIC-FS-0257 | -18.7 | it |
| 418.90 | an empty battery | `702327` | LIC-FS-0270 | -16.0 |  |
| 421.60 | the fair spirit pops up | `427389` | LIC-FS-0170 | -12.0 |  |
| 422.60 | the second half slides in | `46625` | LIC-FS-0175 | -16.0 |  |
| 423.85 | the two halves join | `702327` | LIC-FS-0270 | -16.0 |  |
| 425.60 | the detective lifts his pen | `501015` | LIC-FS-0230 | -27.0 |  |
| 427.30 | BASE PRICE | `551691` | LIC-FS-0166 | -27.0 |  |
| 428.02 | never personal, says Uber | `365893` | LIC-FS-0196 | -27.0 |  |
| 429.90 | no proof against it | `439265` | LIC-FS-0010 | -27.0 |  |
| 431.32 | the line between the two | `551691` | LIC-FS-0166 | -27.0 |  |
| 432.00 | DISCOUNTS | `365893` | LIC-FS-0196 | -27.0 |  |
| 432.85 | may be personal, says Uber | `551691` | LIC-FS-0166 | -27.0 |  |
| 434.97 | line under it | `751055` | LIC-FS-0276 | -18.0 |  |
| 435.72 | the frame of the phone closes | `702327` | LIC-FS-0270 | -27.0 |  |
| 437.80 | his finger taps the glass | `596517` | LIC-FS-0251 | -18.2 | new |
| 438.55 | a line of light scans his face | `499182` | LIC-FS-0228 | -17.6 | notice |
| 440.12 | two tags stick | `651514` | LIC-FS-0257 | -17.0 | age |
| 440.87 | two tags stick | `638697` | LIC-FS-0256 | -23.4 | your |
| 441.50 | a tool knocks under the sink | `835169` | LIC-FS-0283 | -16.0 |  |
| 443.66 | he presses Privacy | `368682` | LIC-FS-0198 | -12.0 |  |
| 444.66 | the switch goes off | `278204` | LIC-FS-0188 | -14.0 |  |
| 446.55 | he taps the phone twice | `725663` | LIC-FS-0163 | -26.6 |  |
| 446.85 | he taps the phone twice | `596517` | LIC-FS-0251 | -27.0 |  |
| 451.15 | Sam's arm on the sill | `501014` | LIC-FS-0229 | -25.8 |  |
| 451.50 | the watch ticks | `828866` | LIC-FS-0282 | -27.0 |  |
| 453.07 | pinned in the notebook | `702326` | LIC-FS-0269 | -27.0 |  |
| 453.57 | the page turns | `484947` | LIC-FS-0217 | -18.0 |  |
| 456.10 | he becomes a pencil drawing | `365890` | LIC-FS-0195 | -27.0 |  |
| 456.60 | tag "invented" | `362624` | LIC-FS-0014 | -27.0 |  |
| 457.80 | his fingers drum on the wheel | `63539` | LIC-FS-0177 | -26.7 |  |
| 458.60 | the little heater hums, then stops | `476832` | LIC-FS-0214 | -26.0 |  |
| 460.05 | he presses its button | `395125` | LIC-FS-0201 | -18.0 |  |
| 460.95 | two envelopes come up | `444426` | LIC-FS-0206 | -18.0 |  |
| 463.10 | RIDER PAYS is put down | `444431` | LIC-FS-0130 | -16.6 |  |
| 465.44 | tap; "$20, example" | `702327` | LIC-FS-0270 | -16.3 |  |
| 466.20 | he slides it aside | `444431` | LIC-FS-0130 | -21.6 |  |
| 467.45 | DRIVER EARNS is put down | `572017` | LIC-FS-0243 | -12.0 |  |
| 469.44 | tap; "$12, example" | `552446` | LIC-FS-0237 | -16.0 |  |
| 470.25 | TIME STOPS: only the newspaper goes down | `332108` | LIC-FS-0189 | -18.0 |  |
| 471.55 | he leans in between the seats | `501015` | LIC-FS-0230 | -27.0 |  |
| 473.48 | eight notes appear (one in two is heard) | `538771` | LIC-FS-0234 | -27.0 |  |
| 473.60 | eight notes appear (one in two is heard) | `538771` | LIC-FS-0234 | -27.0 |  |
| 473.72 | eight notes appear (one in two is heard) | `538771` | LIC-FS-0234 | -27.0 |  |
| 473.84 | eight notes appear (one in two is heard) | `538771` | LIC-FS-0234 | -27.0 |  |
| 477.30 | he sits back | `501014` | LIC-FS-0229 | -27.0 |  |
| 478.35 | Sam takes DRIVER EARNS down | `444426` | LIC-FS-0206 | -21.0 |  |
| 479.48 | the insurance tray | `552449` | LIC-FS-0239 | -12.3 |  |
| 479.64 | Uber's tray, the same | `552446` | LIC-FS-0237 | -12.0 |  |
| 480.05 | five notes in the insurance tray | `419942` | LIC-FS-0205 | -13.1 |  |
| 480.90 | three notes in Uber's tray | `538771` | LIC-FS-0234 | -20.2 | it |
| 481.35 | the insurance tray hardly leaves the dashboard | `590154` | LIC-FS-0247 | -19.7 |  |
| 482.32 | it falls back | `449955` | LIC-FS-0123 | -10.0 |  |
| 483.00 | the strip "an average fare" | `84322` | LIC-FS-0178 | -21.6 |  |
| 484.65 | almost a third tears off | `366909` | LIC-FS-0197 | -18.0 |  |
| 485.50 | the piece falls in the tray | `676453` | LIC-FS-0259 | -27.0 |  |
| 488.40 | the air freshener swings | `676988` | LIC-FS-0039 | -25.1 |  |
| 489.75 | a bundle slides in | `683412` | LIC-FS-0266 | -22.3 |  |
| 490.30 | and stops | `485234` | LIC-FS-0222 | -27.0 |  |
| 492.45 | notes fly: to the driver, the insurance, Uber (same sound, same level) | `538771` | LIC-FS-0234 | -18.0 |  |
| 493.30 | notes fly: to the driver, the insurance, Uber (same sound, same level) | `419942` | LIC-FS-0205 | -18.0 |  |
| 494.25 | notes fly: to the driver, the insurance, Uber (same sound, same level) | `538771` | LIC-FS-0234 | -18.0 |  |
| 495.58 | the first calculator is put down | `552446` | LIC-FS-0237 | -21.0 |  |
| 495.93 | the second, the same | `552446` | LIC-FS-0237 | -21.0 |  |
| 499.20 | one tray on the other | `552446` | LIC-FS-0237 | -18.0 |  |
| 500.35 | the phone comes up | `399586` | LIC-FS-0161 | -22.0 |  |
| 500.62 | label of the test | `256749` | LIC-FS-0156 | -17.9 |  |
| 502.30 | six routes draw themselves (one in two is heard) | `365890` | LIC-FS-0195 | -20.8 |  |
| 502.70 | six routes draw themselves (one in two is heard) | `365890` | LIC-FS-0195 | -20.3 |  |
| 503.10 | six routes draw themselves (one in two is heard) | `365890` | LIC-FS-0195 | -20.3 |  |
| 504.75 | first calculator, its keys | `841391` | LIC-FS-0118 | -18.0 |  |
| 505.38 | first calculator, its keys | `841391` | LIC-FS-0118 | -18.0 |  |
| 505.52 | its two results | `702328` | LIC-FS-0271 | -16.8 |  |
| 507.24 | first calculator, its keys | `841391` | LIC-FS-0118 | -18.0 |  |
| 507.38 | its two results | `702326` | LIC-FS-0269 | -16.0 |  |
| 509.60 | one finger up | `641387` | LIC-FS-0149 | -21.2 |  |
| 512.75 | the insurance tray is pushed aside | `444431` | LIC-FS-0130 | -19.7 |  |
| 514.12 | the second calculator lights up | `395125` | LIC-FS-0201 | -16.0 |  |
| 514.55 | its keys, another click | `506529` | LIC-FS-0231 | -18.0 |  |
| 515.28 | its keys, another click | `506529` | LIC-FS-0231 | -18.0 |  |
| 515.42 | its result | `702328` | LIC-FS-0271 | -17.0 |  |
| 519.97 | pinned in the notebook | `702328` | LIC-FS-0271 | -22.5 |  |
| 520.27 | the page turns | `484946` | LIC-FS-0216 | -18.0 |  |
| 524.60 | he rises with the board | `485234` | LIC-FS-0222 | -27.0 |  |
| 525.60 | he lifts a price tag | `84322` | LIC-FS-0178 | -18.0 |  |
| 526.65 | nothing on the back | `638697` | LIC-FS-0256 | -12.0 |  |
| 527.60 | empty hands | `399586` | LIC-FS-0161 | -25.5 | them |
| 529.20 | the umbrella lands | `552448` | LIC-FS-0238 | -16.0 |  |
| 529.24 | it springs open | `629989` | LIC-FS-0254 | -18.1 |  |
| 530.12 | the little heads | `702328` | LIC-FS-0271 | -16.0 |  |
| 530.38 | the little heads | `702326` | LIC-FS-0269 | -16.0 |  |
| 530.64 | the little heads | `702327` | LIC-FS-0270 | -16.0 |  |
| 531.73 | two little cars | `702328` | LIC-FS-0271 | -16.0 |  |
| 531.90 | two little cars | `702326` | LIC-FS-0269 | -16.0 |  |
| 534.49 | the die lands, same weight | `558204` | LIC-FS-0162 | -16.0 |  |
| 534.74 | two arrows, same size | `702327` | LIC-FS-0270 | -16.0 |  |
| 536.36 | the coupon lands, same weight | `676454` | LIC-FS-0260 | -16.0 |  |
| 538.80 | Nina opens her hands | `641387` | LIC-FS-0149 | -18.6 | neighbor |
| 541.25 | the red pencil writes the curve | `751055` | LIC-FS-0276 | -16.3 |  |
| 542.20 | the dot | `365890` | LIC-FS-0195 | -18.0 |  |
| 543.25 | the phone turns: blank | `399586` | LIC-FS-0161 | -26.5 |  |
| 546.05 | his other hand: nothing | `641387` | LIC-FS-0149 | -23.9 | it |
| 549.35 | he lowers the stamp, without stamping | `702327` | LIC-FS-0270 | -27.0 |  |
| 550.10 | eight folders slide in (one in two is heard) | `683412` | LIC-FS-0266 | -27.0 |  |
| 550.58 | eight folders slide in (one in two is heard) | `683413` | LIC-FS-0267 | -19.7 |  |
| 551.06 | eight folders slide in (one in two is heard) | `683411` | LIC-FS-0265 | -27.0 |  |
| 551.38 | eight folders slide in (one in two is heard) | `683412` | LIC-FS-0266 | -27.0 |  |
| 552.00 | the ninth, UBER | `683413` | LIC-FS-0267 | -23.0 |  |
| 553.40 | a sheet in each folder | `446620` | LIC-FS-0207 | -25.8 |  |
| 553.92 | a sheet in each folder | `446620` | LIC-FS-0207 | -27.0 |  |
| 554.43 | a sheet in each folder | `446620` | LIC-FS-0207 | -26.0 |  |
| 554.95 | a sheet in each folder | `446620` | LIC-FS-0207 | -27.0 |  |
| 556.92 | stamp "A STUDY": dull, an office | `470710` | LIC-FS-0212 | -18.0 |  |
| 557.14 | the other eight, light and regular | `470710` | LIC-FS-0212 | -27.0 |  |
| 557.34 | the other eight, light and regular | `470710` | LIC-FS-0212 | -27.0 |  |
| 557.54 | the other eight, light and regular | `470710` | LIC-FS-0212 | -24.1 |  |
| 557.74 | the other eight, light and regular | `470710` | LIC-FS-0212 | -24.5 |  |
| 559.65 | the napkin with its sum | `444431` | LIC-FS-0130 | -18.0 |  |
| 560.97 | two ticks | `365890` | LIC-FS-0195 | -16.0 |  |
| 561.30 | two ticks | `365890` | LIC-FS-0195 | -17.9 | price |
| 562.40 | Leo's phone: no sum | `399586` | LIC-FS-0161 | -16.0 |  |
| 566.90 | his thumb covers the crossed-out price | `368682` | LIC-FS-0198 | -16.0 |  |
| 568.30 | the price that stays beats once | `702328` | LIC-FS-0271 | -16.0 |  |
| 570.02 | he lowers the phone | `641387` | LIC-FS-0149 | -20.3 | a |
| 571.35 | the digits roll, no result | `588466` | LIC-FS-0246 | -12.0 | move |
| 573.38 | he walks to door 14 | `682773` | LIC-FS-0263 | -12.0 |  |
| 575.95 | the doorbell of the hook | `834128` | LIC-FS-0148 | -13.0 |  |
| 577.05 | two phones with maps | `399586` | LIC-FS-0161 | -27.0 |  |
| 578.25 | the same dot, the same tap | `368682` | LIC-FS-0198 | -18.0 |  |
| 579.20 | the same dot, the same tap | `368682` | LIC-FS-0198 | -18.0 |  |
| 582.62 | one white car arrives | `447974` | LIC-FS-0209 | -12.0 |  |
| 585.82 | $65.95 is cut in two | `365610` | LIC-FS-0037 | -12.2 |  |
| 586.50 | one half goes to his phone | `676453` | LIC-FS-0259 | -16.7 | two |
| 586.86 | "about", "each" | `702326` | LIC-FS-0269 | -16.0 |  |
| 587.00 | "$33" | `174718` | LIC-FS-0005 | -17.0 |  |
| 587.55 | "about", "each" | `702327` | LIC-FS-0270 | -16.7 | dollars |
| 589.80 | the rear door opens | `574248` | LIC-FS-0244 | -18.0 |  |
| 590.50 | he gets in | `593145` | LIC-FS-0249 | -26.8 |  |
| 591.18 | the door closes | `689226` | LIC-FS-0268 | -18.0 |  |
| 592.40 | one ride slides off | `84322` | LIC-FS-0178 | -27.0 |  |
| 594.30 | the car drives away | `715826` | LIC-FS-0274 | -12.0 |  |
| 595.50 | two steps | `682773` | LIC-FS-0263 | -16.0 |  |
| 596.10 | two steps | `682773` | LIC-FS-0263 | -16.0 |  |
| 600.84 | he closes the notebook | `484891` | LIC-FS-0215 | -18.0 |  |
| 601.00 | he tips his hat | `399586` | LIC-FS-0161 | -27.0 |  |
| 601.40 | he turns, the bag | `501015` | LIC-FS-0230 | -27.0 |  |
