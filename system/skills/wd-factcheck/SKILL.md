---
name: wd-factcheck
description: Independent fact-check (stage 02): re-verifies every key fact of facts.json from its hashed source copy, searches for a contradicting source, gives a verdict and sends notes to A1. Runs in a separate session that never reads dossier.md.
---
# wd-factcheck
**Status: working** (stage 02 session, 2026-12-04, first run on 001-nvidia). The stage card wins over this file.

## Read first
- Stage card [02-factcheck.md](../../../docs/system/stages/02-factcheck.md); [DECISIONS](../../../docs/DECISIONS.md) (override everything); [bible](../../bible.en.md) §4 (uncertainty levels) and §8 (source rules); [formats](../../../docs/system/formats.md) (`facts.json`, `notes.json`, `counter_check.md`).

## Purpose
An independent pass so that the writer never builds on a wrong or unattributed key fact.

## Inputs
`01_research/facts.json` and the hashed source copies (Drive `videos/VIDEO/sources/`), plus any source found during the contradiction search.

## Prohibited (independence, part of K1)
- Opening, grepping or catting `dossier.md`, or reading A1's session. Exclude it from every search (`--glob '!**/dossier.md'`).
- Editing `facts.json`: corrections go to A1 as notes.
- Log every file you open in `## Files read` of `counter_check.md` as you go (K1 counts lines naming `dossier.md`; it must be 0).

## Tools
- `system/bin/wd-research drive pull VIDEO --rclone PATH`: fetch the source copies first. It must end with "R6 clean" (quote fidelity check) (same hashed copies as A1). rclone goes in the scratchpad, never in the repo.
- `system/bin/wd-factcheck keys VIDEO`: the key facts (all `sensitive` + every `central_question.facts`).
- `system/bin/wd-factcheck reread VIDEO Fnnn`: the paragraph holding the fact's quote, with its neighbours.
- `system/bin/wd-research find VIDEO SRCnn "phrase"`, `filings CIK`, `xbrl CIK CONCEPT`: search other source copies and EDGAR.
- Web search: for press accounts and later events. A press site that blocks fetches is logged as such.
- `system/bin/wd-factcheck check VIDEO`: K1 (verdicts, contradiction search, independence).

## Stage logic, for each key fact
1. **Re-read** the locator in the copy and check, one by one: claim · value · unit · date (`as_of`) · type (fact / estimate / allegation / opinion) · wording. Check also that the quote is the words of whoever it is attributed to. For a calc fact: re-read each input and redo the arithmetic.
2. **Search for a contradicting source**: at least one search, logged as `query → what was found`. Look in this order: another primary source (a later filing, XBRL, court docket), then reference press, then a search for later events that change the fact (litigation status, restatements).
3. **Verdict**:
   - `confirmed`: the copy supports the claim as written, and no serious source contradicts it.
   - `corrected`: the claim, value, date, type or attribution must change; the fix goes in a note.
   - `contested`: a serious source disagrees and the disagreement cannot be settled; the script must attribute both or use a safe range.
4. **Note** (`notes.json`, author `factcheck`, stage `factcheck`, to `A1`, or to `franco` for a story-level decision). Severity:
   - `blocking`: the fact is **wrong**, or an **allegation is stated as fact**. It holds the facts gate (stage 02, end of block A) until A1 closes it.
   - `major`: unsourced part of a sensitive claim, wrong attribution, contested figure, weak support for the central question, or a new event that may change the story.
   - `minor`: wording risk, estimate vs recorded figure, a suggested new fact.
   New facts are only **suggested** in notes, never added (no re-research in stage 02).

## Outputs (each must pass `wd-validate`)
- `01_research/counter_check.md` (formats.md): one `## Fnnn · verdict` entry per key fact with `- reread:`, `- search:` (`query → found`) and `- note:` lines, then `## Files read`.
- Notes in `notes.json`.
- Then A1, in a **separate step**, applies or refuses each note, writes `counter_check` on each key fact and bumps `facts.json` to version N+1 with `changes`. Franco settles refused notes at G1 (pipeline v2; V1 for 001).

## Checks
- `wd-validate video videos/VIDEO --gate 02 --write-evals`: K1 (blocking: verdicts from `facts.json`, structure of `counter_check.md` with verdicts equal to `facts.json`, and the file-read log; ex K2, K3).
- Self-check before handing over: every quote you cite exists in its copy; every "→" names a real result; nothing in `## Files read` names the dossier.

## Lessons from 001-nvidia (2026-12-04)
- Company blogs mix narration and quotes: check which sentence is inside quotation marks before attributing it (F006).
- "So X continues" and similar consequences are often inferences: each needs its own source (F032).
- Check events after the research date (8-K, NT 10-Q). On 001-nvidia, a CEO resignation and reinstatement in Nov 2026 was missing from facts v1 (N0011).
- Market-value losses differ by data vendor: treat a precise figure as contested unless two reference outlets agree (F059/F060).
