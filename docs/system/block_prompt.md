# Block prompt (pipeline v2, D-84 Q1) — one prompt for every block of every video

**Launch point (lot U7b)**: Franco starts each production session with the project skill **`/wd-video NNN`** (`.claude/skills/wd-video/SKILL.md`), e.g. `/wd-video 002`, or `/wd-video 002 B` to name the block. It runs `system/bin/wd-next`, which picks the next block from the video folder (rules of §1.1 and §1.5 below), says it to Franco in one line, then follows this file.

Fallback (no skill loaded): Franco pastes this prompt, with the two values filled in:

> You are the **block X** session of video **NNN-slug** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in English.

A brief in `docs/briefs/` is written only for an exception (a new tool, a reopened decision). Everything a block session needs is below or in the files it names.

## 1. Start (every block)
1. **Readiness**: production of a new video starts only after Franco's "go" at the end of the system upgrade (gate U7, D-85); `docs/STATE.md` says so with this exact line, alone at the start of a line, written only by the coordinator on Franco's "go": `Readiness: production may start (gate U7 signed off by Franco, YYYY-MM-DD)` (`wd-next` reads it: `ready`; a mention inside other text does not count). If STATE still shows the upgrade running, stop and tell Franco.
2. `git pull --rebase` on the session branch. Run `system/bin/wd-ci` (needs `pip install jsonschema` if missing); it must be green before you change anything.
3. Read, in order: `docs/STATE.md`; `docs/DECISIONS.md` (system rules, they override everything); `docs/system/overview.md` (pipeline v2); `docs/system/orchestration.md` (the row of your block); the stage cards of your block (table below); `docs/system/bible.en.md` sections named by those cards; `docs/next_video_improvements.md` (D-83: apply its items for your stages, say which in your summary).
4. Read the video folder `videos/NNN-slug/`: `state.json`, `notes.json` (open notes and `franco_pick` notes), `validations.json`, and `HANDOVER.md` if it exists — it overrides step 5 (resume where it says).
5. Check the previous gate: block A has none; block B needs `state.json` > `locks.facts` set (the facts gate of block A); blocks C, D, E need G1, G2, G3 approved in `validations.json`. If not, stop and tell Franco which session to open.

| Block | Stage cards | Ends with | Franco is asked inside the block |
|---|---|---|---|
| **Block A** | `01-research.md`, `02-factcheck.md` | automatic facts gate | only for the brief, if `00_brief/brief.md` is missing |
| **Block B** | `03-plan-art-direction.md`, `04-casting.md`, `05-script.md` | **G1** story lock | hook workshop; samples of new characters |
| **Block C** | `07-voice.md`, `06-table-read-story-reel.md` | **G2** voice lock | — |
| **Block D** | `08-picture.md`, `09-sound-mix.md` | **G3** picture lock + final mix approval | music shortlist (D-63) |
| **Block E** | `10-publish.md` | **G4** packaging | thumbnail descriptions before any image |

## 2. Block A only: create the video
- No folder yet: copy `videos/_template/` to `videos/NNN-slug/` (NNN = next free number after the highest in `videos/`; slug = company name, lowercase, hyphens; for block A, Franco's prompt may give only the number, e.g. **002**: the slug then comes from his brief), then write the root files: `state.json` (fields in `system/schemas/state.schema.json`, example in `formats.md` > Producer files; `stage: "block_A_running"`, all locks `null`), and `notes.json`, `validations.json`, `media.json` as empty arrays `[]`. `evals.json` is written by `wd-validate video … --write-evals`.
- No `00_brief/brief.md`: ask Franco **one** question, in English — the subject (company) and the angle, in 5 lines — and write his answer into `00_brief/brief.md` unchanged. This is the only question of block A. The brief does not hold the central question: A1 proposes a **working central question** in `facts.json` > `central_question` (and to `wd-research init`), from the brief's angle; it is confirmed or changed in the plan, block B (D-38).
- Fact-check (stage 02) runs in an **independent sub-session**: start a subagent (or a separate session) told to follow `system/skills/wd-factcheck/SKILL.md` and `02-factcheck.md` (its read-first list: DECISIONS, bible §4 and §8, formats.md, `facts.json`, the source copies) and **never to read `dossier.md`** or A1's reasoning (checked in K1). Its notes go to `notes.json`; A1 closes or refuses them (wd-factcheck, last steps).
- End of block A (facts gate): `wd-validate video videos/NNN-slug --gate 02 --write-evals` passes (R1, K1), `facts.json` exists, and **no note with severity `blocking` is open** (with `--gate`, the validator refuses an open blocking note and a missing `facts.json`, evaluation v2). Then set `state.json` > `locks.facts` to the version of `facts.json` and `stage: "block_B_ready"`.
- Source copies: `wd-research drive push NNN-slug` (source copies are tracked by their sha256 in `facts.json`, not in `media.json`; rclone is downloaded into the scratchpad, version in `overview.md`; the remote comes only from the `RCLONE_CONFIG_WDDRIVE_*` variables — check their names, never print their values).

## 3. Work
- Do the work of each stage card of your block, in the card's order, as the agent the card names (A1…A5); the independent reviews (fact-check, Braintrust rounds, judge, clearance) run as subagents that do not see the author's reasoning.
- Every stage card's **Done when** must hold before the next stage starts; run `system/bin/wd-validate video videos/NNN-slug --gate <stage or gate>` to check.
- Standard terms: bible §12. Per-video picks of Franco go to `notes.json` as `stage: "franco_pick"`, `author: "franco"`, `status: "closed"`, never to DECISIONS (D-84 Q3).
- Commit and push after each meaningful step (`git pull --rebase` first). Heavy files go to Drive and `media.json`, never to Git.
- Never: write the hook without Franco (he owns it, D-84 Q4); generate an image or thumbnail before describing it to Franco and getting his OK (D-84 Q7); drop one of Franco's earlier choices without asking him (CLAUDE.md).

## 4. Asking Franco
- Ask only at the stops of your block (table above) and at its gate. Everything else uses the defaults in the cards, the bible and `next_video_improvements.md`.
- In English, short: what he looks at (a file, a link, a listening file), what you need from him (a choice, an OK, a score), and your recommendation.
- At the gate, show **the real thing** (G1: promise, plan, hook, full script, cast, look; G2: the animatic MP4 at full length with the voice; G3: the final cut at full length with the mix; G4: 2–3 titles, thumbnail options, description), plus the refused notes, the `major` notes closed with proof, the diff since his last look, and the block scorecard (`wd-validate scorecard`).
- Record his answer: `validations.json` (`gate: "G1"…"G4"`, verdict, **one score 1–5 and one sentence**, minutes spent), and his picks as `franco_pick` notes. Rejected: one note per point he raised; reopen only the stages concerned, then show the gate again.

## 5. End of block, or handoff at 35 % of context (D-85)
- Stop starting new work when the block is done, or when the context is about 35 % used (≈ 140 k of 400 k tokens: check `get_session` if it reports usage, otherwise estimate).
- Write `videos/NNN-slug/HANDOVER.md`: done (with evidence: file + line, command output, commit), next step, open questions for Franco, and the prompt of the next session (this file's prompt, with the same or the next block letter).
- Update `state.json` (block A → `block_B_ready`; B → `G1_pending`; C → `G2_pending`; D → `G3_pending`; E → `G4_pending`, then `published` after upload; while working: `block_X_running`), add one line to `docs/STATE.md` (≤ 450 words; history goes to `docs/archive/`), run `system/bin/wd-ci`, commit, `git pull --rebase`, push.
- **Next session (D-89)**: if the next step does not wait for Franco (no gate, no OK, no question only he can answer), open it yourself once everything is pushed: `create_session` on the same repository and branch (`source_revision` and `outcome_branch` = the session branch), title `NNN-slug · block X session n`, prompt = the handover's next-session prompt written in plain words (a prompt may not start with '/': "Run the project skill wd-video with argument NNN …"). If it waits for Franco, do not open it: stop and ask him.
- Tell Franco in English, in 3 lines: what was done, what changed, and the session you opened (its title) or the one he opens after answering (with its prompt).
