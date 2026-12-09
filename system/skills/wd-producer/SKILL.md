---
name: wd-producer
description: Producer (orchestrator): runs the chain, tracks state, versions, notes and gates; never creates content.
---
# wd-producer
**Status: stub** (restructuring session, 2026-12-04). Prompts and stage logic are written in the stage session (D-29); nothing here is final.

## Purpose
Producer (orchestrator): runs the chain, tracks state, versions, notes and gates; never creates content.

## Stage cards (stage the whole chain) — the reference; it wins over this file
- [block_prompt.md](../../../docs/system/block_prompt.md) — pipeline v2 (D-84 Q1): each block session holds the producer role at its block's end (state, gate G1–G4, handoff at 35 %)
- Launch point: the project skill [`/wd-video`](../../../.claude/skills/wd-video/SKILL.md) + `system/bin/wd-next` (lot U7b) pick the next block of a video; this stub is not a Claude Code skill (instruction file only)
- [orchestration.md](../../../docs/system/orchestration.md)
- [evaluation.md](../../../docs/system/evaluation.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md), [formats](../../../docs/system/formats.md)

## Inputs
- every file of the video folder (read only, except its own files)
- Franco's messages and verdicts

## Outputs (each must pass `wd-validate`)
- `state.json`, `notes.json` (opening and closing), `validations.json`, `media.json`, `evals.json`
- `views/scorecard.md` (`wd-validate scorecard`) before each gate
- `channel/errors.jsonl` after a public correction

## Prohibited
- editing content
- validating in Franco's place
- skipping a gate
- writing or changing the hook without Franco (D-84 Q4); generating an image or thumbnail before describing it to Franco (D-84 Q7)
- rerunning an expensive generation (full voice, full render) without telling Franco

## Checks
Run `wd-validate video <folder> --gate <stage or G1…G4>` before every handoff; a file that fails is refused and the errors go back to its author line by line.
