# Session — Stage 02 Fact-check (D-29)

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-45 override everything; above all D-28, D-38, D-44, D-45).
- `docs/system/overview.md`, `docs/system/stages/02-factcheck.md` (the reference) and `01-research.md`.
- `docs/system/formats.md` (`facts.json`, `notes.json`), `docs/system/evaluation.md` (K1–K4).
- Bible §4 (uncertainty levels) and §8 (source rules).
- `system/skills/wd-factcheck/SKILL.md` (stub), `system/skills/wd-research/SKILL.md` (tool section only), `system/schemas/notes.schema.json`, `system/bin/wd-validate`.

**Independence (K3): never open, grep or cat `videos/001-nvidia/01_research/dossier.md`, and never read the stage 01 session.** Exclude it from every search (`--glob '!**/dossier.md'`). Your inputs are `facts.json` and the source copies only.

## Goal
Turn the `wd-factcheck` stub into a working stage: an independent pass that re-verifies every **key fact** from its source and looks for a source that contradicts it. Run it on the pilot `001-nvidia`. The writer must never build on a wrong or unattributed key fact.

## Where we are (2026-12-04)
**Decided**
- Pilot = Nvidia (D-44).
- Central question set by Franco (D-45).
- Stage 01 approved by Franco on 2026-12-04.

**Measured (2026-12-04)**
- `facts.json` v1: 60 facts, 20 sources (17 primary, 3 press).
- R1 100 %, R2 100 %, R6 (quotes found in their hashed copies) 100 %.
- K1 0 %: 27 key facts (all `sensitive` facts + the central-question facts) have no verdict yet.
- Source copies are in Drive `WhoseDime/videos/001-nvidia/sources/` (20 files, 15 MB). rclone v1.76.0 round trip: push 9 s, pull 5 s, sha256 identical. The `wddrive:` remote comes from the `RCLONE_CONFIG_WDDRIVE_*` environment variables.
- Reachable: SEC EDGAR and XBRL, supremecourt.gov. CourtListener search refuses calls without a key (401/403).

**Not verified**
- Whether press sites block the fact-checker's fetches. Some returned 403/404 to A1 (A1 used syndicated wire copies).

**Open**
- The `counter_check.md` structure needed by K2. It is defined in this session.

## Do first, and why
1. Fetch the source copies:
   - download rclone from downloads.rclone.org into the scratchpad (not in the repo);
   - run `system/bin/wd-research drive pull 001-nvidia --rclone <path>`.
   It must end with "R6 clean". Every verdict depends on reading the same hashed copies A1 used.
2. Then list the key facts with `wd-validate video videos/001-nvidia --gate 02`.

## In this session
1. **Stage logic** in `system/skills/wd-factcheck/SKILL.md`:
   - for each key fact: re-read the locator in the copy, check claim / value / unit / date / type / wording against it;
   - run at least one search for a contradicting source, and log the query and what was found;
   - give a verdict: `confirmed`, `corrected` or `contested`;
   - note severity rules: `blocking` = the fact is wrong or an allegation is stated as fact.
2. **The `counter_check.md` format** (one entry per key fact: source re-read, contradiction search, verdict). Add K2 as an automatic check in `system/wdlib/checks.py`, with tests.
3. **Notes for A1** in `videos/001-nvidia/notes.json` (author `factcheck`, to `A1`).
   - Do not edit `facts.json`.
   - To close the loop on the pilot, play A1 in a clearly separate step after the fact-check is done: apply or refuse each note, write `counter_check` on each key fact, bump `facts.json` to v2 with `changes`.
4. **Run the checks:**
   - `wd-validate video videos/001-nvidia --gate 02 --write-evals`: K1 and K2;
   - K3: write the list of files read in the session in `counter_check.md`.
   Update the stage 02 Evaluation table if criteria change (D-28).

## Out of this session
- Stage 03 (plan), script and voice.
- Re-researching the story: new facts are suggested as notes, not added.

## Acceptance criteria (Franco)
- K1 100 % (every key fact has a verdict) and K2 100 %, measured by `wd-validate`.
- `dossier.md` never read (K3 = 0 reads, log in `counter_check.md`).
- Franco reads a one-image summary: verdicts and corrected facts. He settles any refused note and approves.
- `system/bin/wd-ci` passes; STATE updated; everything committed and pushed.

## Constraints
- French with Franco: one summary image or a short text (D-42). English system files.
- Budget 0 €.
- Never print or commit `RCLONE_CONFIG_WDDRIVE_*` values; check names only.
- `git pull --rebase` before each commit (parallel sessions write `docs/STATE.md`); do not touch the rclone sections of STATE.

## Deliver, then stop
- A working stage 02, `counter_check.md` and notes for 001-nvidia, facts v2.
- Updated STATE and a short self-critique.
- After Franco's explicit approval, open the 03 Plan & art direction session the same way.

## Session
Branch `claude/sharp-brown-6vnjf6` (continue on it).
