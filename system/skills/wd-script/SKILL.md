---
name: wd-script
description: A2 Script (writer): plan with A3 (stage 03), story side of the cast (03, 04), and the master `script.md`, written for the ear (05).
---
# wd-script
**Status: stage 03, 04 and 05 parts working** (stage 03, 04 and 05 sessions, 2026-12-05, first runs on 001-nvidia). The stage cards win over this file.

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
2. **The story in three sentences** (D-39; Franco judges it at G1, T5r), each citing its facts. If it cannot be done, the plan has no spine yet: stop and send a note.
   Then **the promise sentence, first (D-84 Q1, card 03)**: one sentence, a contrast or a bet, opening the Promise section of `plan.md`; the title idea, thumbnail idea and first 5 s are derived from it (P8).
3. **The cut-off** (D-46 on 001): the latest `as_of` of the facts you will use, never after a date Franco excluded. Write it as `- Cut-off: YYYY-MM-DD — on screen: "…"`. Every cited fact must be dated on or before it (P1).
4. **Shape.** Pick the device from the story's tension, not from a list (bible §5 devices are starting points): write why in one or two sentences. Then hook type (tipping point < 15 s, full hook ≤ 40 s, no greeting), point of view, ending. A3 says at once what each choice costs on screen (characters, sets, coded graphics).
5. **Sections.** One list line per section, `- Snn · title [m:ss–m:ss] — relaunch: …`, contiguous from 0:00, none longer than 90 s, total 10–17 min (P1, D-88). The relaunch is what makes the viewer stay for the next section: a new question, a twist, a reveal, a change of point of view. Under each line, indented: `Beats` (with fact ids), `Dialogue` (which archetype), `Picture` (A3: Gemini / code / primary document), silences (D-40).
6. **Promise check.** Under the promise sentence: `- Title idea:`, `- Thumbnail idea:`, `- First 5 s:`, each derived from it, and what the viewer will understand. Check the sections deliver the promise (Franco's hook workshop, P3); if not, change the sections or, with a reason, the sentence.
7. **Planned fingerprint**: the 8 fields of `fingerprint.json` under `### Planned fingerprint` (P2).
8. **Cast needs → `03_cast/cast.json` > `story`** (draft): one entry per role with `tier` (`key` · `tertiary` · `extra`), estimated lines and tones (bible §7 list). Fictional roles: `real_person: false`, `speech: free` (extras `none`). **Real people (D-48)**: `real_person: true`, `speech: none` or `quotes_only` with `quote_facts` (verified, fact-checked quotes), `identified_by` (caption card + one documented attribute), `silent_scenes` (each a documented situation with its fact ids). A real person never enters an invented scene, even silent.
9. **Self-check**: `wd-validate video VIDEO` → P1 (with the facts check, ex P6), P5, P8 at 100 %. Then hand over to the Braintrust (round 1).
10. **Braintrust notes**: A2 (story) and A3 (picture) close each note with a proof (the plan diff) or refuse it with a reason. A refused note goes to Franco at G1.

## Stage 04 logic: acted dialogue and the story side of the cast (D-49)
1. **Turn narrated backstage beats into acted exchanges** between fictional characters: who is in the room, what each wants, two to eight short lines; the narrator steps out and comes back with the document. Write the gist and the speakers in `plan.md` under the section (no prose: stage 05).
2. **Acted lines carry no figure, date or real name**, never answer or explain a real person, never claim a scale or cause no fact gives. A real person speaks only a quote of their `quote_facts`; put a time cut between a real quote and fictional talk in the same room.
3. **Dialogue budget**: `### Dialogue budget` in `plan.md` (spoken words, one row per section: lines, words; quotes counted from `facts.json`); aim inside 10–25 % (D-19; on 001 near 20 %, D-49); S2 measures the script (ex P7).
4. **Recurring fictional roles** add scenes without adding voices (one pair at one counter across decades).
5. **`cast.json` > `story`**: update `lines` and `tones_used` from the budget; a new speaking role gets `tier` and `speech: free`; then a Braintrust round on the changed sections.

## Stage 05 logic: the master script, for the ear (with A3 and A4)
1. **Rate first (D-52).** Read the rate basis A4 set in `system/config/script_rules.json` (`wpm`, with its method and date). Word budget = (10–17 min − planned silences) × wpm (D-88); take the time the story needs to be understood (Franco, N0130 on 002), and stay ≥ 10 % under 17 min so a voice ±10 % off the basis stays inside. Never pick the rate yourself.
2. **One section at a time, in plan order.** For each plan section: one `## Snn · title` (same id and title as `plan.md`), then one `### Bnn.mm · context` block per place or moment. Every block carries `where`, `who` (everyone on screen, silent real people and extras included), `intent` (what the viewer should feel), `recon` (`yes` for any drawn scene with a real person or a fictional exchange), `hook`. A3 adds staging notes as `> beat Lnn.nn.nn: action`, `> show:` (cards, documents, graphics, with their fact ids) and `> sound:`. No shot, move or duration.
3. **Narrator lines**: one idea per sentence, at most one figure per sentence (S5), every sentence with a digit or number word cites its `[Fnnn]` (S1 blocks), each id in its own brackets (`[F023] [F024]`). Use the fact's `wording` for corrected, contested and allegation facts; attribute every telling that is a party's own ("as Nvidia tells it", "the company says"), and vary the wording so it stays audible. Explain each technical word the first time (bible §1). The central question is asked in the hook and answered at the end, with any interpretation said as one (D-46).
4. **Hook — Franco owns it (D-84 Q4)**: run the **hook workshop** of card 05 first (intentions in English: concept, why it holds, second by second, match with the promise sentence, title and thumbnail → Franco's OK and retouches, recorded as a `franco_pick` note) and only then write the hook lines exactly as agreed. The first line has tone `hook` and lands the hook payoff before 15 s; the `hook: yes` blocks end by 40 s (S3). From 002 on, the date card and the first calm breather come after the first bet, never in the hook (D-84 Q5).
5. **Relaunches**: flag the line that makes the viewer stay (`relaunch`), at least one every 60–90 s, usually the last line of a section (S4).
6. **Acted scenes (D-48, D-49)**: fictional characters only, ≤ 8 lines, ≤ 15 words a line, no figure, date, product name or real name, never a reply to a real person; after the scene the narrator says it is illustrated ("That scene is ours. The filing is not.") before the document, and never validates a fictional character as if real (N0041). Real people: a line is their quote (`quote_facts`), cut only at `…`, a long quote split at its `…` into two lines; a retrospective quote is a voice-over memory over a silent scene (N0030). Put a time cut between a real quote and fictional talk.
7. **Silences (D-40) and calm breaths (D-53)**: a block with `> silence: N`, a `> sound:` line and no spoken line; its seconds count. Leave a few at journeys, arrivals and pauses (2–4 s each). A block with lines may also end on a short `> silence:`. Mark the hook blocks for the centre reveal and its digital noise (`> show:` / `> sound:`).
   After inserting lines or blocks, re-point every `> beat Lnn.nn.nn` to the line it stages (they drifted once on 001, fixed in v4).
8. **Convert on every version**: `wd-validate convert VIDEO` (version +1 each time), then `wd-validate video VIDEO` for S2–S5. S2 inside 10–25 % (on 001 near 20 %, D-49).
9. **Ear proposals (A4)**: decide each one in `ear_proposals.json` (`accepted`, `accepted_modified` or `refused` with a note; `to_franco` after two rounds of disagreement). A refusal names the rule that wins (e.g. a computed share needs A1 and a calc script). Keep `line` pointing at the current line id.
10. **Braintrust (round 1b, full script)**: the Braintrust writes problem → effect → cause notes on the script (`stage: braintrust_1b`); A2 closes each with the script version as evidence, or refuses it with a reason (Franco at G1). Then convert again and rerun the checks.

## Rules that bite at stage 03
- Every figure or date in `plan.md` cites a fact (`[F045]`); amounts written as the fact's rounding (P1, bible §8).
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
- Stage 03: P1, P5, P8 lint (`wd-validate video`), P2 (information); P3 = Franco's hook workshop (D-84 Q4).
- Stage 05: S1 blocking (the converter refuses the file); S2–S5, S7 lint, non-blocking (`wd-validate video`, `script_eval.py`); story judged by Franco at G1 (T5r).

## Lessons from 001-nvidia (2026-12-05)
- A device that shows *who is scoring* (the bet ledger) keeps an interpretation visible without a disclaimer every minute.
- "Data center" revenue is not "AI" revenue: say what the filing measures.
- Writing the plan's numbers with their ids makes P1's facts check trivial; prose about the plan itself (gates, stages, versions) is not a figure.
- Session 03b (D-47, D-48): backstage rooms between the ledger entries made the plan livelier without new invented speech for real people. Before staging a real person, check that a fact documents the situation itself, not only the event around it (N0029); stage a retrospective quote as a voice-over memory, not inside the scene it describes (N0030).
- Stage 05 (script v1–v3): the plan's beats map cleanly onto blocks, but the plan's beat order can leave a term undefined for a minute (CUDA, N0042) or a quote after the rescue it explains (N0044): read each section for "what does the viewer need first", not only for the plan order. The device's own rule must hold in every score ("Bet four" was first scored as a win no document gives, N0043). Writing to 150 wpm would have made the script 25 % too long once Qwen was measured at ≈ 190 wpm: measure first. Then 05d: Franco chose 160 by ear (D-56), so v4 (2,079 words) ran 13 min 23 and v5 had to lose ≈ 380 words: write to the confirmed rate, not the first measure.
