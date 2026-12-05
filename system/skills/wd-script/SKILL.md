---
name: wd-script
description: A2 Script (writer): plan with A3 (stage 03), story side of the cast (03, 04), and the master `script.md`, written for the ear (05).
---
# wd-script
**Status: stage 03 and 04 parts working** (stage 03 and 04 sessions, 2026-12-05, first runs on 001-nvidia). The stage 05 part is still a stub, written in their stage sessions (D-29). The stage cards win over this file.

## Read first
- Stage cards [03-plan-art-direction.md](../../../docs/system/stages/03-plan-art-direction.md), [04-casting.md](../../../docs/system/stages/04-casting.md), [05-script.md](../../../docs/system/stages/05-script.md).
- [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md) §1–§5 and §8–§9, [formats](../../../docs/system/formats.md) (`plan.md`, `cast.json`, `notes.json`).

## Purpose
Choose how the story is told before any prose, together with A3 from the first line (D-21), then write it for the ear.

## Inputs
- `01_research/facts.json` (the approved version only: run `wd-validate video VIDEO --gate 02` first; before gate 02, non-sensitive facts only) and `dossier.md`.
- Franco's brief and the central question (`facts.json` > `central_question`, set by Franco).
- `channel/fingerprints.jsonl` (to vary on purpose; no blocking rule, D-13).
- Later: `cast.json`, `ear_proposals.json`, `notes.json`.

## Stage 03 logic: the plan, with A3 (D-21)
A2 owns `plan.md` > Promise, Shape, Sections; A3 owns `plan.md` > Art direction and `colour_script.json`. They write **one plan together**, in this order, and each step may send the other back:
1. **Gate check.** `wd-validate video VIDEO --gate 02` passes. Read the key-fact verdicts: use the `wording` of `corrected` and `contested` facts; keep every `allegation` attributed.
2. **The story in three sentences** (S6, D-39), each citing its facts. If it cannot be done, the plan has no spine yet: stop and send a note.
3. **The cut-off** (D-46 on 001): the latest `as_of` of the facts you will use, never after a date Franco excluded. Write it as `- Cut-off: YYYY-MM-DD — on screen: "…"`. Every cited fact must be dated on or before it (P6).
4. **Shape.** Pick the device from the story's tension, not from a list (bible §5 devices are starting points): write why in one or two sentences. Then hook type (tipping point < 15 s, full hook ≤ 40 s, no greeting), point of view, ending. A3 says at once what each choice costs on screen (characters, sets, coded graphics).
5. **Sections.** One list line per section, `- Snn · title [m:ss–m:ss] — relaunch: …`, contiguous from 0:00, none longer than 90 s, total 10–12 min (P1). The relaunch is what makes the viewer stay for the next section: a new question, a twist, a reveal, a change of point of view. Under each line, indented: `Beats` (with fact ids), `Dialogue` (which archetype), `Picture` (A3: Gemini / code / primary document), silences (D-40).
6. **Promise last.** Title idea, thumbnail idea, what the viewer will understand. The promise must match what the sections deliver (J-U, J-P).
7. **Planned fingerprint**: the 8 fields of `fingerprint.json` under `### Planned fingerprint` (P2).
8. **Cast needs → `03_cast/cast.json` > `story`** (draft): one entry per role with `tier` (`key` · `tertiary` · `extra`), estimated lines and tones (bible §7 list). Fictional roles: `real_person: false`, `speech: free` (extras `none`). **Real people (D-48)**: `real_person: true`, `speech: none` or `quotes_only` with `quote_facts` (verified, fact-checked quotes), `identified_by` (caption card + one documented attribute), `silent_scenes` (each a documented situation with its fact ids). A real person never enters an invented scene, even silent.
9. **Self-check**: `wd-validate video VIDEO` → P1, P5, P6 at 100 %. Then hand over to the Braintrust (round 1).
10. **Braintrust notes**: A2 (story) and A3 (picture) close each note with a proof (the plan diff) or refuse it with a reason. A refused note goes to Franco at V1.

## Stage 04 logic: acted dialogue and the story side of the cast (D-49)
1. **Turn narrated backstage beats into acted exchanges** between fictional characters: who is in the room, what each wants, two to eight short lines; the narrator steps out and comes back with the document. Write the gist and the speakers in `plan.md` under the section (no prose: stage 05).
2. **Acted lines carry no figure, date or real name**, never answer or explain a real person, never claim a scale or cause no fact gives. A real person speaks only a quote of their `quote_facts`; put a time cut between a real quote and fictional talk in the same room.
3. **Dialogue budget**: `### Dialogue budget` in `plan.md` (spoken words, one row per section: lines, words; quotes counted from `facts.json`); P7 must sit inside 10–25 % (D-19), on 001 near 20 % (D-49).
4. **Recurring fictional roles** add scenes without adding voices (one pair at one counter across decades).
5. **`cast.json` > `story`**: update `lines` and `tones_used` from the budget; a new speaking role gets `tier` and `speech: free`; then a Braintrust round on the changed sections.

## Rules that bite at stage 03
- Every figure or date in `plan.md` cites a fact (`[F045]`); amounts written as the fact's rounding (P6, bible §8).
- What a fact does not say stays out: an interpretation is labelled as one in the plan and on screen (D-46 on 001: CUDA → AI).
- Dialogue share planned within D-19 (10–25 %); no sourced figure in an archetype's line.
- A missing fact is a note to A1, never research by A2.

## Outputs (each must pass `wd-validate`)
- `02_story/plan.md` (with A3), `03_cast/cast.json` > `story`
- Stage 05: `02_story/script.md`, converted by `wd-validate convert` (never edit `script.json`); the `decision` of each ear proposal

## Prohibited
- a number, name or date without `[Fnnn]`
- invented dialogue or attributed thoughts for a real person; a real person in an undocumented situation; a caricature or an exaggerated feature (D-48, D-50)
- more than 25 % dialogue (D-19)
- script prose at stage 03; shots, camera moves or durations in the script
- `[PAUSE]`, `[SFX]` or `[EMPHASIS]` tags
- financial advice, or a phrase from the bible's forbidden list
- reusing a structure, palette or character from another channel

## Checks
- Stage 03: P1, P5, P6 (auto, `wd-validate video`), P2 (information), P3 (judge J-P, separate session), P4 (Braintrust form).
- Stage 05: S1 blocking (the converter refuses the file).

## Lessons from 001-nvidia (2026-12-05)
- A device that shows *who is scoring* (the bet ledger) keeps an interpretation visible without a disclaimer every minute.
- "Data center" revenue is not "AI" revenue: say what the filing measures.
- Writing the plan's numbers with their ids makes P6 trivial; prose about the plan itself (gates, stages, versions) is not a figure.
- Session 03b (D-47, D-48): backstage rooms between the ledger entries made the plan livelier without new invented speech for real people. Before staging a real person, check that a fact documents the situation itself, not only the event around it (N0029); stage a retrospective quote as a voice-over memory, not inside the scene it describes (N0030).
