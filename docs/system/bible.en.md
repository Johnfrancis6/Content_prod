# Whose Dime channel bible — v3.2 (2026-12-20; rules in force)
**Reference, look up only.** The rules in force from D-90 (system v3) to D-111 (v3.2), in one place. Franco's decisions (`docs/DECISIONS.md`) override this file; the working detail lives in the v3 cards (`docs/v3/`). `system/bible.en.md` is an exact copy, checked by `wd-ci`. Lists marked **[starting point]** are adjusted over time (D-20). Older versions: Git history and `docs/archive/` (log at the end).

## 1. Mission
- Documented stories of **what one company lived through**: failures, successes, money (D-37). Each video has **its own central question** (D-38).
- English, 16:9. **Length follows the story** (D-94); default **≈ 20 min or less** (D-104). 2–3 Shorts cut from each long video, linking to it (D-97).
- Audience: curious English speakers with no finance training. Every technical term is explained the first time.
- Franco is the showrunner: agents propose and build, he decides (D-90). The agent **proposes improvements often** (D-108).

## 2. What makes a video perform (D-97, D-103)
- **Packaging first**: title + thumbnail are chosen before research; an idea that cannot be packaged is dropped or re-angled. Packaging = title + thumbnail + hook as one promise; the first 30 s deliver it.
- **Draw on what already works**: every week and every video, research the best-performing videos on the subject (`wd-yt outliers`, `docs/v3/weekly.md`). **Free to copy**: subject, angle, story structure and beat order, hook pattern, re-hooks, title formula, thumbnail composition and idea, pacing, length, recurring formats, what comments ask for. **Never copied as such**: their files (footage, drawings, thumbnails, music, voice), their script text beyond short quotes, their named characters, logo and branding. Each copied idea lists its source video and **the changes that make the difference**: our characters, our facts, our angle, our voice.
- **Titles**: no banned formula; the Sunday research decides which formulas work (D-106). 10–30 titles written by category (search terms, curiosity, number/stakes, contrast).
- **Thumbnails**: **generated**, 3 variants per idea, Franco picks on images; the agent only retouches (crop, text, colour, compositing) (D-102). One face or object, 2–3 words, readable at 160 px. Franco's thumbnail ideas are suggestions for the prompts.
- **Visible human signature** (YouTube judges the whole channel): our own sticker characters, story-specific graphics, primary sources shown on screen and in the description, Franco's dated choices (`validations.json`).

## 3. Narrator and voices
- **Two main voices** (D-111 amended, replaces D-99's intermediate voice): the fixed **narrator**, who alone narrates and explains, and a **female voice** that says **only female characters' lines**; no dialogue between them. Male characters' lines are said **by the narrator in a slightly lower tone**, so the change is heard. Characters do not speak on screen. From 2026-W52 Character.AI; 004 keeps D-99.
- Narrator character: a curious, precise storyteller with dry humour, surprised along with the viewer; follows the story's tone, never rigid; a little dynamic, never trailer or news anchor (D-94, D-96). Franco brings the voices and the narrator's tone clips.
- **Never** (YouTube policy): investment advice, buy or sell calls, return forecasts; presenting himself as an expert, adviser or analyst; talking about his own life; imitating a real person's voice.
- **[starting point] Forbidden phrases** (the converter rejects them): "you should invest", "this stock will", "guaranteed", "as a financial expert", "smash that like button", "in today's video", "without further ado", "buckle up".
- Speaking rate: 160–170 wpm (D-56, D-96).

## 4. Writing
- **Teach, don't list** (D-111): playful and explanatory; the viewer **learns** how and why things work (one mechanism at a time, shown with a picture), never a string of facts. Franco works closely with the script writer.
- **Write for the ear**: the video makes sense without the picture. One figure per sentence, made concrete.
- **Hook**: **written by the agent** from proven patterns, Franco retouches (D-104); it keeps the title's promise within 30 s; no greeting; the hook payoff (first surprising fact) early.
- **Re-hooks** every 60–90 s (a new question, a twist, a reveal); the central question is an **open loop** resolved at the end (payoff).
- **Shown, not talked** (D-100): characters do things in the world (walk, build, sign, lose, carry); narration calm and a little playful; the story cut into **phases** (one idea, ≈ 4–20 s each), each animated apart before assembly.
- **Real people** (D-90, D-91, D-106): they may act and be given invented lines (through the intermediate voice) without extra flag; **caricature allowed**, thumbnails included (exaggerate known traits), never humiliating or defamatory. What the video **states as true** (money, figures, dates, who did what, real quotes) traces to `facts.json`.
- **Uncertainty**: anything not established is attributed ("according to the lawsuit…", "people close to the deal told the Journal…", "legend has it… except the paperwork says…").

## 5. Picture
- **Style** (D-113, from 005): the **sticker** characters (D-92), **retouched** from Franco's reference screenshots (shapes only), on **illustrated, detailed, sharp hand-drawn sets** (a little **cartoon-like**, **slightly distorted by hand** (crooked shapes and perspective, nothing ruler-straight): clean sharp outlines, clear shapes with defined edges, **vivid, saturated flat colours** with light shading, no blur or watercolour bleeding; everyday details); every picture **intuitive**: the place and the situation read at a glance. Crayon Capital is inspiration only.
- **Characters**: the **sticker** base (D-92: round head, dark outline, flat fills, stick limbs); from 005 **retouched, base 2.0** (D-114, look `sticker2`: big round white eyes with pupils, crisp black outline, small hands); 003–004 keep base 1.2; always **drawn in code** (`system/remotion/src/characters/`). Reused across videos; a new one is described, then drawn after Franco's OK; the agent may generate caricature **reference images** first (D-102). Card: `docs/v3/channel/characters.md`.
- **Generated images** (D-100, D-102): backgrounds, complex scenes and thumbnails are generated in the channel style (from 005: illustrated, detailed, sharp hand-drawn sets, D-113; never blurry, never realistic); then only retouched. Every image **clear and sharp** (`wd-image` gate). The agent generates through Cloudflare FLUX.2 (`wd-image`); beyond the daily allocation, Franco generates in the Gemini app from the agent's prompts.
- **Real company logos** allowed to identify the company, never suggesting a partnership (D-106). Text in a generated image: checked letter by letter, or set by retouching.
- **Animation** (D-93): shot grammar (wide, medium, close, insert, two-shot; push-in, pan/follow, whip pan between places, rare shake), shots 2.5–6 s, hold 0.6–1 s after an impact, 30 fps characters, characters stay bright in dark scenes; 2D acting, **3D toon** or hand-drawn backgrounds per phase (D-100). Card: `docs/v3/channel/animation.md`.
- **Few text screens** (D-111): ideas and figures are carried by **illustrations**; on-screen text is a few words at most, never a page.
- Readability: contrast ≥ 3 for figures and graphics, ≥ 4.5 for body text. Real documents shown as insert shots, key passage highlighted, source on screen.

## 6. Sound (D-94, D-98, D-105)
- **Music**: 1–2 **channel tracks** brought by Franco, reused in every video; cut on reveals and impacts.
- **Effects and ambiences**: found and placed **by the agent**: recorded sounds only (never code-made), CC0 or equivalent, licence read on the sound's own record. Light sound: a few necessary effects, playful ones on playful moments. Franco hears it at V4.
- Mix: −14 LUFS integrated, true peak ≤ −1 dBTP, voice ducking; stems kept. Card: `docs/v3/channel/sound.md`.
- **[starting point]** Tones: `calm, tension, irony, reveal, hook, question`. The converter accepts only the list in force, which changes only in the bible.

## 7. Facts and sources
- **Facts serve the story, they never block it** (D-91). Never from memory: a stated fact comes from a source read during research; "unknown" is a valid result.
- Hierarchy: primary sources (filings, annual reports, court records, official releases) → reference press → the rest for context only.
- Full check on money, dates, who did what, quotes; no extra pass on details that do not change the story (D-97). Dramatized details (setting, gestures, mood, invented lines) are free.
- Every calculation in code, formula kept. The description lists the sources. A published error is corrected publicly and logged in `errors.jsonl`.

## 8. Prohibited
1. A **realistic** (photographic) generated image of a real person.
2. Financial advice, or a narrator presented as an expert.
3. A figure, date or quote **stated as true** without a source (`facts.json`).
4. A fake document presented as real.
5. Copying another channel's **files** (footage, drawings, thumbnails, music, voice), script text beyond short quotes, or their named characters, logo and branding (§2).
6. Humiliating or defamatory caricature; a logo used to suggest a partnership.
7. A press-article screenshot beyond a short, sourced quote.
8. A sound, track, font, image, model or voice that is not in `channel/licences.json`.
9. Removing a watermark or provenance metadata (Gemini SynthID, ElevenLabs).

## 9. AI disclosure
- Required for realistic content showing an event that did not happen, or a realistic real person: both excluded by §8.
- The "altered or synthetic content" box stays unticked: **Franco's choice** (D-79, D-84 Q15), recorded in `publish.json`; if a video ever contains photorealistic generated content, ask him again.
- The About page explains how each video is made: documentary research, script, human validation, generated voices and images.

## 10. Languages (D-107)
English first, with a **French audio track on every video** from 2026-W52 (D-111; YouTube multi-language audio, same two voices in French, after a French voice test); **YouTube auto-dubbing on for the other languages**. Other languages later; path: `research_notes/languages_fr.md`.

## 11. Glossary
| Term | Meaning here |
|---|---|
| hook / cold open | first ≈ 30 s; cold open when it starts inside a scene |
| re-hook | a mid-video hook every 60–90 s |
| central question, open loop, payoff | the question carried to the end, and its answer |
| phase | one idea of the story, ≈ 4–20 s, animated apart (D-100) |
| packaging / promise | title + thumbnail + hook as one promise |
| outlier | a video whose views ÷ its channel's median (last 30 long uploads) is ≥ 2 |
| light / full track | the two production paths (D-104) |
| animatic | timed drawn version of the film with the voice |
| Braintrust | independent critical read of the script (full track) |
| stems | the split mix (voice / music / effects) |
| CTR, impressions, retention curve | YouTube Analytics measures |

## Bible log
- 2026-12-21 — D-114: sticker retouched = base 2.0 from 005 (big white eyes with pupils, crisp outline); sets D1–D3 kept as reference.
- 2026-12-21 — D-113: back to the sticker characters (retouch from Franco's refs) on illustrated, sharp, detailed sets; D-112 vector world and ink characters dropped.
- 2026-12-21 — D-112: new channel style from 005 — hybrid (clean vector world + hand-drawn ink characters + marker notes), faster with gags; palette provisional.
- 2026-12-21 — D-111: narrator explains alone + female voice for women's lines (no duo), teach don't list, few text screens, French audio track.
- 2026-12-20 — **v3.2** (system session v3.2, D-108): rewritten to the rules in force (D-90 → D-108); superseded rules removed: dialogue 10–25 % (D-94), no invented lines for real people (D-91), no caricature (D-106), no logos except in code (D-106), banned title formulas and thumbnails described before generation (D-102, D-106), no Shorts (D-97), 10–17 min (D-94, D-104), 6–8 music cues, ambience in every scene, channel sound kit and dime signature (D-94, D-98, D-105), hook workshop (D-104), "never reuse another channel's packaging" (D-103), v2 looks Lamp/Daylight/Print and cast v2 (D-92), pipeline v2 gates G1–G4 (D-90). Previous text: `git show 6436738:docs/system/bible.en.md` (v2.3).
- 2026-12-08 — v2.0–v2.3: English bible single source (D-84); hook workshop, promise sentence, look v2, sound kit.
- 2026-12-04/05 — v1–v1.7: casting per video, mixed image system, starting points (D-20), real people without caricature (D-48, D-50), logos in code (D-55).
