# Session — Restructuring: repository and system skeleton

## Read first
`CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-38; they override everything — note D-37/D-38: the channel tells companies' lived stories, each video has its own central question, no "who paid?" tagline), `docs/system/overview.md`, `docs/system/formats.md`, `docs/system/orchestration.md`, `docs/system/evaluation.md`, then the ten stage cards in `docs/system/stages/`. History only if needed: `docs/cleanup/register.md`, `docs/archive/`.

## Goal
Turn the cleaned design into a repository skeleton that the stage sessions can fill in, one stage at a time, without restructuring again. The skeleton must give the build sessions:
- validated file contracts;
- empty but wired skill folders;
- the evaluation plumbing (D-28, D-34).

## Where we are (2026-12-04)
- Design approved (D-26) and cleaned up: the living reference is `docs/system/` plus `docs/bible.md`.
- Nothing is built.
- A parallel session may be running probe T2 (rclone) and writing `docs/STATE.md`: run `git pull --rebase` before each commit, and do not touch its rclone sections.
- The pilot subject is still pending (D-13).
- The visual style session (D-32) comes after this one.

## Do first, and why
Write the JSON Schemas for every format in `formats.md` (`system/schemas/*.schema.json`), and check each example in `formats.md` against its schema. Why: the schemas are the contracts between agents (principle 4); everything else plugs into them.

## In this session
1. **Folder skeleton** as in `formats.md` → Tree: `system/`, `channel/`, `videos/_template/`. Add a short README in each folder giving its owner.
2. **Schemas and a validator CLI** (`wd-validate`, Python 3 standard library + `jsonschema`, already installed, measured 2026-12-04). It runs: schema checks, the `script.md` → `script.json` converter rules, the automatic fact check (S1), and the blocking criteria of the stage cards. Write unit tests that use the `formats.md` examples.
3. **Evaluation plumbing**:
   - the `evals.json` writer;
   - the scorecard generator (`views/scorecard.md`);
   - the judge-rubric files (J-R, J-P, J-S, J-V, J-U) as text the `wd-judge` session will load.
4. **Skill stubs** `system/skills/wd-*/SKILL.md` (producer, research, factcheck, script, production, sound, braintrust, publish, judge, validate). Each holds: purpose, a link to its stage card, inputs and outputs, prohibitions. There is no prompt engineering yet; that is done in the stage sessions.
5. **Channel files**, created empty or seeded: `licences.json` (seeded from the overview's third-party table), `fingerprints.jsonl`, `errors.jsonl`, `lexicon.tsv`, `narrator/narrator.json`.
6. **CI check**: a script that the producer, and later a hook, can run; it validates every JSON file in `videos/` and `channel/`.

## Out of this session (record as open points in STATE)
- Stage logic and prompts (one session per stage, from 01 Research).
- The visual style (style session, D-32); Remotion components; the Colab notebook.
- Probes T1, T2 and T3; the pilot subject.
- Reusing anything from old systems (D-27).

## Acceptance criteria (checked by Franco)
- Every format in `formats.md` has a schema, and every example in `formats.md` passes it. The validator's tests pass and their output is shown.
- `videos/_template/` validates when empty, and fails with a clear message on one broken example of each kind.
- The scorecard generator produces the `evaluation.md` layout from a sample `evals.json`.
- Each skill stub is ≤ 40 lines and links to its stage card. No stage logic is invented.
- STATE is updated (log line, next step); everything is committed and pushed.

## Constraints
- Talk to Franco in French. System files are in English.
- Budget 0 € except the paid ElevenLabs plan.
- Cloud container: 4 CPU, no GPU, temporary. Commit and push to the session branch after each meaningful change.
- Never write a secret into the repo.

## Deliver, then stop
Deliver the skeleton, the schemas, the validator with its tests, the evaluation plumbing, the stubs, an updated STATE, and a short self-critique. Ask Franco to approve. After his explicit approval, open the **visual style session** (D-32) with `create_session` on this repo and branch. Use a brief in this same format, also written to `docs/archive/briefs/session_visual_style.md`.
