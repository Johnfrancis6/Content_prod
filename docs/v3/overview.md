# Whose Dime production system v3 — overview (D-90)

> **Superseded from video 014 (D-155, 2026-12-31)** by `docs/v4/overview.md`. Kept for videos 001 to 013.

Status: **v3.2** (2026-12-20, D-102–D-108: generated images, copy what works, weekly program `docs/v3/weekly.md`, two tracks, lighter sound). v3.1 (D-97 "packaging first") still holds. Applies from video 004; 003 finishes on v3.

## The channel
Faceless English YouTube channel. Each video (16:9; length follows the story, no upper limit, may go beyond 30 min, D-94) tells the documented story of what one company lived through: failures, successes, money. Each video has its own central question. Franco is the showrunner: agents propose and build, he decides.

## The pipeline
```
Sunday (docs/v3/weekly.md): trends + demand + 6 ideas packaged, 5 thumbnail ideas each
      ◆ P   Franco picks/reorders the ideas: title + thumbnail per idea (D-102, D-104)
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
**The agent writes the hook** in the script from proven patterns of high-performing videos (D-103, D-104), so it delivers the chosen title's promise within 30 s; Franco retouches it at V3. Packaging, hook, script structure and re-hooks draw on the weekly research (`docs/v3/weekly.md`); each idea is on the **light** or **full** track (D-104). Franco is asked at **P and V1–V4** and at the stops named in a block card. Everything else uses the cards' defaults.

## Rules (each written once, here)
1. **Language**: French for everything Franco reads or writes (story file, summaries, questions, review packs); English for the video and system files.
2. **Facts serve the story, they never block it** (D-91). (a) New facts can be added **at any block** to refine the story or make it more gripping: research them, add them to `facts.json`, run a quick independent check of those facts only; V1 is not reopened. (b) Dramatized details (setting, gestures, mood, invented dialogue, a plausible scene that shows what the facts say) are free and are not fact-checked. (c) What the video **states as true** (money, figures, dates, who did what, real quotes) traces to `facts.json` and gets the full check; details that do not change the story get no extra pass (D-97); the fact-checker never reads the researcher's reasoning.
3. **Real people** may speak invented lines freely, like Crayon Capital (D-90, D-91: no extra safeguard). The facts the video states as facts still follow rule 2.
4. **Images** (D-102): **clear and sharp** (gate: `wd-image check`, ≥ 1920×1080 backgrounds, ≥ 1280×720 thumbnails after upscale, blur score ≥ 110), bright unless a scene needs dark. **Thumbnails (Franco in Gemini, D-133) and complex images/scenes are generated** (image model), then only retouched (crop, text, colour, compositing); characters stay sticker-style in code (from 005 base 2.0, look `sticker2`, D-114); sets illustrated, detailed and sharp (D-113). Generation: `wd-image gen` (Cloudflare FLUX.2 [dev], ≈ 5 images/day on the free allocation, measured 2026-12-20); beyond that, Franco generates in the Gemini app from the agent's prompt + folder + file name, and the agent runs `wd-image import`.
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
CLAUDE.md (≈ 320) + this file (≈ 830) + `sessions.md` (≈ 400) + one block card (≤ 700) + HANDOVER (≤ 600) ≈ 2,850.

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
