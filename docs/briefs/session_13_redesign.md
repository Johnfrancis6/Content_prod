# Session 13 — system redesign v3 (D-90)

You redesign the Whose Dime production system with Franco. Talk to him **in French**. System files stay in English, short.

## Read first (only these)
1. `docs/DECISIONS.md` row **D-90** (Franco's plan and answers; it overrides older rows where they conflict).
2. `docs/STATE.md`, `docs/system/overview.md`, `docs/system/block_prompt.md` (the system you replace).
3. Skim, don't study: stage cards `docs/system/stages/`, `docs/system/evaluation.md`, `docs/system/bible.en.md` (≈ 22,000 words today across rules files).
4. Evidence of what went wrong on 002: `videos/002-anthropic/HANDOVER.md` (top), `docs/references/` (Crayon Capital analysis, transcript, visuals), the 3-version animation test `system/remotion/src/videos/002/LossTest.tsx` and `Perso4s.tsx` (cut-out of a drawing works far better than coded puppets).

## Constraints
- **002 is still in production on the current system (G3 pending).** Do not change files that 002's sessions read (`docs/system/`, `block_prompt.md`, `.claude/skills/wd-video/`, `system/` validators used by 002) until 002 is published. Build v3 in **`docs/v3/`** (and new code paths); switch over at video 003. `system/bin/wd-ci` stays green.
- `git pull --rebase` before every commit; push to `claude/zealous-hopper-deag6z`.
- Handoff at **50 %** of context (D-90).

## Phase 1 — cost (do this first, then show Franco)
1. Measure where 002's cost went (sessions, commits, notes per block; session list via `list_sessions`). One table.
2. **Instructions ≤ 3,000 words read per session**: one short card per block (`docs/v3/blocks/A.md` … ) with: goal, inputs, outputs, steps, done-when, what to ask Franco. Every rule written once; no history, no rationale. Bible and DECISIONS become look-up references.
3. **Evaluation ≈ 10 criteria** (keep the ones that caught real errors: facts, length, hook, sound levels…); no separate judge; Franco's 1–5 score + one sentence at each of his 4 validations.
4. **Reviews**: independent fact-check kept; Braintrust once, on the script before the animatic.
5. **Sessions**: one active session per video; handover file **overwritten**, never appended, ≤ 600 words; setup steps (npm, rclone, pip) as one script, proposed as the environment's setup script.
6. Target **≤ 12 sessions per video**; write how it is counted.

## Phase 2 — architecture (design with Franco, D-90 lists it)
Block A → research HTML file for Franco in French (narrated story, colour-coded parts, key facts, events, quotes, today, overall view) + summary → **Franco validates**. Block B → synopsis + characters → **Franco validates** → Franco writes scenes in French (inspiration) → agent adapts into the English script → Braintrust once → voice → animatic → **Franco validates script + animatic**. Dedicated sessions with Franco: characters (replace the old cast; drawn, layered cut-out characters; cheapest set-up that animates well), animation (camera, flexible timing, speed), sound (research studio practice first; Franco brings sounds; propose → he accepts or refuses → lessons file). Picture → mix → **Franco validates final cut + packaging**. Images: sharp, bright unless a scene needs dark; generators allowed (describe first; key images = prompt + folder + file name for Franco). Real people may speak invented lines (D-90); propose to Franco, without imposing, simple safeguards (no invented facts or accusations, an "Illustration" flag).

## Output
`docs/v3/` (overview with one diagram, block cards, evaluation, session rules), a short summary for Franco in French, and the list of questions only he can answer. Ask them with the interactive question tool, at most 4 at a time.
