---
name: wd-research
description: A1 Research. Builds a video's fact base (facts.json) and story dossier (dossier.md) from primary sources, with every figure traceable to a hashed source copy and every calculation in code. Use for stage 01 of a Whose Dime video, or when stage 02 notes ask A1 to correct facts.
---
# wd-research (A1, stage 01)
## Purpose
Build the video's fact base and story dossier from primary sources: every figure traceable, every calculation in code, every allegation attributed.

**Status: working (stage 01 session, 2026-12-04; first run on `001-nvidia`).**
The stage card [01-research.md](../../../docs/system/stages/01-research.md) is the reference and wins over this file. The [DECISIONS](../../../docs/DECISIONS.md) override everything. Also read the [bible](../../bible.en.md) §4 and §8 and [formats](../../../docs/system/formats.md) > `facts.json`.

## Inputs
`videos/NNN-slug/00_brief/brief.md` (Franco: subject and angle; card 01, block A) · bible §8 · `channel/errors.jsonl` (known traps: read each one and check that it does not apply).

## Outputs
`01_research/facts.json` · `01_research/dossier.md` · `01_research/calc/Fnnn.py` · hashed source copies (see Source copies).

## Tool
`system/bin/wd-research` (standard library only; `--help`). Network calls declare a generic User-Agent and never send personal data. SEC calls are throttled to stay under the SEC fair-access limit.

| Command | Use |
|---|---|
| `init VIDEO "question"` | create `facts.json` with the working central question (`confidence: unknown`) |
| `filings CIK --form 10-K 8-K S-1 424B4` | list EDGAR filings |
| `xbrl CIK CONCEPT` | annual 10-K values (latest filing wins on restatements) with accession numbers |
| `source VIDEO URL --kind primary\|press\|other --title … --publisher … [--partial] [--file PATH]` | fetch → cache `.cache/sources/VIDEO/sources/SRCnn_*` → sha256 → upsert the source entry |
| `find VIDEO SRCnn "phrase"` | exact sentence plus locator (heading, page marker, paragraph) |
| `calc VIDEO Fnnn --formula … --inputs … --expr … --ndigits N` | write `calc/Fnnn.py` (reads its inputs from `facts.json`), run it, store the value |
| `verify VIDEO` | quote fidelity (ex R6, a step before hand-off): copies match their sha256, every quote is found in its copy |
| `drive push\|pull VIDEO [--rclone PATH]` | copy the source copies to / from Drive `videos/VIDEO/sources/`, then verify |

## Steps
1. **Read the brief** (subject and angle). Propose the **working central question** from the angle (card 01, D-38); it is confirmed or changed in the plan (block B), so do not wait for Franco. Then run `init`.
2. **Map the story before collecting facts.** List the founding, the bets, the crises, the turning points, growth, disputes and lawsuits, regulators and the latest results. For each one, name the primary source that should hold it.
3. **Collect primary sources first** (bible §8 order):
   - SEC (IPO prospectus `424B4`/`S-1`, `10-K`, `8-K` for dated events, XBRL company facts for financials);
   - regulator releases (SEC press releases), court records (supremecourt.gov dockets and opinions), the company's own releases (as *its account*);
   - academic papers for technical milestones;
   - reference press (AP, Reuters, Bloomberg, WSJ, FT) for market events and anything with no primary source.
   Mark `--partial` when a source was not read in full. A paid source that was not read in full is never cited.
4. **One fact = one claim, one source, one locator.** Use `find` to get the exact sentence and its locator.
   - `quote` is required when `risk: sensitive` and recommended everywhere else.
   - `sensitive` = money amounts tied to a named party, legal or regulatory matters, allegations, failures or defects, claims about governments, market records, and anything someone could dispute.
   - Store the raw XBRL value (`unit: USD`); never convert by hand.
5. **Types:**
   - `fact`: established by the source.
   - `allegation`: claimed by a party and not ruled on. Fill `wording` with the attribution ("the SEC found, in an order settled without admitting or denying…").
   - `opinion`: a real person's view or quote. Use `wording` when it needs attribution.
   - `estimate`: forecasts and computed values.
   - A company's own account of its past is a `fact` *about what it says*: write the claim and the `wording` as attributed ("Huang has said…").
6. **Conflicting sources:** keep both as separate facts with `status: contested` and explain the conflict in the dossier. When an estimate is later replaced (estimate → recorded, original → restated), keep both and use the recorded or restated value.
7. **Every derived number goes through `calc`:** ratios, multiples, shares and sums. Rounding for display is done by the writer, not stored.
8. **Fill in the other sections:** `timeline` (dated events → fact ids); `money_flows` only when money moving is part of the story (D-37); `colour` for level A–D colour (bible §4); `central_question.answer` with fact ids and an honest `confidence` (`documented` only if each link of the answer is sourced; otherwise `partial` or `unknown`, and say which link is missing).
9. **Write `dossier.md`** (English, for the writer, readable in 5 min, no script prose), with these sections:
   - Central question and answer;
   - Turning points (table: when, turning point, fact ids);
   - Key figures;
   - Disputed points and uncertainty;
   - Money flows;
   - People: real people speak only through quotes, archetypes carry the dialogue (bible §4);
   - Gaps: what was searched and not found, unreachable tools.
   Every sentence that states a fact cites its id. Nothing in the dossier may go beyond `facts.json`.
10. **Check, then hand off:**
    - run `wd-research verify VIDEO` (quote fidelity, ex R6) and `wd-validate video videos/VIDEO --gate 01` (R1, which includes the calc re-run);
    - K1 stays red until stage 02 has given its verdicts: that is expected;
    - no judge pass: the dossier is judged through Franco's G1 score (T5r, evaluation v2).
    Then hand off to stage 02 (`facts.json` and the source copies only, never the dossier).

## Source copies
The copies are cached in `.cache/sources/VIDEO/` (git-ignored). Their target is Drive `WhoseDime/videos/VIDEO/sources/` (D-17), via rclone (D-25): `wd-research drive push VIDEO` after collecting, `drive pull VIDEO` in a new session (measured 2026-12-04: 20 files, 15 MB, push 9 s, pull 5 s, sha256 identical). rclone is downloaded from downloads.rclone.org into the scratchpad; the remote comes only from the `RCLONE_CONFIG_WDDRIVE_*` environment variables. The sha256 values in `facts.json` let anyone check a copy fetched again later.

## Prohibited (stage card)
- Writing a fact from memory.
- Citing a paid source not read in full.
- Doing a calculation without code.
- Writing script prose.
- Ruling on an allegation.

## Known limits (measured 2026-12-04)
- CourtListener search: 401 (v4) and 403 (v3, website) without a key. Use supremecourt.gov and the court's own sites.
- Some press sites refuse automated fetches (403 or 404): fetch a syndicated copy of the same wire story and name the wire in `publisher` ("Reuters (via …)").
