# Brief — Whose Dime · Production agent (pipeline step 4) · Pipeline design session

Talk to Franco in French. Write files in English unless he asks otherwise.

## Your role
You design the **production stage** of an automated YouTube video pipeline: how annotated scripts and voice-overs become finished videos. In this session you **plan**, you do not build. You end by handing Franco (1) a construction plan split into focused build sessions and (2) step-by-step setup instructions.

Other agents write briefs for the other stages. A general agent will reconcile roles and merge everything into one construction plan. So be explicit about your stage's inputs, outputs and boundaries, and flag every overlap instead of resolving it alone.

## The project
**Whose Dime** is a faceless YouTube channel that tells corporate finance as stories, always answering "who paid?". It publishes long videos (10–12 min, 16:9) and Shorts (9:16), in English and French, narrated with Franco's cloned voice. Crayon Capital is a reference for pacing and variety only: never copy its characters, branding or visuals.

**Pipeline (6 stages):**
1. Research & fact-check → fact sheet with IDs (F1, F2…)
2. Writer → script where every claim cites a fact ID, with visual cues (`[FLOW: fund → target, $3B]`, `[DOC: 10-K p.47 highlighted]`) and sound intentions
3. Sound pass 1 → voice-over `.wav` + word-level timings, per language
4. **Production (you)**
5. Sound pass 2 → effects, music, mix on the locked picture
6. Second fact-check, QC, publishing

**Production receives:** annotated script, VO per language, word timings.
**Production delivers:** 1080p 16:9 long video, 9:16 Shorts, EN and FR versions, plus whatever sound pass 2 needs from you (define it: e.g. picture-locked render + scene/cue timeline).

## Goals (what "good" means)
1. **Documentary-grade, narrative quality**: each scene serves one intention; camera, colour and motion carry the story, not decoration.
2. **Consistency** across scenes, videos, languages and sessions: the same characters, palette, typography and visual grammar every time, even when a fresh session picks up the work.
3. **Originality the platform can see**: no template look. YouTube (policy reorganised July 2026) refuses monetisation for content "made with a template with little to no variation across videos" or "easily replicable at scale", and judges how content is produced. Variety must be **measured**, not hoped for.
4. **Zero factual drift on screen**: every number or name displayed traces back to a fact ID.
5. **Repeatable and resumable**: any step can be rerun or resumed from files alone, without the conversation's memory.

## Non-negotiables
- Never a realistic AI image of a real person (executives included). Characters are fictional archetypes or stylised.
- No text or numbers inside AI-generated images. All text and figures are rendered by code and linked to fact IDs.
- Original visual signature: money-flow graphics made for the channel, real source documents highlighted on screen, compositions that vary from video to video.
- Generated assets are created once, approved, then locked (file, prompt, model, seed, references, hash). Never silently regenerated.
- Pipeline state lives in files in the repository (and Drive for heavy renders), not in conversation memory.

## What earlier exploration established

### Measured — 2026-12-03, cloud container (4 CPU, 15 GB RAM, no GPU), by the brainstorming session
- **Remotion 4.0.548** runs with the preinstalled headless Chromium (`/opt/pw-browsers/chromium_headless_shell-1243/…/chrome-headless-shell`, passed via `--browser-executable`). Two scenes rendered at 1080p30:
  - 8 s documentary map scene (vector map, parallax, depth-of-field blur, clip-path era transition): 57 s.
  - 11 s dialogue scene (two characters, word-by-word speech bubbles): 26 s.
- Accurate maps: `d3-geo` + `world-atlas` (Natural Earth). AI-generated maps are geographically wrong; maps must be coded.
- Local fonts via `@fontsource/*` work offline at render time.
- ffmpeg has `ebur128`, `loudnorm`, `blackdetect`, `freezedetect`. Also available: Node 22, Python 3 with Pillow and numpy, ImageMagick. npm and pip registries are reachable.
- **Image generation:**
  - The Gemini API key lists `gemini-3-pro-image`, `gemini-3.1-flash-image`, `gemini-3.1-flash-lite-image` and `gemini-2.5-flash-image`, but every call returns 429 (free-tier quota limit 0).
  - Cloudflare Workers AI works through the connected account: `@cf/black-forest-labs/flux-2-dev` (multipart form), `flux-2-klein-4b/9b`, `flux-1-schnell`, `@cf/leonardo/lucid-origin`, `phoenix-1.0`. The daily free allocation was exhausted after four images at about 2K.
  - **No image generation is usable in volume today.**
- **Validated technique:** generate an illustration on flat magenta, convert ink density to alpha, recolour to the palette. This gave clean engraving-style cut-outs (ships) that sit naturally on paper textures.
- **Found by frame inspection:** in both test scenes, automatic frame extraction followed by visual review caught 3–6 defects per scene (label collisions, off-screen key element, transparent character, overlapping title) that were invisible in the code.

### Learned from research (principles to apply, not facts to re-verify)
- **Gated production, as in animation studios:** style bible → scene breakdown → animatic on the real VO (cheap, low-res) → style frames → full render → QC → language/format versions. No final asset before the animatic is approved.
- **QC in two tiers, as at Netflix:** first automatic checks (blocking), then human or judge review, with severity levels (blocker / major / minor).
- **Asset resolution comes from the scene's maximum zoom.** Blurry zooms in tests came from upscaled rasters.
- **Camera is data decided at breakdown:** shot size, simulated focal length, one motivated move at a time, holds after impacts, screen-direction continuity of money flows, eye trace across cuts, a colour script across the video.
- **Dialogue:**
  - Voice first. Acting beats, then lip-sync from sounds with 6–9 mouth shapes. The listener stays alive.
  - 180° rule with fixed character sides for a whole video.
  - The bubble tail aims at the mouth. Reading order runs left→right, top→bottom.
  - Bubbles condense to 6–8 words; the full text goes in separate subtitles. Repeating the narration verbatim on screen hurts comprehension (Mayer's redundancy principle).
  - Subtitles: ≤ 17 characters/s and about 42 characters/line (Netflix guides, other languages; EN/FR values not found).
  - Cut on emotion first (Murch). Use J/L cuts in exchanges.

### Explored, not locked (Franco to decide)
- **Style tested:** engraving ink on cream paper, navy ink (sepia for historical eras), **red reserved for money and debt** as the visual through-line. A red coin recurs across scenes. A "WHOSE DIME?" sting closes scenes.
- **Transition Franco liked as an idea:** colour spreading from a point across the map, with elements modernising as it passes, and object metamorphosis via a chain of intermediate generated images.

### Not verified (test before relying on it)
- Rhubarb Lip Sync (mouth shapes from audio).
- WhisperX (checking or producing timings, especially FR).
- OCR (Tesseract or EasyOCR) to compare on-screen numbers with the fact sheet.
- Flux image-to-image for character consistency and metamorphosis chains.
- A vision-model "art judge" with a fixed rubric.
- Render time and memory for a full 12-minute video.
- Remotion licence terms for Franco's situation.
- Whether the cloud container or Franco's own machine should render.

Earlier prototype code lived in a temporary container and is **not** available. Rebuild from this description.

## Your deliverables
1. **Questions first.** Before planning, ask Franco only what changes the design. Likely candidates (merge, drop or add as you judge):
   - image generation provider and access;
   - style lock;
   - number of human approval gates per video;
   - manual finishing (DaVinci, CapCut) or 100 % automated output;
   - Shorts strategy (recompose vs crop; muted viewing);
   - voices for multi-character dialogue with a single cloned voice;
   - who owns the scene file (writer or production);
   - where renders run.
2. **`PLAN.md` for the production stage:**
   - **Architecture:** sub-roles, for example art direction & breakdown / generation / assembly & visual QC. The earlier proposal was one dedicated skill with modes plus reference files; you may propose better.
   - **Interface contracts:** the input format you need, with the extra fields you request from upstream (per scene: intention, hero element, emotion, beats; per line: speaker, short bubble text, listener reaction; phoneme timings from sound), what you deliver, and the handoff to sound pass 2.
   - **The state and asset files** that make work resumable.
   - **The reusable component library:** money flow, cap table, highlighted document, counter, timeline, map, kinetic type, dialogue/bubbles, captions, camera rig, transitions. Plus how variety is enforced and measured across videos.
   - **QC design:** deterministic checks wired as blocking hooks (Claude Code hooks and/or pipeline scripts), artistic review by a reviewer separate from the creator, a severity report.
   - **Bilingual and Shorts versioning:** same animation, language-specific text, French overflow checks, 9:16 recomposition.
   - **Session breakdown table:** `# | goal | deliverable | acceptance criteria Franco can check without reading code | depends on | risk tested`. Early sessions test the least-proven links (image consistency and access, lip-sync, long render, automatic QC), not the easy parts.
3. **`SETUP.md` for Franco:** numbered, concrete steps in French to prepare the repository and environment for the build sessions. Cover:
   - folders for the production part (the repository will have a dedicated `sound/` subfolder owned by the sound agents; do not write there, only read from it);
   - secrets by environment-variable name, never values;
   - connectors (GitHub, Google Drive, Cloudflare, Gemini);
   - the environment setup script;
   - Drive structure for heavy files.
4. **`INTERFACES.md`, a short note for the general agent:** what production needs from each upstream stage, what it provides downstream, and every overlap or open conflict between roles.

## In this session
Questions, research and quick feasibility probes (allowed: label results as *measured* with date and method), the plan, the setup guide, the interface note.

## Out of this session
- Building the pipeline or the component library.
- Writing scripts, fact-checking, voice synthesis, sound design and mixing, publishing.
- Deciding other stages' internals: note what you need from them in `INTERFACES.md`.

## Constraints
- Cloud container with no GPU, ephemeral: anything worth keeping is pushed to GitHub or Drive.
- Franco follows from the Claude app. He checks results by watching videos and images, not by reading code.
- Keep measured, decided and assumed facts in separate lists everywhere. Recheck model names and API shapes in official docs before relying on them.

## Done when
Franco has answered your questions and you have delivered `PLAN.md`, `SETUP.md` and `INTERFACES.md` (in the repository if reachable, otherwise as files), plus a three-line summary of what he must do next. Then stop and wait for his approval.
