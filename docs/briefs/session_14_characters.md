# Session 14 — characters base v3 (D-90, D-91)

Channel session with Franco, phase 2 of the v3 redesign; first of three (characters → animation → sound, D-91). Talk to him **in French**. System files in English, short.

## Goal
A new character base that replaces the old cast (rig v3, coded puppets): the **cheapest set-up that still animates well**, understandable, not perfect. Used from video 003.

## Decided
- Drawings come from an **image generator, described first**: Franco OKs each description before any generation (D-91, D-84 Q7).
- Drawings are **cut into layers** and animated in Remotion, like the 4 s `Perso4s` test (`system/remotion/src/videos/002/Perso4s.tsx`: body plate + head on a neck pivot, eyes/brows/mouth redrawn as vectors, breathing, blink, silent talk). That test worked far better than the coded puppets (Franco, 2026-12-13).
- Real people may speak invented lines freely (D-91).
- Do not change files 002 still uses (`docs/system/`, `system/` validators, 002's Remotion compositions). Build in new paths: `system/remotion/src/characters/`, `channel/characters/`, `docs/v3/channel/characters.md`.

## Read first (only these)
`docs/v3/overview.md`, `docs/v3/sessions.md`, this brief, `Perso4s.tsx`, the commit "002: animation test of B12.03" (3 versions, Franco's pick), `docs/references/crayon_capital_anthropic_visuals.md` (skim), `docs/system/stages/04-casting.md` (skim: what the old cast needed).

## Steps
1. `bash docs/v3/setup.sh`. Test which generators work here **today** and date the result: Cloudflare Workers AI `flux-1-schnell` (worked 2026-12-07, rejects `seed`), Gemini image models via `generativelanguage.googleapis.com` (connected; model and free quota unverified). Key test: can the same character come out consistently (front, three-quarter, a few poses) from one description or a reference image?
2. Propose to Franco, in French, one page: the drawing style (sharp, bright); the base set (recurring roles, e.g. founder, investor, executive, employee, journalist, extras, plus the recipe for a real person in a given video); the layer plan (which parts move: head, eyes, brows, mouth shapes, arms?); the views needed; the cost per new character in minutes and API calls.
3. After his OK on the descriptions: generate 2–3 characters, cut them into layers (script, not by hand), animate a 4–6 s test each (talk, react, walk-in or gesture), render, show him; score 1–5 + one sentence.
4. Write the result: `channel/characters/README.md` + `characters.json` (id, role, description/prompt, layers, views), layers on Drive (+ `media.json`-style record), licences in `channel/licences.json`, and the card `docs/v3/channel/characters.md` (≤ 700 words: how to make a new character in a video, steps, time, what to ask Franco). Block B's card (`docs/v3/blocks/B.md`) then points to it.

## Rules
One round of questions at a time (≤ 4, interactive question tool). Handoff at 50 % of context: overwrite `docs/v3/HANDOVER_characters.md` (≤ 600 words). `git pull --rebase` before each commit; push to `claude/zealous-hopper-deag6z`; `system/bin/wd-ci` green. Ends with Franco's explicit approval; then the animation session (session 15) is briefed.
