# Final voice: 002-anthropic, script v14 (listening guide for Franco, G2)

The final voice uses Qwen3-TTS 1.7B Base clones of the cast samples (licences in `channel/licences.json`), made in this container on CPU (block C session 1, 2026-12-11). It is heard **inside the animatic** at G2. After your verdict, the audio is **locked**.

- **Listen**: the animatic MP4 (`storyreel/v2/story_reel_v2.mp4` on Drive; timecodes are unchanged from v1). The voice alone is on Drive at `WhoseDime/videos/002-anthropic/audio/voice.mp3` (`voice.wav`, blocks in `audio/blocks/`, lines in `audio/lines/`, every take in `audio/lines/takes/`).
- **Measured running time: 12 min 15 s (735.4 s)**, 1,952 words, 159 words/min including gaps and silences.
- **How a take was picked**: two seeds per line (1235, 1236), plus retakes r1237–r1240 for 3 lines. The kept take is the one Whisper hears best, then the one whose pitch is closest to the sample. Each block is levelled to −16 LUFS.

## Measures (automatic)
| | Result | Threshold |
|---|---|---|
| VO1 exact text (Whisper small.en) | 135 of 150 lines; the 15 others are spellings, plus one homophone (below) | ≤ 3 % error per line |
| VO2 loudness per block | 45 of 45 blocks between −16.5 and −16.0 LUFS; integrated −16.3 LUFS, LRA 2.2 LU | −16 ± 1 |
| VO3 retakes | **22 of 150 lines marked for a retake (15 %, over the mark)**: 15 are still flagged (spellings, kept take from seed 1235/1236); 7 are now heard exactly, 2 of them from a new seed (L03.04.03 'learned', L04.02.04 dropped 'people'); L01.02.01 was also re-seeded, for its pitch | ≤ 10 % |
| Pitch of the kept takes | 0.8–1.25 × the sample | — |

## Listen to these first (timecodes on the animatic)
| Time | Line | What to listen for | Verdict |
|---|---|---|---|
| 7:47.6 | L10.02.03 CH03 "That's not a reason. That's a **queue**." | Whisper hears "cue" (a homophone, like 001's N0061). The bubble writes "queue". **N0155**: OK as is, or change the word? | yours |
| 0:24.3 · 2:34.3 | L02.01.01, L05.02.01 "Dario **Amodei**" | Whisper writes "Amadei": check that the name sounds right to you | spelling |
| 0:34.4 | L02.01.03 "his father, **Riccardo**" | Whisper writes "Ricardo" | spelling |
| 9:53.4 | L12.01.05 "seven chip and cloud partners" | Whisper writes "7CHIP and Cloud Partners" but hears every word | spelling |
| 11:34.8 | L13.02.03 "**Claude** Code" | Whisper writes "cloud code" (as for every "Claude") | spelling |
| 8:56.6 | L11.02.02 "Judge Rita **Lin**" | Whisper writes "Lynn" | spelling |
| 1:38.6 · 2:13.7 | L03.04.03, L04.02.04 (CH20) | retaken lines: "learn" and "people" are now said | fixed |

The other flags are spellings only: tumours/tumors, human-centred/centered, Covid/COVID, Claude three/III, "Here is"/"Here's" (L10.01.03, 7:08.9: listen to check it says "Here is"), prospectus's/prospectus', criticising/criticizing.

## What you decide at G2
One score (1–5) and one sentence for the voice and the animatic together. A line you reject is regenerated alone; a hook line comes back to you.
