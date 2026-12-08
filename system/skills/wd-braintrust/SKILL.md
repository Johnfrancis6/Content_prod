---
name: wd-braintrust
description: Braintrust: peer review of the plan (round 1, stage 03) and of the story reel + table read (round 2, stage 06). Describes problems, never fixes them. Separate session.
---
# wd-braintrust
**Status: round 1 working** (stage 03 session, 2026-12-05, first run on 001-nvidia). Round 2 is written at the stage 06 session. The stage cards win over this file.

## Read first
- Stage cards [03-plan-art-direction.md](../../../docs/system/stages/03-plan-art-direction.md), [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md).
- [DECISIONS](../../../docs/DECISIONS.md), [bible](../../bible.en.md) §1–§6, [formats](../../../docs/system/formats.md) > `notes.json`, rubrics J-P and J-S in `docs/archive/rubrics_v1/` (as lenses, not to score).

## Purpose
Pixar-style peer review (P3): people who did not write the plan say where a viewer will be lost, bored, misled or unconvinced, and why they think it happens. The authors decide what to do.

## Inputs
- Round 1: `02_story/plan.md`, `02_story/colour_script.json`, `03_cast/cast.json` > `story`, and `facts.json` (only to check that a beat is supported; never to add facts).
- Round 2: story reel v2 and the table read.
- **Not** the authors' session, reasoning or the dossier's prose.

## Round 1 logic
Read the plan as a viewer with no finance background, then as a sceptical fact-minded viewer. For each lens, look for the problem, not the fix:
1. **Promise ↔ delivery**: does the title/thumbnail idea promise something the sections do not show, or overstate a fact (an attributed claim stated flatly)?
2. **Hook**: is there a tipping point before 15 s, a question by 40 s, a concrete stake (J-P anchors)?
3. **Pull**: for each section, would a viewer have a reason to stay for the next? Where are two sections in a row without a question? Where is the figure density too high for the ear (more than one figure per sentence is a script problem; more than ~6 figures in 60–90 s is a plan problem)?
4. **Truth risk**: interpretation presented as cause, allegation as fact, contested figure as exact, a reconstructed scene that could be mistaken for a real person or a real event.
5. **Device and point of view**: does the device serve the central question, or is it decoration? Does the recurring character stay consistent?
6. **Picture**: a section the picture cannot carry (no place, no document, no graphic), a colour arc that contradicts the mood, a picture that needs something bible §9 forbids.
7. **Ending**: is the central question answered, and does the end hold without events outside the cut-off?

## Outputs (each must pass `wd-validate`)
Notes in `notes.json`, one per problem, ids continuing the file's numbering:
`{"id": "N00nn", "stage": "braintrust_1", "author": "braintrust", "to": "A2" | "A3", "target": "S04" | "plan.md > Promise", "severity": "major" | "minor", "problem": "…", "effect": "…", "suspected_cause": "…", "status": "open"}`
- **problem**: what is on the page (quote the section id or the line).
- **effect**: what happens to the viewer, as concretely as possible ("lost at 4:00", "believes Nvidia caused X").
- **suspected_cause**: why the plan produces it. A cause, never a solution.
- At least 3 notes; `major` when the effect hits the central question, the truth or a whole section; `minor` otherwise.

## Prohibited
- imposing a solution ("move S05 before S04" is a solution; "S05's stake arrives after its figures" is a cause)
- `blocking` notes (only `major` or `minor`, P3)
- adding facts or researching
- editing `plan.md`, `colour_script.json` or `cast.json`

## Then (authors, not the Braintrust)
A2 and A3 close each note with a resolution and a proof (`evidence`: the plan diff or version), or refuse it with a `reason`. Refused notes go to Franco at G1 story lock (V1 for 001).

## Checks
Not a row since evaluation v2 (ex P4, T3r retired, D-84 Q2): the notes loop is closed before each gate (`--gate` refuses open blocking notes).

## Lessons from 001-nvidia (2026-12-05)
- On the pilot, round 1 ran in the same session as the authors, with only the files above re-read: independence was by discipline, not by separation. Run round 2 in a separate session.
