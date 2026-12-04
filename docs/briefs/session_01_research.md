# Session — Stage 01 Research (D-29)

## Read first
`CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-43 override everything; here above all D-13, D-28, D-37, D-38, D-42), `docs/system/overview.md`, `docs/system/stages/01-research.md` and `02-factcheck.md`, `docs/system/formats.md` (`facts.json`, `dossier.md`), `docs/system/evaluation.md` (R1–R5, rubric J-R), bible §8 (source rules), `system/skills/wd-research/SKILL.md` (stub), `system/schemas/facts.schema.json`, `system/bin/wd-validate`.

## Goal
Turn the `wd-research` stub into a working stage: logic, prompts, tools and checks that build `facts.json` + `dossier.md` from Franco's brief, with every figure traceable and every calculation in code.

## Where we are (2026-12-04)
- Design approved and cleaned up; schemas and `wd-validate` exist (R1, R2 blocking checks coded); `wd-research` is a stub.
- Measured reachable 2026-12-04: SEC EDGAR (+ full-text search, declared User-Agent), XBRL companyfacts, FRED public CSV, ECB FX, CourtListener, archive.org availability. FRED JSON API needs a key. Drive transfer by rclone still blocked (test 2: TOKEN variable holds only the access token).
- Visual style validated (Lamp default, D-43); not needed here.
- Pilot subject still pending (D-13): Franco gives it, or a test subject is used.

## Do first, and why
Ask Franco (in French, short, D-42) for the pilot subject or permission to use a test company. Why: the stage is designed and tested on a real case.

## In this session
1. Stage logic in `system/skills/wd-research/SKILL.md`: steps, source priority (primary first), what goes into `facts.json` vs `dossier.md`, `central_question` (D-38) answered or `unknown`.
2. Small fetch helpers (EDGAR, XBRL, FRED CSV, CourtListener) in `system/wdlib/` with a declared generic User-Agent; source copies hashed (sha256).
3. `calc/F*.py` pattern and R2 re-run check.
4. Run it once on the pilot or test subject; validate with `wd-validate video`; score R1, R2, R5 (judge J-R).
5. Update the stage card's Evaluation table if criteria change (D-28).

## Out of this session
Stage 02 fact-check logic (its own session); Drive sync (test 2); voice, picture.

## Acceptance criteria (Franco)
- One real `facts.json` + `dossier.md` pass `wd-validate`; R1 and R2 at 100 %; J-R ≥ 3.5.
- Franco reads the dossier and approves it.
- STATE updated, all committed and pushed; `system/bin/wd-ci` passes.

## Constraints
French with Franco, one summary image or short text (D-42). English system files. Budget 0 €. Never write a secret into the repo; never print `RCLONE_CONFIG_WDDRIVE_*` values. `git pull --rebase` before each commit; do not touch the rclone sections of STATE.

## Deliver, then stop
Working stage 01, one tested dossier, updated STATE, short self-critique. After Franco's explicit approval, open the 02 Fact-check session the same way.
