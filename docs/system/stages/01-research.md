# 01 Research
**Block**: A (research + fact-check, 1 session) · **Gate**: automatic facts gate (R1, R2, K1), then block B · **Owner**: A1 (`wd-research`) · **Feeds**: 02, 03 · **Practice**: P10 (primary sources, public source sheet)

## Goal
Build the video's fact base and story dossier: timeline, actors, key figures (growth, money flows when they matter), turning points, disputed points, and a documented answer to the video's **working central question** — proposed by A1 from the brief's angle (the brief holds only subject and angle) and confirmed or changed in the plan, block B (D-38) ("unknown" is a valid answer).

## Inputs
`00_brief/brief.md` (Franco: subject and angle) · bible §8 (source rules) · `channel/errors.jsonl` (known traps).

## Outputs
`01_research/facts.json` · `01_research/dossier.md` · source copies in Drive `sources/`, each with its sha256 · calculation scripts `01_research/calc/F*.py`.

## Tools
- `system/bin/wd-research` (fetch, hash, find quotes, calc scripts, self-check); logic in `system/skills/wd-research/SKILL.md`.
- Measured reachable on 2026-12-04: SEC EDGAR (with full-text search and a declared User-Agent), XBRL companyfacts, FRED public CSV, ECB exchange rates, archive.org availability API, supremecourt.gov. CourtListener search refuses calls without a key (401/403, measured later the same day).
- Web search.
- Code for every calculation; the formula is stored with the fact.

## Prohibited
- Writing a fact from memory.
- Citing a paid source that was not read in full.
- Doing a calculation without code.
- Writing script prose.
- Judging an allegation (it is attributed, never ruled on).

## Done when (blocking)
- `facts.json` passes its schema.
- Every `sensitive` fact has an exact quote, a locator and a hashed source copy.
- `central_question` holds an answer backed by fact ids, or `confidence: "unknown"`.
- Stage 02 has left no `blocking` note open.

## Evaluation (method details in `evaluation.md`)
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| R1 | Traceability: facts with source + locator; sensitive facts also with an exact quote | 100 % | auto (schema) — blocking |
| R2 | Calculations reproduce: each `calc` script re-run gives the stored value | 100 % | auto — blocking |
| R3 | Primary sources: share of the facts used in the script that come from a primary source | ≥ 60 % (starting guess) | auto, after stage 05 |
| R4 | Fact-check correction rate: key facts marked `corrected` or `contested` by stage 02 | ≤ 10 % (starting guess) | auto, from `notes.json` |
| R5 | Dossier usefulness for the writer (central question answered, turning points, disputed points: all present and clear) | judge ≥ 3.5 / 5 | judge, rubric J-R |
| R6 | Quote fidelity: every stored quote is found in its hashed source copy, and every copy matches its sha256 (added 2026-12-04, stage 01 session) | 100 % | auto (`wd-research verify`) |
