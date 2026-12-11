# Whose Dime channel bible — v2.3 (2026-12-08; living document, D-20)
**Single source (D-84 Q13).** This English bible is the only channel bible: there is no French version and no French summary. The former French bible v1.7 is archived in `docs/archive/bible_fr_v1.7.md`; every one of its rules is carried here (trace: `docs/upgrade/U1_bible_trace.md`). `system/bible.en.md` is an exact copy, checked by `wd-ci`. Franco's decisions (`docs/DECISIONS.md`) override this file.
**Principle (D-20)**: the bible sets the **rules** (sources, prohibitions, YouTube policy, narrator). Its lists and banks are **starting points**, not templates: style, components and wording change from one video to the next, following the story, and the bible is adjusted over time.
Tags: **[decided]** by Franco · **[starting point]** kept and adjusted over time (D-20) · **[to define]** on a coming video. Standard production terms are used throughout (glossary §12).

## 1. Mission
- **[decided D-37]** Documented stories of **what companies live through**: their failures, their successes and their financial growth. The channel is not limited to money flows; most stories are not told mainly through cash.
- **[decided D-38]** Each video has **its own central question**, chosen in the plan. "Who paid?" belongs to the channel name only; it is not a tagline in the content.
- **[decided]** 10–17 min (D-88, 2026-12-11: take the time to explain), 16:9, English. No Shorts for now.
- **[starting point]** Promise: "you will understand what this company really went through, and it will be true, with documents to prove it".
- **[starting point]** Audience: curious English speakers with no finance training. Every technical term is explained the first time it appears.

## 2. Visible human signature (YouTube judges the whole channel)
Why: YouTube judges the whole channel, and content that is "interchangeable from one video to the next" is not monetized. The signature is the channel's protection.
- Primary sources **shown on screen**, highlighted, at **[starting point] ≥ 3 moments** per video, and cited in the description.
- Graphics designed for each story: timelines, growth curves, org charts, market maps, money flows when the story calls for them.
- Structure, hook and mood palette vary from video to video (§5).
- Franco's choices are visible and dated: plan, script, audio and picture approvals are kept in the validation log (`validations.json`).

## 3. Narrator
- **[decided]** One generated, fixed voice: the channel's sound identity, distinct from every character voice.
- **[starting point]** Character: a curious, precise storyteller with dry humour, who is surprised along with the viewer and follows the money like an investigator follows a lead.
- **Never** (YouTube policy, problem F1):
  - investment advice, buy or sell calls, or return forecasts;
  - presenting himself as an expert, adviser, analyst or degree holder;
  - talking about his own life ("when I worked at…");
  - imitating a real person.
- **[starting point] Forbidden phrases** (the converter rejects them): "you should invest", "this stock will", "guaranteed", "as a financial expert", "smash that like button", "in today's video", "without further ado", "buckle up".
- The forbidden-phrase list is a starting list, enriched by ear.
- **[to define]** Signature phrases: at most 3, each used at most once per video, chosen by ear.
- **Delivery**: a performance guide kept by the sound agent (A4), built by ear from the reference tones (§7).

## 4. Writing
- **Write for the ear**: the video must make sense without the picture. One figure per sentence, made concrete ("enough to pay every teacher in Ohio for a year").
- **[to define]** Sentence length and figure budget per video. Speaking rate: **[decided D-56]** narrator at 160 words per minute (set by A4, D-52).
- **Hook** (first 30–40 s; a **cold open** when it starts inside a scene): the **hook payoff** (inciting moment, the first surprising fact) before 15 s; full hook in ≤ 40 s; no greeting; a different hook type each video; it keeps the **promise** of the title and thumbnail (**packaging** = title + thumbnail + hook as one promise).
- **[decided D-84 Q4] Franco owns the hook, in every detail.** It is made in a **hook workshop** before any hook line is written or drawn: the team presents its intentions (concept, why it holds, second by second, match with the promise sentence, title and thumbnail) → Franco decides and retouches → only then writing and drawing (card 05). Starting defaults: contrast and open loop in the first 5 s, straight into the first event, no opening on a date.
- **[decided D-84 Q1] The promise sentence comes first**: one sentence written at the start of the plan; title, thumbnail and first 5 s derive from it (card 03).
- **[decided D-84 Q6] Title**: a **contrast** or a **bet** taken from the promise sentence (e.g. "nearly bankrupt → $215.9 billion", "lost its first bet, then kept betting"); never "X explained", "in N minutes" or another title that names the format. 2–3 titles proposed; Franco picks at G4 (card 10).
- **[decided D-84 Q7] Thumbnail**: **one conflict image** (the bet at stake or crossed out, a readable emotion on a cast character, ≤ 4 words set by code), readable at 320×180, telling the same promise as the title and the first 5 s. 2–3 options are **described to Franco in text before any generation**; nothing is generated without his OK. PU4 (independent judge) is shown to him before he picks. If YouTube Test & compare is available on the channel, two options are tested live after upload.
- **Re-hooks** (pattern interrupts): one every 60–90 s (a new question, a twist, a reveal, a change of point of view).
- **The central question** is set up in the hook as an **open loop**, fed by the re-hooks and resolved at the end (the **payoff**). The answer may be a surprise.
- **Dialogue** **[decided D-19]**: 10–25 % of running time, adjustable to the story. It is given to **archetypes** (the founder, the banker, the retiree whose pension fund paid…), carries no sourced figure, and every reconstructed scene is flagged on screen.
- **Real people** **[decided D-48]**:
  - the narrator may read their **documented quotes**, with a change of tone;
  - they may be **drawn** in the base style, without caricature, with a **light resemblance** taken from public traits of the era shown (hair style and colour, glasses, clothes, face shape, D-50), never an exaggerated feature or a mocking expression, always with a caption card (name super), and **act silently** in a documented situation;
  - they may **speak a line taken only from their own documented words** (the quote of a verified fact, trimmed without changing its meaning), in a **distinct voice that never imitates them**; the screen shows "Reconstruction — from <source>";
  - **never invented dialogue** for them, and no thoughts attributed to them: a thought bubble holds only their own documented words.
- **Uncertainty levels** **[decided]**: anything not established is always attributed. The wordings below are examples, not a mandatory bank (D-20).

| Level | Meaning | Example wording |
|---|---|---|
| Fact (`F`, verified) | Primary source, or two reference outlets | direct statement |
| Allegation (`F`, allegation) | Claimed by a party, not ruled on | "according to the lawsuit…", "the SEC alleged…", "prosecutors claimed…" |
| Colour A | Documented (court exhibit, sworn testimony) | "in an email later shown in court…" |
| Colour B | Reference press, anonymous sources | "people close to the deal told the Journal…" |
| Colour C | Rumour whose circulation is documented | "word on the Street was…", "the rumor in the trading pits…" |
| Colour D | Legend: denied or unsourced | "legend has it… except the paperwork tells a different story" |

## 5. Structure and variety
- **No template.** The structure grows out of each story's tension; A2 justifies the choice in `plan.md`.
- **[starting point] Devices** (tools to combine, not models to copy): chronological · in medias res · backwards from the collapse · follow one dollar · two camps face to face · investigation led by a question · countdown · an object that crosses the story · the point of view of a forgotten player (employee, customer, small shareholder).
- **Fingerprint** (`fingerprint.json`): hook type, main device, point of view, ending type, dominant palette, main music track, thumbnail pattern, title form. It is kept as a log so that A2 sees what was done and varies on purpose (YouTube judges the whole channel); there is **no blocking rule** on the last 4 videos (D-13).
- **[decided]** YouTube allows the same intro or outro on every video. **[starting point]** No fixed intro; a short end sound motif is enough.

## 6. Visual charter
- **[decided D-14]** **Mixed system**: Gemini images (made by hand by Franco) and Remotion code, mixed scene by scene with production, provided the quality is there (measured by `evaluation.md`, criterion PI6). Examples: a set as an image with an interface animated in code; an image used as the base of drawings animated in code; characters in code.
- **[decided D-10, D-11]** **Sticker** characters: cut-outs placed on backgrounds; a hand-drawn cartoon look, big round head, small dot eyes, scribbled documents. A white-bordered die-cut sticker look is rejected.
- **[decided D-30]** **Base style**:
  - `inputs/style/standing_reference_02.png`, with the proportions of cast v2 (head = 1; body 0.92 × 1.18; legs 0.64), preview `docs/previews/compare_cast_v2.png`;
  - D-11 traits are tools: very expressive eyebrows, dramatic lamp or warm-cone lighting, especially for backgrounds (preview `docs/previews/founder_v2.png`);
  - **[decided D-22]** the final look (build, style) is set by each video's art direction.
- References are for inspiration only, never copied: `inputs/style/sticker_reference_01.png` (inspired by Crayon Capital) and `standing_reference_02.png`. Never reuse another channel's characters, recurring sets, palette or packaging (Crayon Capital included).
- **[starting point]** Whose Dime's own markers: original characters cast for each video (D-15), no fixed troupe; **one accent colour reserved for figures** (counters, curves, highlights, flows); **the coin ("dime")** as a recurring object.
- **[decided D-32, D-41, D-43]** **Drawing grammar**: characters keep the clean cast v2 line (black `#141414`, 10 px, no wobble) in every direction; sets, panels and graphics use a slightly irregular hand line. **[decided D-53]** **Drawn objects** (sets, props, scribbled documents) are **slightly deformed** (perspective and proportions a little off, never enough to hurt reading), in a **polished, carefully finished artistic style**: clean finish, soft shading, no sloppy object. Mouths: smile, grin, o, flat, frown, talk. Brows: neutral, raised, worried, angry, skeptic. Poses: idle, point, shrug, hips, think. Characters stand on the set with a floor shadow. Component: `system/remotion/src/components/Character.tsx`. Each video makes its character sheets at casting (D-15). **[decided D-50]** Head shapes vary slightly from one character to the next; key characters must be **recognisable** at a glance (head shape, hair, clothes).
- **[decided D-43]** **Visual direction per video** (its **colour script**): one dedicated session per video, based on the script and the story, before production continues. Three starting **looks** (`docs/style/boards.md`): **A Lamp** (dark workshop, warm lamp cone, amber figures `#ffb627`), **B Daylight** (light grey-blue, orange figures `#e84a10`, always on a panel), **C Print** (sage and terracotta, offset fills, cobalt figures `#2c5bff`). **Default for now: Lamp.** The old cream-and-navy palette stays excluded.
- **[decided D-41]** **Type**: artistic hand-drawn fonts, for text only, OFL, embedded with `@fontsource`: Caveat Brush, Kalam (titles), Shantell Sans (titles, body, bubbles). **Speech and thought bubbles: white fill, black text.** **[decided D-54]** **Every text that shows speech** (bubbles, subtitles, hook sentences…) sits in a **slightly deformed, artistic bubble**, white fill, black text; a figure in it keeps the accent as an amber marker under the black text.
- **[decided D-84 Q9, Q10, Q12] Look v2 (from 002; 001 stays the reference)**, code `system/remotion/src/lib/look.ts` (`LOOK_V2_DEFAULT`): **Lamp floor** lifted, Lamp walls ≥ luma 58/255 before the night overlays, so a frame's median stays ≥ ~40/255 (measured on 001's opening: 33 → 45 minimum); brighter lamp cone, lighter vignette. **Narration bubble only in hook blocks and on lines marked `key: true`** in the script (D-55 amended); YouTube captions carry the rest. **Deformation pass** on the coded sets (fixed hand-made wobble, characters untouched, D-53); D-64 reopens only if not enough. **Shot vocabulary**: wide, two-shot, medium, over-the-shoulder, close-up; moves `push-in`, `pull-back`, `hold`, `drift`, `snap-zoom` (a reaction or an impact); **cut on action** (a cut lands on a character's action key), **hold on impact** (≥ 0.8 s after a scene's last line), **≥ 1 close-up per dialogue scene**, a cutting rate near 2× 001's 12 shots/min; no half character at a frame edge, no bubble under a card or out of frame (checked by `check_reel`, FR1).
- **[decided D-55, supersedes what follows]** **Hook on screen**: behind the voice, **animated scenes of the company** and its current moments of glory, following the narrator; **no full-screen narration text**, it may appear **at the bottom** without hiding the scenes. Franco takes the hook up again at stage 08. *History* — **[D-53, D-54]**: the bubble (D-54) opens in the middle of the screen from the centre, then **the sentence is written word by word, in time with the voice**. Original wording (D-53): each sentence of the hook appears **in the middle of the screen** and **unrolls from the centre** towards the edges while it is spoken, with a **light digital noise** while it spreads (component `system/remotion/src/components/HookReveal.tsx`). Figures in it keep the accent colour.
- **[decided, PI6]** **Readability**: contrast ≥ 3 for figures and graphics, ≥ 4.5 for body text (measured in `docs/style/boards.md`).
- Generated images:
  - no readable text (documents are scribbled, as in the reference);
  - no logo (the logos needed are **drawn in the channel's line and placed in code**, D-55, to identify the company, never to suggest a partnership);
  - no real person;
  - stickers are generated on a flat background for cut-out.
- **[decided D-84 Q11, U5] Characters on screen**: **3–4 named characters** carry the story, each with a **strong silhouette** (one silhouette mark: hair shape, colour block or prop, written in its cast look as `mark`). Each key character gets a **model sheet v3** (rig v3, `system/remotion/src/anim/ModelSheetV3.tsx`): turnaround (front, 3/4, profile, 3/4 back, back), silhouette test, the set light (Lamp / Daylight: shade on the far side, warm rim on the lamp side), 16 named expressions, hands ×1.3. **Franco validates the sheets before animation** (at G1); a reused character keeps its sheet.
- **Camera**: every move has a reason (emotion, reveal, context). Shot sizes and moves are chosen at the shot breakdown by production, from the intent of the beat. Hold after every impact. Flows (money, goods, people) always run the same screen direction within a video.
- **Real documents** (document **insert shots**): real primary documents (SEC filings, court exhibits, annual reports), captured, with the key passage highlighted in the accent colour and the source shown on screen.

## 7. Sound identity
- **[decided]** The fixed narrator, plus character voices cast for each video (D-15). All come from ElevenLabs samples (paid plan) and are generated by Qwen3-TTS.
- **[decided D-24]** No audition. For each character A4 writes a **voice brief**: gender, age, accent, timbre, pace, ElevenLabs search keywords, sample sentence. Franco finds the voice on ElevenLabs and makes the sample. The narrator has its own fixed library of tone clips.
- **[starting point]** Tones: `calm, tension, irony, reveal, hook, question`. The converter accepts only the list in force, which changes only in the bible.
- **[decided D-84 Q8]** **Sources**: music and sounds come from **YouTube Audio Library** ("attribution not required") **and Freesound CC0** (found through Openverse; the licence is read on the sound's own Freesound page), each file recorded in `channel/licences.json` with its source, licence and date (`channel/sound_sources.md`). The same music track is never the main one two videos in a row.
- **[decided D-84 Q8, U5] Channel sound kit first** (`channel/sound_kit.json`, files in Drive `channel/sound_kit/`): workshop room tone, office tone, night city, day birds, footsteps on wood, cloth, object set down, chair, cup, counter tick, stamp, paper, lamp buzz, riser + tape stop, **dime spin** and **dime fall**. A video reuses the kit before searching; a new sound is searched only for what the kit lacks, and a good new sound may join the kit.
- **The dime is the channel's sonic signature**: the dime spin / dime fall marks the bets and the resolution of the central question (it replaces the "falling coin" starting point); nothing else uses that sound.
- **Spotting by dramatic moment** (at the spotting session): 1–3 spot effects per scene, on the moments that carry the story (a door, a stamp, a cup set down in silence), never a sound on every gesture.
- **Ambience in every scene** (room tone or atmos, from the kit); a bed removed at a note is replaced in the same round, never left empty.
- **Music by scene turn**: 6–8 cues for a 10–12 min video (about one more per extra 2–3 min); a cue starts, stops or swells on a turn of the story (a bet, a verdict, a reveal), never as one bed under the whole video; it stops or swells at verdicts.
- **[decided D-86, replaces D-73 as a system rule]** **≤ 3 sounds at once** (spot effects, ambience and music counted together, the voice apart); D-73's "3 SFX types" stays 001's own choice.
- **2–4 voice-free moments ≥ 3 s** per video (with D-40 and D-53 below): ambience and the picture carry them.
- **[decided D-33]** A shortlist of 3–5 tracks is allowed from the story lock (V1/G1); placement and mixing come after picture lock.
- **[decided D-40]** **Moments of silence**: no voice, only the background sound (ambience, atmos) is heard; the picture carries the moment.
- **[decided D-53]** **Calm ambience breathers**: from time to time the script leaves short moments without voice where a light, calm ambient sound is heard (for example a journey, a short silence, arriving somewhere). They are marked in `script.md` (`> silence:` and `> sound:`) and mixed at stage 09. **[decided D-84 Q5]** From 002 on, the date card and the first calm breather come **after the first bet** (the first event that sets the stakes), never inside the hook; 001 stays as published.
- **[decided D-53, D-54]** **Hook digital noise**: it follows the writing (one light grain per word, plus a breath as the bubble opens); light, under the voice, never a trailer effect; synthesized by the channel or taken from a library listed in the licence register.
- **Levels**: voice around −16 LUFS; final mix −14 LUFS integrated, true peak < −1 dBTP. The mix is delivered as **stems** (dialogue, music, effects).

## 8. Source rules
- **Never from memory.** A fact exists only if it comes from a source read during research. "Unknown" is a valid result.
- **Hierarchy**:
  1. primary sources (SEC/EDGAR, annual reports, court records, official releases, regulator data);
  2. reference press;
  3. everything else, for context only.
- A paid source that was not read in full proves nothing.
- Every figure, name, date or quote shown or spoken links to an `F` or a `C`.
- Every calculation is done in code, and its formula is kept.
- The description lists every source cited.
- A published error is corrected publicly (pinned comment and description) and logged in `errors.jsonl`. Each logged error becomes a new trap rule.

## 9. Prohibited
1. A realistic generated image of a real person, executives included.
2. Caricature or imitation of a real person, **thumbnails included**.
3. Text, a logo or a figure inside a generated image (a drawn logo placed in code is allowed, D-55).
4. A fake document presented as real. A generated document is always scribbled and unreadable.
5. Financial advice, or a narrator presented as an expert.
6. A figure, name or date without a fact id.
7. Invented dialogue for a real person (D-48: only their own documented words, flagged on screen), or a voice that imitates them.
8. Reusing anything specific to Crayon Capital or another channel: characters, palette, catchphrases, packaging. Copying another channel's thumbnail or title. (The old rule "no structure, hook or thumbnail reused from the last 4 videos" is withdrawn, D-13.)
9. A press-article screenshot beyond a short, sourced quote.
10. A sound, track, font or voice that is not in the licence register.
11. Removing a watermark or provenance metadata by hand (Gemini, ElevenLabs).

## 10. AI disclosure
- Disclosure is required for realistic content showing an event that did not happen, or a real person. Both are excluded by §9.
- Sticker characters are not realistic and need no disclosure.
- **[decided D-79, confirmed D-84 Q15] The "altered or synthetic content" box stays unticked.** This is **Franco's choice**; A5 records it in `publish.json` (`ai_disclosure.reason` cites D-84 Q15) and never decides it. YouTube's help page (read 2026-12-08 through a web search summary, not re-read in full) says animated, non-realistic content needs no disclosure and that a label does not change reach or monetization. If a video ever contains photorealistic generated content, ask Franco again.
- The channel's About page explains how each video is made: documentary research, script, human validation, generated voices and images.

## 11. Method (D-23, studio practice)
- Franco is the **showrunner**; the orchestrator is the **producer**, who tracks.
- Heavy pre-production before anything is made: promise, plan, hook workshop, casting, colour script, sheets, then the **animatic** (story reel) on the final voice; the **table read** is optional.
- **[decided D-84 Q1] Pipeline v2**: 5 blocks A–E, 6–8 sessions, 4 gates where Franco watches, hears or reads the real thing and gives one score and one sentence: **G1 story lock** · **G2 voice lock** (full animatic with voice) · **G3 picture lock + final mix approval** · **G4 packaging** (`docs/system/overview.md`, `block_prompt.md`).
- **Braintrust** (house name for a **story notes session**): an independent critical read that describes problems without imposing fixes.
- Legal review (**clearance**) starts at the animatic, then a final check.
- Every note is tracked until it is closed (`notes.json`); picture is locked before sound.
- Every stage is evaluated (D-28: `evaluation.md`). Detail: `docs/system/` (overview, stage cards, evaluation); original research: `docs/archive/research_studio_practices.md`.

## 12. Glossary (standard terms, L5 §6)
New and edited text uses the standard term; the house name is kept only where noted.

| Standard term | Meaning here | Replaces / house name |
|---|---|---|
| **hook** / **cold open** | first 30–40 s; cold open when it starts inside a scene | the former French term (no longer used) |
| **hook payoff** / inciting moment | the first surprising fact, before 15 s | "tipping point" |
| **re-hook** / pattern interrupt | a mid-video hook every 60–90 s | "relaunch" |
| **central question**, **open loop**, **payoff** | the question carried to the end, and its answer | keep "central question" |
| **breather** / beat | a pause in the pacing (§7 calm ambience breathers) | "calm breath" |
| **beat** · **scene** · **sequence** | unit of story (script block B01.01) inside a scene inside a sequence | "block" |
| **animatic** | timed drawn version of the film with scratch voices | house name "story reel", kept |
| **table read** | the whole script read aloud with working voices | — |
| **story notes session** | independent critical read | house name "Braintrust", kept |
| **spotting session** / **cue sheet** | placing sound and music on picture | "spotting list" |
| **story lock · voice lock · picture lock · final mix approval · packaging** | Franco's gates in pipeline v2: G1 story lock · G2 voice lock · G3 picture lock + final mix approval · G4 packaging (001 used V1 · V2 · V3a · V3b) | — |
| **packaging** / **promise** | title + thumbnail + hook as one promise | — |
| **clearance** / legal review | rights and policy check before publishing | — |
| **lower third** / **name super** | a caption card naming a character or person | "name tag", "sticker" caption |
| **burned-in captions** / open captions | narration text drawn on the picture | "narration bubble" |
| **look** / **grade** | the visual treatment of a video (A Lamp, B Daylight, C Print) | house names kept |
| **colour script** | the sequence of looks across a video | — |
| **ambience (atmos)**, **room tone**, **music bed**, **stems** | background sound layers and the split mix (dialogue / music / effects) | — |
| **insert shot** / **B-roll** | a cut-in on a document or object | "document insert" |
| **CTR**, **impressions**, **average view duration**, **retention curve** | YouTube Analytics measures (day 7 and after) | "day-7 figures" |

## Bible log
- 2026-12-08 — v2.3 (session 12, U6): title from the promise, no format title (D-84 Q6, §4); thumbnail method (Q7, §4); AI box unticked as Franco's decision (Q15, §10).
- 2026-12-08 — v2.2 (session 12, U5): §6 characters on screen (Q11, model sheet v3); §7 sound sources (Q8), channel sound kit (approved at gate U5, D-86), ≤ 3 sounds at once (D-86), dime signature, spotting by dramatic moment, ambience in every scene, music by scene turn, voice-free moments.
- 2026-12-08 — v2.1 (lot U2): hook workshop, Franco owns the hook (D-84 Q4, §4); promise sentence first (Q1, §4); date card and breather after the first bet from 002 (Q5, §7); pipeline v2 with gates G1–G4 (Q1, §11).
- 2026-12-08 — v2.0: English bible becomes the single source (D-84 Q13); every rule of the French v1.7 merged (trace `docs/upgrade/U1_bible_trace.md`); glossary §12 (L5 §6); speaking rate 160 wpm (D-56) recorded in §4.
- 2026-12-08 — look v2 (D-84 Q9, Q10, Q12): Lamp floor, narration bubble hook + key lines, deformation pass, shot vocabulary (§6).
- 2026-12-05 — v1.7: needed logos drawn and placed in code; hook as animated company scenes, narration text only at the bottom (D-55, §6, §9).
- 2026-12-05 — v1.6: every text that shows speech in a slightly deformed bubble, white fill, black text; hook written word by word with the voice, digital grain per word; rate judged too fast (D-54, §6, §7).
- 2026-12-05 — v1.5: hook in the centre of the screen with light digital noise, slightly deformed objects in a polished style, calm ambience breathers (D-53, §6, §7).
- 2026-12-05 — v1.4: varied head shapes, recognisable key characters, light resemblance of real people without caricature (D-50, §4, §6).
- 2026-12-05 — v1.3: real people drawn without caricature, silent or speaking only their own documented words, voice never imitated, scene flagged (D-48, §4, §9.7).
- 2026-12-04 — v1.2: what companies live through, not only cash (D-37); central question per video, "who paid?" removed from content (D-38); accent colour for figures.
- 2026-12-04 — v1.1 (cleanup): starting-point tag (D-20); base style D-30; style session D-32; music shortlist D-33; English version created.
- 2026-12-04 — v1: casting per video (D-15, D-24), mixed system (D-14), lists are starting points (D-20), studio method (D-23).
