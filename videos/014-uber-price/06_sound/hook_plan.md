# 014 · Sound of the hook, prepared (2027-01-01, session 5)
**State: files chosen, licensed and stored; nothing mixed.** Times come from the locked voice (script v3, commit 1c25983) and from `02_story/hook_v2.md`, version A. They will move with the real picture. **Nobody has listened to these sounds**: length, peak, noise, attack and tail were measured, and the shape was checked on spectrograms.
Same data for the mix: `system/thumbs/film_014/hook_cues.json`. Files: Drive `videos/014-uber-price/06_sound/hook/` (`media.json`).

## The shape in one look
| Time | What we hear |
|---|---|
| 0.00–7.95 | rain, running, slip, two cars, splash; music underneath, muffled, as if from behind the rain |
| 7.95–8.60 | rain and music go dull (low-pass 600 Hz, −6 dB); the click is alone on top |
| **8.60** | heavy click; **rain and music cut dead on this sample**; the click becomes a doorbell that rings out |
| 8.60–12.47 | no music and no rain: today, dry. Only the bell, the cloth, one small pop |
| 12.47–20.43 | **music back, changed**: same track, its fullest passage, clear and dry, no filter |
| 20.43–21.55 | music cut after "sixty-six"; the pumpkin falls in silence (20.70) |
| 21.55–33.80 | music back in its lowest passage, −3 dB from 25.24 to 26.50 for the crack |
| **33.80** | notebook slam; music cut. The last question has only the pen, then the page |

## Music: one track, `3_playful.mp3` ("Funny music (orchestra)", LIC-MUS-0003, CC0)
**Why:** it reads as a minor key from end to end (F sharp minor, by measure): mischief at night before the bell, comedy after it, without changing track. It is also the one the sound card puts first for light and lively moments (D-148). Steady beat of 0.6125 s, so each passage is cut on the beat. `4_tension` is banned (D-141); `5_drama` was left out: its licence entry is still "to_check".

| In the film | In the track | Treatment | Level |
|---|---|---|---|
| 0.00–8.60 | 3.64–12.24 | low-pass 2.5 kHz; stops on a bar line, before the note we expect | −24 LUFS, +3 LU in gaps |
| 12.47–20.43 | 31.25–39.21 | full band, 13 beats; stops just before the track's loudest hit | −24 LUFS, +3 LU in gaps |
| 21.55–33.80 | 17.15–29.40 | full band, 5 bars; stops on a bar line | −24 LUFS, −26 under the labels |

No passage holds a silent stretch (quietest 0.3 s: −36 dBFS). The three passages do not overlap in the file.

## Ambience
| Time | File | Level | Licence |
|---|---|---|---|
| 0.00–8.60 | `435221.mp3` heavy rain on streets and roofs, from 5.0 s | 25 LU under the voice, +3 in the first 0.25 s | LIC-FS-0138 |
| 4.90–7.95 | `787950.mp3` rain on an umbrella, heard from under it, from 2.0 s: the rain on the pumpkin when the camera is close | 27 LU under the voice | LIC-FS-0139 |

## Effects, in order
Peak in dBFS, through `effect()` of `system/sound_v3/effects.py` (whole attack, own tail, small room). Only what follows a gesture is held to its length: runs, cars, pencil, crack run, air, pen.

| Time | What | File | From (s) | Length (s) | Peak | Licence | Placing |
|---|---|---|---|---|---|---|---|
| 0.25 | wet running shoes, Leo | `770085.mp3` Footsteps Rock - Wet boots, walk & run | 16.02 | 1.65 | -20 | LIC-FS-0140 | running part of the file (a step every 0.41 s, clean, no background) |
| 0.45 | running shoes, Nina one step behind | `565708.mp3` Footsteps Running On Concrete Floor Fa | 0.94 | 1.45 | -26 | LIC-FS-0141 | other pace (0.35 s), lower |
| 0.00 | first car passes, full | `462862.mp3` Passing Car (Wet road) | 0.45 | 4.60 | -22 | LIC-FS-0142 | closest point of the file (2.5 s) falls at 2.05 |
| 1.90 | he slips: rubber sole squeaks | `187343.mp3` Rubber Shoe Squeak.wav | 0.05 | 0.33 | -18 | LIC-FS-0143 | between "2011" and "This" |
| 2.22 | his hand catches the lamp post | `667282.mp3` Metal Pole Hit | 0.01 | 0.32 | -17 | LIC-FS-0144 | between "2011" and "This" |
| 0.00 | second car passes, full | `708840.mp3` car_05 | 0.68 | 6.00 | -22 | LIC-FS-0145 | closest point of the file (5.03 s) falls at 4.35, with the splash |
| 4.34 | its water hits him | `506526.mp3` JumpIntoPuddle.wav | 0.25 | 1.10 | -13 | LIC-FS-0146 | gap between the two lines (4.31 to 4.88) |
| 5.15 | "2x" and YES fill his screen | `879790.mp3` Message Pop | 0.00 | 0.30 | -20 | LIC-CTA-0005 | sound already used by the channel |
| 8.60 | heavy click: his thumb comes down | `404049.mp3` Breaker-1.wav | 0.01 | 0.40 | -10 | LIC-FS-0147 | the one strong hit of the scene; rain and music stop on this sample |
| 8.62 | the click becomes a round doorbell | `834128.mp3` Doorbell | 0.16 | 2.80 | -14 | LIC-FS-0148 | two strokes, 8.62 and 8.95, both before "Today" (9.10); rings out under the voice, not cut |
| 10.83 | the pumpkin comes off his head (cloth) | `641387.mp3` Clothing Ruffle 04.wav | 3.25 | 0.60 | -20 | LIC-FS-0149 | gap 10.80 to 11.06 |
| 12.25 | $89.05 appears on his phone | `879790.mp3` Message Pop | 0.00 | 0.30 | -20 | LIC-CTA-0005 | gap 12.02 to 12.72, before the number is said |
| 14.20 | he kisses his phone | `352336.mp3` NPX Male Kiss 5.wav | 0.31 | 0.30 | -15 | LIC-FS-0150 | gap 13.72 to 14.66 |
| 15.10 | dance, one step down | `390763.mp3` FX_006_footstep_stone_r.wav | 0.02 | 0.20 | -15 | LIC-FS-0151 | gap 14.88 to 15.45; the step he misses stays silent |
| 17.02 | he bumps into the door frame | `816469.mp3` bump into someone sfx | 0.36 | 0.35 | -13 | LIC-FS-0152 | gap 16.96 to 17.49 |
| 18.58 | Nina bites her apple | `398755.mp3` apple - bite 02.wav | 0.46 | 0.60 | -16 | LIC-FS-0153 | gap 18.57 to 18.79 |
| 19.58 | $65.95 on her phone | `879790.mp3` Message Pop | 0.00 | 0.30 | -20 | LIC-CTA-0005 | gap 19.41 to 19.77 |
| 20.70 | the hollow pumpkin hits the step | `456444.mp3` Pumpkin Banging | 0.69 | 0.70 | -10 | LIC-FS-0154 | real pumpkin, struck; alone in the silence after "sixty-six" |
| 21.02 | small second bounce | `456444.mp3` Pumpkin Banging | 2.86 | 0.50 | -19 | LIC-FS-0154 | other hit of the same file |
| 21.28 | Leo and Nina become pencil lines | `594508.mp3` Drawing21100214.wav | 0.85 | 1.90 | -20 | LIC-FS-0155 | as long as the drawing lasts |
| 22.14 | first label | `256749.mp3` piecz_07.wav | 0.40 | 0.35 | -16 | LIC-FS-0156 | gap 22.10 to 22.43 |
| 23.56 | second label | `256750.mp3` piecz_06.wav | 0.57 | 0.35 | -16 | LIC-FS-0157 | gap 23.12 to 23.70; other file of the same series |
| 25.24 | dry crack runs along the wall | `489905.mp3` RockCrack03 | 0.88 | 1.60 | -17 | LIC-FS-0158 | real rock cracking; gap 25.22 to 25.72, then goes on under "So where"; high-pass 250 Hz, noise lowered |
| 25.56 | it gives way (mark 25.72) | `121193.mp3` crack nut.wav | 0.65 | 0.20 | -12 | LIC-FS-0159 | dry snap of a walnut shell, for the attack the rock does not have |
| 26.95 | air through the crack | `503677.mp3` Drafty door cracks - whistling wind | 1.00 | 2.00 | -26 | LIC-FS-0160 | draught through the cracks of a door; fades in after "dollars", leaves with the dark shop |
| 29.18 | cloth: the merchant pulls his hat down | `399586.mp3` jacket | 0.30 | 0.85 | -20 | LIC-FS-0161 | jacket cloth |
| 32.45 | the wooden die leaves the hand, first contact | `558204.mp3` GAMEMisc_Dice Roll On Wood_Jaku5.wav | 0.27 | 0.13 | -16 | LIC-FS-0162 | one die, wood |
| 32.84 | the die on the glass of the map | `725663.mp3` tap on glass | 0.04 | 0.22 | -16 | LIC-FS-0163 | real tap on a window pane, NOT a die: see What is missing |
| 33.36 | first car roof | `497545.mp3` Dice landing on music stand | 0.14 | 0.30 | -17 | LIC-FS-0164 | die on a metal stand, gap 33.34 to 33.80 |
| 33.50 | second car roof | `497545.mp3` Dice landing on music stand | 1.25 | 0.30 | -19 | LIC-FS-0164 | other hit of the file |
| 33.64 | third car roof | `497545.mp3` Dice landing on music stand | 3.84 | 0.30 | -21 | LIC-FS-0164 | other hit of the file |
| 33.80 | the notebook slams down on the die | `836521.mp3` Book dropped on table | 1.24 | 0.60 | -10 | LIC-FS-0165 | heavy leather book on a wooden table; music stops here |
| 34.08 | he writes the question | `551691.mp3` Writing_Pen_2_03.wav | 0.85 | 1.84 | -22 | LIC-FS-0166 | as long as the hand writes; under the words, so low |
| 36.24 | the page turns over the whole picture | `484954.mp3` Page Turn - 34 | 0.55 | 1.60 | -15 | LIC-FS-0167 | after "pay?"; leads into B02.01 |

Checked by measure: no attack on a key word (double, eighty-nine, sixty-six, twenty-three, never, random, Uber); events closer than 0.5 s are groups heard as one action: run and cars at the start, slip and lamp post, click and bell, pumpkin and its bounce with the first pencil stroke, the two halves of the crack, the die's run up to the notebook and the pen. Cloth, pencil, pen and the first die contact fall on ordinary words, so they are low.

## What is missing or only close
1. **Die on glass: no recording found** in the Freesound searches made. In its place, a real tap on a window pane (LIC-FS-0163); spare, a tap on a drinking glass (LIC-FS-0170).
2. **Pumpkin on stone:** a real pumpkin, but struck by hand, not dropped on a step.
3. **Wall crack:** real rock cracking, faint in its recording, so its noise must be lowered; the sharp start comes from a walnut. No clean crack of a plaster wall found.
4. **Hat:** jacket cloth, not a hat. **Die on the cars:** dice on a metal music stand.
5. Water running out of the pumpkin's eye and the prices turning to pencil have no sound of their own: to decide on the picture.
6. All effects are Freesound's high-quality MP3 previews, as in the earlier videos, not the original files.

Refused: 563021 (splash) and 131599 (click), described by their authors as artificial (D-98); 442280 (bell), made from another user's sound.
Spares on Drive: doorbell `640766.mp3` (LIC-FS-0168, its second stroke would fall on "Today"), feet in a puddle `249930.mp3` (LIC-FS-0169), sliding shoes `472098.mp3` (LIC-FS-0171), glass `427389.mp3`.

## To place it, session 5 needs from the picture
The film of the hook with its exact length, and the frame of: slip, both cars, splash, 2x on screen, thumb on the button, pumpkin off, each price, kiss, steps, bump, bite, pumpkin fall, both labels, crack, hat, each die contact, notebook, page. Mix target: −14 LUFS ±0.5, true peak ≤ −1 dBTP.
