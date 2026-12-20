# Whose Dime production system v3 — overview (D-90)

Status: **v3.1** (2026-12-18, D-97 "packaging first"). Applies from video 004; 003 finishes on v3.

## The channel
Faceless English YouTube channel. Each video (16:9; length follows the story, no upper limit, may go beyond 30 min, D-94) tells the documented story of what one company lived through: failures, successes, money. Each video has its own central question. Franco is the showrunner: agents propose and build, he decides.

## The pipeline
```
Franco: subject + angle (5 lines) + demand check (block A card)
[P] Packaging: 10–30 titles by category + 2–3 thumbnails (described)
      ◆ P   Franco picks 1 title + 1 thumbnail, built as an image right away (D-101; no package = drop or re-angle)
[A] Research (on the chosen promise) ──► fact-check (independent) ──► story file (HTML, French) + summary
      ◆ V1  Franco validates the research
[B] Synopsis + characters (from the channel base)
      ◆ V2  Franco validates synopsis + characters
      ✎ Franco writes the scenes in French (inspiration)
[C] Script (English, adapted from his scenes) ──► fact-check of the text ──► Braintrust (once)
      ──► voice ──► animatic (full length, with voice)
      ◆ V3  Franco validates script + animatic
[D] Picture ──► sound plan (Franco accepts/refuses) ──► mix ──► packaging
      ◆ V4  Franco validates final cut + packaging ──► publish
```
The **hook is Franco's first scene**: the agent adapts it so it delivers the chosen title's promise within 30 s and says what it changed (D-91, D-97). Franco is asked at **P and V1–V4** and at the stops named in a block card. Everything else uses the cards' defaults.

## Rules (each written once, here)
1. **Language**: French for everything Franco reads or writes (story file, summaries, questions, review packs); English for the video and system files.
2. **Facts serve the story, they never block it** (D-91). (a) New facts can be added **at any block** to refine the story or make it more gripping: research them, add them to `facts.json`, run a quick independent check of those facts only; V1 is not reopened. (b) Dramatized details (setting, gestures, mood, invented dialogue, a plausible scene that shows what the facts say) are free and are not fact-checked. (c) What the video **states as true** (money, figures, dates, who did what, real quotes) traces to `facts.json` and gets the full check; details that do not change the story get no extra pass (D-97); the fact-checker never reads the researcher's reasoning.
3. **Real people** may speak invented lines freely, like Crayon Capital (D-90, D-91: no extra safeguard). The facts the video states as facts still follow rule 2.
4. **Images**: sharp and bright unless a scene needs dark. Generators allowed: describe first; backgrounds and simple supports by API; for a key image give Franco the prompt, the folder and the file name. If the API fails, ask Franco.
5. **Franco's picks for one video** go to `videos/<id>/notes.json` (`stage: "franco_pick"`); system rules go to `docs/DECISIONS.md`.
6. **Files**: text and code in Git; heavy files on Drive (rclone, `RCLONE_CONFIG_WDDRIVE_*`, never print values), linked by `media.json`.
7. **Third-party content** (model, sound, music, font, image): source + licence in `channel/licences.json`.
8. **Franco's creative input**: he adds playful illustrations, animations, expressions and sounds and gives his point of view; the agent translates it to fit the content and context, and says what it adapted (D-94).
9. **Never**: drop one of Franco's choices without asking; claim a tool works without testing it here (date it).

## Where things are
| Need | File |
|---|---|
| Session rules (start, handover, count) | `docs/v3/sessions.md` |
| Your block | `docs/v3/blocks/A.md` … `D.md` |
| Criteria | `docs/v3/evaluation.md` |
| Look-up only (search, never read whole) | `docs/system/bible.en.md`, `docs/DECISIONS.md`, `docs/system/formats.md` |
| Where we are | `videos/<id>/HANDOVER.md` |

## Reading budget at start (≤ 3,000 words)
CLAUDE.md (≈ 320) + this file (≈ 750) + `sessions.md` (≈ 400) + one block card (≤ 700) + HANDOVER (≤ 600) ≈ 2,770.

## Session budget per video (target ≤ 12 for ≈ 15 min; longer videos: re-measure on 003)
| Block | Sessions |
|---|---|
| P + A | 1–2 (packaging in A's first session) |
| B | 1 |
| C | 4 (script + reviews · voice · animatic ×2) |
| D | 4 (picture ×2 · sound + mix · packaging + publish) |
| Reserve | 1 |
How a session is counted: `sessions.md`.

## Channel sessions with Franco (phase 2, before 003, not counted per video)
In this order (D-91): **Characters** (done, D-92: "sticker" style drawn in code, card `docs/v3/channel/characters.md`) → **Animation** (done, D-93: card `docs/v3/channel/animation.md`) → **Sound** (done, D-94: Franco brings the sounds and the voices, the agent spots and mixes; card `docs/v3/channel/sound.md`).
