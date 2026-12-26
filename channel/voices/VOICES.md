# Voice registry (from 005, D-111, D-115)

Clips made by Franco in ElevenLabs **Eleven v4** (2026-12-21), texts and tags in `references_fr.md`. Checked 2026-12-21 by the agent: duration, integrated loudness (ffmpeg loudnorm), median pitch (autocorrelation, approximate), Whisper small transcript vs expected text (word-sequence ratio; numbers written as digits by Whisper lower it). Audio on Drive `channel/<folder>/`. Levels are normalised at the mix, not here.

| Voice | Folder | Licence | Clips |
|---|---|---|---|
| Narrator EN | `narrator/` | `LIC-EL-0002` | the 6 current tones (calm, tension, irony, reveal, question, hook; `narrator.json`), **kept as is** (D-115) |
| Narrator FR | `narrator_fr/` | `LIC-EL-0014` | 9 (sample + 8 tones incl. explain, male_line) |
| Female EN | `female/` | `LIC-EL-0015` | 5 (sample, calm, tension, irony, emotion) |
| Female FR | `female_fr/` | `LIC-EL-0016` | 5 (calm = copy of tension; calm lines use the sample, D-115) |

Distinction (median pitch): narrator EN ≈ 110–120 Hz, narrator FR ≈ 137–176 Hz, female EN ≈ 193–239 Hz, female FR ≈ 180–222 Hz. Narrator FR male_line 147 Hz vs calm 160 Hz (≈ 1.4 semitones lower, as asked). Narrator FR sits ≈ 40 Hz above narrator EN: Franco to confirm by ear that it is the same character.

| File | Length | LUFS | Pitch | Whisper match | sha256 | Drive id | Note |
|---|---|---|---|---|---|---|---|
| `narrator_fr/NARRATOR_FR_calm.mp3` | 9.4 s | -20.71 | 160 Hz | 1.0 | `17058b804f227ae8…` | `13yCXG991LkWawdonMV8-p0s2dvPA9E1a` |  |
| `narrator_fr/NARRATOR_FR_explain.mp3` | 11.4 s | -18.43 | 158 Hz | 1.0 | `43de92e653570409…` | `1kxdgOnMuYPL6bZXbNU3BkmjbpGcWAtEs` |  |
| `narrator_fr/NARRATOR_FR_hook.mp3` | 8.1 s | -20.80 | 168 Hz | 0.9 | `e5f889d14b8536b1…` | `1e9Zrwtcc_oLr-tB5O4o7gd67IrQz8M0F` |  |
| `narrator_fr/NARRATOR_FR_irony.mp3` | 9.6 s | -23.17 | 154 Hz | 0.95 | `35ff483ac6e9aacb…` | `1DVheHY4yAZIkfclqA-inmo12TVGRdr3s` |  |
| `narrator_fr/NARRATOR_FR_male_line.mp3` | 8.4 s | -16.70 | 147 Hz | 1.0 | `a4d53898952263ab…` | `1057GN4VIFjrxjqKWe6IT-n0R_Khugunv` |  |
| `narrator_fr/NARRATOR_FR_question.mp3` | 6.2 s | -20.22 | 137 Hz | 0.69 | `d034cc2bb02b8c9f…` | `1mnVJK_IuTyelIo2zrSxtiWnI_l0datXU` | « ses créateurs » heard « c'est créateur » (homophone): ok |
| `narrator_fr/NARRATOR_FR_reveal.mp3` | 6.5 s | -20.21 | 176 Hz | 0.94 | `b681f2ae01ab6870…` | `1g4aXIM-r9bRD4CN6AB_37IYUX6tuwB06` |  |
| `narrator_fr/NARRATOR_FR_sample.mp3` | 12.4 s | -17.49 | 162 Hz | 0.97 | `3c22c3fde8e1b13c…` | `12WOZjOrxTPRV_LY8TipPKcmzyy63WsOw` |  |
| `narrator_fr/NARRATOR_FR_tension.mp3` | 8.0 s | -19.13 | 138 Hz | 1.0 | `2d9f395911610612…` | `1gw_kwvlCtHsyEi1U_ZRPEVeqSqQb_Ikx` |  |
| `female/FEMALE_calm.mp3` | 10.8 s | -26.66 | 239 Hz | 1.0 | `1bfebab7cdf2abee…` | `1Tu9TXIBagUjFasAwuVPYK2cVhVUoXWET` |  |
| `female/FEMALE_emotion.mp3` | 7.5 s | -26.81 | 193 Hz | 0.95 | `0383ebea9190948e…` | `16eaxe45nJNoiiH7ZcG2PcUrljurjOPnr` |  |
| `female/FEMALE_irony.mp3` | 8.3 s | -23.01 | 216 Hz | 0.91 | `05f87ed6b09ff38e…` | `16bWgAGod990ifhBRNNZRg3-h8V5VMAB-` |  |
| `female/FEMALE_sample.mp3` | 11.8 s | -26.69 | 193 Hz | 1.0 | `7c93ebfb54dacf97…` | `1853okbMnMqNyVY49eghp6IWGQGyn02fL` |  |
| `female/FEMALE_tension.mp3` | 8.4 s | -21.04 | 213 Hz | 0.88 | `3d94e5348d0de1b5…` | `1wFo59RVb_JY2POfeieHwsthqHl9opDYE` |  |
| `female_fr/FEMALE_FR_calm.mp3` | 8.1 s | -18.54 | 222 Hz | 0.07 | `5a10ea064805ccb2…` | `1PZCmznBFwgOUfAiPjgY0dRua8gnk-fGn` | same file as FEMALE_FR_tension (tension text); kept (Franco 2026-12-22): calm female FR lines use `FEMALE_FR_sample` (D-115) |
| `female_fr/FEMALE_FR_emotion.mp3` | 7.1 s | -24.67 | 180 Hz | 0.95 | `31baa8998d0e1ce1…` | `120KuFT6tQ_k1SM2R9a5DSl0CN2sofjZp` |  |
| `female_fr/FEMALE_FR_irony.mp3` | 8.1 s | -20.48 | 213 Hz | 0.88 | `7e9b9a19020a4f4e…` | `1pafXGd0JUWvH2iWV6Wyr3qSpLpvzY80N` |  |
| `female_fr/FEMALE_FR_sample.mp3` | 11.8 s | -21.67 | 195 Hz | 1.0 | `a5b1e459e5916b86…` | `1rBPiHqKsJvRzVfG5AIueCta06_K8A9NW` |  |
| `female_fr/FEMALE_FR_tension.mp3` | 8.1 s | -18.54 | 222 Hz | 1.0 | `5a10ea064805ccb2…` | `1OggLfYXdzFCkJDlXeic_oVFGFoBZ3tYU` |  |

## Method (D-138, replaces D-115 for male lines; trial `system/sound/voice_trial_2026-12/`)
- Male characters' replies and the student: the narrator, EN and FR, from the clip of the line's tone (`irony` in the trial); **each reply is its own take**, never cut out of a sentence; then 4 % faster and higher by resampling (`asetrate`, see `v3.py`). `NARRATOR_FR_male_line` is no longer used.
- **No `rubberband` to change pitch**: Franco heard "other voices" mixed in. Small tempo changes in `final_voice.py` and `french_fit.py` still use it: listen for doubling, prefer a new take.
- Same level for every voice (-16 LUFS, agent's); EN explain lines use `NARRATOR_calm` (D-115). As the two sides sound alike, the picture shows who speaks: the character moves on its reply.
- Tones: narrator calm, explain, playful, tension, reveal, question, hook; female calm, tension, irony, emotion.
