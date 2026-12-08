# Block prompt (pipeline v2, D-84 Q1) — one prompt for every block of every video

Franco starts each production session by pasting this prompt, with the two values filled in:

> You are the **block X** session of video **NNN-slug** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in French.

A brief in `docs/briefs/` is written only for an exception (a new tool, a reopened decision). Everything a block session needs is below or in the files it names.

## 1. Start (every block)
1. `git pull --rebase` on the session branch. Run `system/bin/wd-ci` (needs `pip install jsonschema` if missing); it must be green before you change anything.
2. Read, in order: `docs/STATE.md`; `docs/DECISIONS.md` (system rules, they override everything); `docs/system/overview.md` (pipeline v2); `docs/system/orchestration.md` (the row of your block); the stage cards of your block (table below); `docs/system/bible.en.md` sections named by those cards; `docs/next_video_improvements.md` (D-83: apply its items for your stages, say which in your summary).
3. Read the video folder `videos/NNN-slug/`: `state.json`, `notes.json` (open notes and `franco_pick` notes), `validations.json`, and `HANDOVER.md` if it exists — it overrides step 4 (resume where it says).
4. Check the previous gate is approved in `validations.json` (block A: no gate before; block B: `facts.json` locked by block A). If not, stop and tell Franco which session to open.

| Block | Stage cards | Ends with | Franco is asked inside the block |
|---|---|---|---|
| **Block A** | `01-research.md`, `02-factcheck.md` | automatic facts gate | only for the brief, if `00_brief/brief.md` is missing |
| **Block B** | `03-plan-art-direction.md`, `04-casting.md`, `05-script.md` | **G1** story lock | hook workshop; samples of new characters |
| **Block C** | `07-voice.md`, `06-table-read-story-reel.md` | **G2** voice lock | — |
| **Block D** | `08-picture.md`, `09-sound-mix.md` | **G3** picture lock + final mix approval | music shortlist (D-63) |
| **Block E** | `10-publish.md` | **G4** packaging | thumbnail descriptions before any image |

## 2. Block A only: create the video
- No folder yet: copy `videos/_template/` to `videos/NNN-slug/` (NNN = next free number after the highest in `videos/`; slug = company name, lowercase, hyphens), then write `state.json` with `stage: "block_A_running"`.
- No `00_brief/brief.md`: ask Franco **one** question, in French — the subject (company) and the angle, in 5 lines — and write his answer into `00_brief/brief.md` unchanged. This is the only question of block A.
- Fact-check (stage 02) runs in an **independent sub-session**: start a subagent (or a separate session) whose prompt gives it only `facts.json`, the source copies and `02-factcheck.md`, and forbids reading `dossier.md` (K3). Its notes go to `notes.json`; A1 closes or refuses them.
- Source copies: `wd-research drive push NNN-slug` (rclone is downloaded into the scratchpad; the remote comes only from the `RCLONE_CONFIG_WDDRIVE_*` variables — check their names, never print their values).

## 3. Work
- Do the work of each stage card of your block, in the card's order, as the agent the card names (A1…A5); the independent reviews (fact-check, Braintrust rounds, judge, clearance) run as subagents that do not see the author's reasoning.
- Every stage card's **Done when** must hold before the next stage starts; run `system/bin/wd-validate video videos/NNN-slug --gate <stage or gate>` to check.
- Standard terms: bible §12. Per-video picks of Franco go to `notes.json` as `stage: "franco_pick"`, `author: "franco"`, `status: "closed"`, never to DECISIONS (D-84 Q3).
- Commit and push after each meaningful step (`git pull --rebase` first). Heavy files go to Drive and `media.json`, never to Git.
- Never: write the hook without Franco (he owns it, D-84 Q4); generate an image or thumbnail before describing it to Franco and getting his OK (D-84 Q7); drop one of Franco's earlier choices without asking him (CLAUDE.md).

## 4. Asking Franco
- Ask only at the stops of your block (table above) and at its gate. Everything else uses the defaults in the cards, the bible and `next_video_improvements.md`.
- In French, short: what he looks at (a file, a link, a listening file), what you need from him (a choice, an OK, a score), and your recommendation.
- At the gate, show **the real thing** (G1: promise, plan, hook, full script, cast, look; G2: the animatic MP4 at full length with the voice; G3: the final cut at full length with the mix; G4: 2–3 titles, thumbnail options, description), plus the refused notes, the `major` notes closed with proof, the diff since his last look, and the block scorecard (`wd-validate scorecard`).
- Record his answer: `validations.json` (`gate: "G1"…"G4"`, verdict, **one score 1–5 and one sentence**, minutes spent), and his picks as `franco_pick` notes. Rejected: one note per point he raised; reopen only the stages concerned, then show the gate again.

## 5. End of block, or handoff at 35 % of context (D-85)
- Stop starting new work when the block is done, or when the context is about 35 % used (≈ 140 k of 400 k tokens: check `get_session` if it reports usage, otherwise estimate).
- Write `videos/NNN-slug/HANDOVER.md`: done (with evidence: file + line, command output, commit), next step, open questions for Franco, and the prompt of the next session (this file's prompt, with the same or the next block letter).
- Update `state.json` (`block_X_running` → `G1_pending`, `block_C_running`, … or `published`), add one line to `docs/STATE.md` (≤ 450 words; history goes to `docs/archive/`), run `system/bin/wd-ci`, commit, `git pull --rebase`, push.
- Tell Franco in French, in 3 lines: what was done, what changed, which session to open next (with its prompt).
