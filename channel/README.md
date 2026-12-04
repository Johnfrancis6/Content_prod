# channel/ — files shared by every video
| File | Owner | Content |
|---|---|---|
| `narrator/narrator.json` | A4 | the fixed narrator: voice, one tone clip + transcript per tone (D-06) |
| `lexicon.tsv` | A4 | pronunciations: written <TAB> spoken <TAB> note |
| `licences.json` | A5 | every third-party item (model, voice, sound, track, font, image, tool) |
| `fingerprints.jsonl` | A5 | one line per published video (bible §5), to vary on purpose |
| `errors.jsonl` | producer | published errors and the trap rule each one becomes (bible §8) |
All checked by `wd-validate ci`.
