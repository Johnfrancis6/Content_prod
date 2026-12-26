# Evaluation v3.1 — 11 criteria (D-90, D-97)

Approved by Franco (D-91, 2026-12-13). Kept: the checks that caught real errors on 001/002 (`docs/v3/cost_002.md`). No separate judge. Blocking = the block cannot hand over until it passes.

| ID | Criterion | Threshold | How | Block | Blocking | Old IDs |
|---|---|---|---|---|---|---|
| E1 | Facts traced: every figure, date, quote the video states as true maps to `facts.json` with a source (facts added late included; dramatized details exempt, overview rule 2) | 100 % | `wd-validate` | A, C | yes | R1 |
| E2 | Independent fact-check: no open `blocking` or `major` note | 0 open | subagent, `notes.json` | A, C | yes | K1 |
| E3 | On-screen text: every card, label, name, date on screen matches `facts.json`; no unquoted claim shown as a quote | 0 fail | subagent on the shot list before render, frame check after | C, D | yes | PU1 (frame part) |
| E4 | Length | the length set at V2 for this story (no upper limit, D-94) ±10 % | duration of voice / animatic | C | yes | S1 |
| E5 | Hook (D-134, rule in `blocks/C.md`): the central question is said by 30 s, at most 3 questions, each answered in a chapter; a reader of the hook alone can say who, what is strange, what the question is | yes | subagent and Franco on the text before the voice, voice timing, then V3 | C | yes | P3 |
| E6 | Voice: words match the script; names and figures said right | WER ≤ 3 % per line, 0 wrong name or figure | Whisper transcript | C | yes | ex VO1 (tool loop) |
| E7 | Picture: no frozen or broken motion, no framing fault | 0 fail | `check_reel` | C, D | yes | PI2, PI3 |
| E8 | Sound: loudness and dialogue over music | −14 LUFS ± 0.5, true peak < −1 dBTP; music ≥ 12 LU under voice | ffmpeg | D | yes | SO1, SO2 |
| E9 | Rights: every third-party asset licensed; real people and logos listed | 0 missing | `clearance.py` | D | yes | CA1, CA5, PU1 |
| E10 | Franco's verdict at each validation: score 1–5, one sentence, minutes spent | all 4 recorded | `validations.json` | A–D | no | T5r, PI6, SO5, PU4, SY1 |
| E11 | Packaging: demand check noted; titles in 4 families + 5 thumbnails (D-133) before research; 3 title + thumbnail pairs picked by Franco; the first 30 s deliver the title's promise | picked at P; hook checked | packaging file, `validations.json` P; hook vs title at C (subagent) and V3 | A, C | yes | — |

After publication (measurement loop, D-97; not a production criterion): CTR, 30-s retention, mid-point retention, traffic sources, Test & Compare winner at D+2, D+7, D+28, from Franco's YouTube Studio (template `docs/v3/audience_template_fr.md`) into `evals.json` `audience`; escaped errors (`errors.jsonl`). Read them before each packaging pass.

Each block card names the criteria it runs. `wd-validate` keeps the old IDs until the switchover (video 003); the mapping above is the bridge.
