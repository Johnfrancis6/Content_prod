# 04_audio, 015: the English voice (session 5, pass 1, 2027-01-02)
Approved script v2, word for word (`script.json` calls it version 3). **7:50.5** (470.46 s), 1,240 words, 158 words a minute with the silences; the last 8 s have no voice. Nobody has listened by ear: every check below is made by machine.

| File | Where | What |
|---|---|---|
| `voice.flac` | Drive | the whole voice, 48 kHz mono, -16.1 LUFS, peak -1.4 dBFS. **Every time below and in the JSON files is counted from its first sample** |
| `S01.flac` to `S09.flac` | Drive | one per chapter; end to end they are `voice.flac`, sample for sample |
| `015_voice_franco.mp3` | Drive | light copy for Franco |
| `takes.tar`, `verify.json`, `marks.json` | Drive | all the takes and their checks; second reading of the finished file; starts and ends of the chapters and pages |
| `lines.json` | Git | each line: voice text, chosen take, what was heard, error, pace |
| `words.json` | Git | each word: start, end |
| `blocks.json` | Git | each scene and line: start, end, silence after |
| `choices.json` | Git | chosen takes, silences, spelling for the voice |

Made again with `system/thumbs/film_014/` (its README).

## Chapters (length)
S01 40.9 s · S02 48.8 · S03 48.1 · S04 68.6 · S05 82.7 · S06 43.7 · S07 54.6 · S08 31.1 · S09 51.9 (8 s of silence included). A chapter file starts 0.45 s before its first word.

## The six peaks, real times
| Peak | Starts | On the words |
|---|---|---|
| 1 | 1:41.0 | "And the biggest slice" (1.0 s of silence before) |
| 2 | 2:18.3 | "Fresno, California" (1.4 s before) |
| 3 | 3:26.9 | "Watch what her bank does" (1.4 s before) |
| 4 | 4:55.6 | "Now make it the busiest road" (1.0 s before) |
| 5 | 5:33.4 | "This is Walt"; 5:40.6 "Same coffee, same price" (1.5 s before) |
| 6 | 6:27.9 | "the same tap in Paris"; 6:56.8 "Not that one" (0.8 s before) |

Four after minute 3; the largest gap between two peaks is 1:29 (3 to 4).

## Checks
Two Whisper readings, on the takes and on the finished file: no wrong word in the 63 lines, figures and names included. Fastest line 4.2 words a second. Silences are empty. Times of the words: 196 of the 205 places where sound starts again fall within 0.1 s of a word of `words.json`; of the others, 8 are off by 0.25 s at most (a breath before the word, most likely) and 1 is the end of the file. Theo, the detective and the spirits: narrator's voice, 4 % higher, each its own take.
