# Whose Dime channel bible — v1.7 (English, for agents)
Translation of `docs/bible.md`, which is Franco's version and **wins in any conflict**. Update this file whenever the French bible changes.
**Principle (D-20)**: the bible sets the **rules** (sources, prohibitions, YouTube policy, narrator). Its lists and banks are **starting points**, not templates: style, components and wording change from one video to the next, following the story.
Tags: **[decided]** by Franco · **[starting point]** kept and adjusted over time (D-20) · **[to define]** at the style session (D-32) or on the pilot.

## 1. Mission
- **[decided D-37]** Documented stories of **what companies live through**: their failures, their successes and their financial growth. The channel is not limited to money flows; most stories are not told mainly through cash.
- **[decided D-38]** Each video has **its own central question**, chosen in the plan. "Who paid?" belongs to the channel name only; it is not a tagline in the content.
- **[decided]** 10–12 min, 16:9, English. No Shorts for now.
- **[starting point]** Promise: "you will understand what this company really went through, and it will be true, with documents to prove it".
- **[starting point]** Audience: curious English speakers with no finance training. Every technical term is explained the first time it appears.

## 2. Visible human signature (YouTube judges the whole channel)
- Primary sources **shown on screen**, highlighted, at **[starting point] ≥ 3 moments** per video, and cited in the description.
- Graphics designed for each story: timelines, growth curves, org charts, market maps, money flows when the story calls for them.
- Structure, hook and mood palette vary from video to video (§5).
- Franco's dated validations: plan, script, audio, picture.

## 3. Narrator
- **[decided]** One generated, fixed voice: the channel's sound identity, distinct from every character voice.
- **[starting point]** Character: a curious, precise storyteller with dry humour, who is surprised along with the viewer and follows the money like an investigator.
- **Never** (YouTube policy):
  - investment advice, buy or sell calls, or return forecasts;
  - presenting himself as an expert, adviser, analyst or degree holder;
  - talking about his own life;
  - imitating a real person.
- **[starting point] Forbidden phrases** (the converter rejects them): "you should invest", "this stock will", "guaranteed", "as a financial expert", "smash that like button", "in today's video", "without further ado", "buckle up".
- **[to define]** Signature phrases: at most 3, each used at most once per video, chosen by ear on the pilot.

## 4. Writing
- **Write for the ear**: the video must make sense without the picture. One figure per sentence, made concrete ("enough to pay every teacher in Ohio for a year").
- **[to define on the pilot]** Sentence length, words per minute (measured on Qwen in English), figure budget per video.
- **Hook**: tipping point before 15 s; full hook in ≤ 40 s; no greeting; a different type each video; it keeps the promise of the title and thumbnail.
- **Relaunches**: one every 60–90 s (a new question, a twist, a reveal, a change of point of view).
- **The central question** is set up in the hook, fed by the relaunches and resolved at the end. The answer may be a surprise.
- **Dialogue** **[decided D-19]**: 10–25 % of running time. It is given to **archetypes** (the founder, the banker, the retiree whose pension fund paid…), carries no sourced figure, and every reconstructed scene is flagged on screen.
- **Real people** **[decided D-48]**:
  - the narrator may read their **documented quotes**, with a change of tone;
  - they may be **drawn** in the base style, without caricature, with a **light resemblance** taken from public traits of the era shown (hair style and colour, glasses, clothes, face shape, D-50), never an exaggerated feature or a mocking expression, always with a caption card (name), and **act silently** in a documented situation;
  - they may **speak a line taken only from their own documented words** (the quote of a verified fact, trimmed without changing its meaning), in a **distinct voice that never imitates them**; the screen shows "Reconstruction — from <source>";
  - **never invented dialogue** for them, and no thoughts attributed to them: a thought bubble holds only their own documented words.
- **Uncertainty levels** **[decided]**: anything not established is attributed. The wordings below are examples, not a mandatory bank.

| Level | Meaning | Example wording |
|---|---|---|
| Fact (`F`, verified) | Primary source, or two reference outlets | direct statement |
| Allegation (`F`, allegation) | Claimed by a party, not ruled on | "according to the lawsuit…", "the SEC alleged…" |
| Colour A | Documented (court exhibit, sworn testimony) | "in an email later shown in court…" |
| Colour B | Reference press, anonymous sources | "people close to the deal told the Journal…" |
| Colour C | Rumour whose circulation is documented | "word on the Street was…" |
| Colour D | Legend: denied or unsourced | "legend has it… except the paperwork tells a different story" |

## 5. Structure and variety
- **No template.** The structure grows out of each story's tension; A2 justifies the choice in `plan.md`.
- **[starting point] Devices** (to combine, not to copy): chronological · in medias res · backwards from the collapse · follow one dollar · two camps face to face · investigation led by a question · countdown · an object that crosses the story · the point of view of a forgotten player (employee, customer, small shareholder).
- **Fingerprint** (`fingerprint.json`): hook type, main device, point of view, ending type, dominant palette, main music track, thumbnail pattern, title form. It is kept as a log so that A2 can vary on purpose; there is **no blocking rule** (D-13).
- **[starting point]** No fixed intro; a short end sound motif is enough.

## 6. Visual charter
- **[decided D-14]** **Mixed system**: Gemini images (made by hand by Franco) and Remotion code, mixed scene by scene, provided the quality is there (measured by `evaluation.md`, criteria PI4 and PI6).
- **[decided D-10, D-11]** **Sticker** characters: cut-outs placed on backgrounds; a hand-drawn cartoon look, big round head, small dot eyes, scribbled documents. A white-bordered die-cut sticker look is rejected.
- **[decided D-30]** **Base style**:
  - `inputs/style/standing_reference_02.png`, with the proportions of cast v2 (head = 1; body 0.92 × 1.18; legs 0.64);
  - D-11 traits are tools: very expressive eyebrows, dramatic lamp or warm-cone lighting, especially for backgrounds;
  - **[decided D-22]** the final look is set by each video's art direction.
- References are for inspiration only, never copied. Never reuse another channel's characters, sets, palette or packaging (Crayon Capital included).
- **[starting point]** Whose Dime's own markers: characters cast for each video (D-15); **one accent colour reserved for figures** (counters, curves, highlights, flows); **the coin ("dime")** as a recurring object.
- **[decided D-32, D-41, D-43]** **Drawing grammar**: characters keep the clean cast v2 line (black `#141414`, 10 px, no wobble) in every direction; sets, panels and graphics use a slightly irregular hand line. **[decided D-53]** **Drawn objects** (sets, props, scribbled documents) are **slightly deformed** (perspective and proportions a little off, never enough to hurt reading), in a **polished, carefully finished artistic style**: clean finish, soft shading, no sloppy object. Mouths: smile, grin, o, flat, frown, talk. Brows: neutral, raised, worried, angry, skeptic. Poses: idle, point, shrug, hips, think. Characters stand on the set with a floor shadow. Component: `system/remotion/src/components/Character.tsx`. Each video makes its character sheets at casting (D-15). **[decided D-50]** Head shapes vary slightly from one character to the next; key characters must be **recognisable** at a glance (head shape, hair, clothes).
- **[decided D-43]** **Visual direction per video**: one dedicated session per video, based on the script and the story, before production continues. Three starting points (`docs/style/boards.md`): **A Lamp** (dark workshop, warm lamp cone, amber figures `#ffb627`), **B Daylight** (light grey-blue, orange figures `#e84a10`, always on a panel), **C Print** (sage and terracotta, offset fills, cobalt figures `#2c5bff`). **Default for now: Lamp.** The old cream-and-navy palette stays excluded. Each video has its colour script.
- **[decided D-41]** **Type**: artistic hand-drawn fonts, for text only, OFL, embedded with `@fontsource`: Caveat Brush, Kalam (titles), Shantell Sans (titles, body, bubbles). **Speech and thought bubbles: white fill, black text.** **[decided D-54]** **Every text that shows speech** (bubbles, subtitles, hook sentences…) sits in a **slightly deformed, artistic bubble**, white fill, black text; a figure in it keeps the accent as an amber marker under the black text.
- **[decided D-55, supersedes what follows]** **Hook on screen**: behind the voice, **animated scenes of the company** and its current moments of glory, following the narrator; **no full-screen narration text**, it may appear **at the bottom** without hiding the scenes. Franco takes the hook up again at stage 08. *History* — **[D-53, D-54]**: the bubble (D-54) opens in the middle of the screen from the centre, then **the sentence is written word by word, in time with the voice**. Original wording (D-53): each sentence of the hook appears **in the middle of the screen** and **unrolls from the centre** towards the edges while it is spoken, with a **light digital noise** while it spreads (component `system/remotion/src/components/HookReveal.tsx`). Figures in it keep the accent colour.
- **[decided, PI6]** **Readability**: contrast ≥ 3 for figures and graphics, ≥ 4.5 for body text (measured in `docs/style/boards.md`).
- Generated images:
  - no readable text, no logo, no real person (the logos needed are **drawn in the channel's line and placed in code**, D-55, to identify the company, never to suggest a partnership);
  - stickers are generated on a flat background for cut-out.
- **Camera**: every move has a reason (emotion, reveal, context). Hold after every impact. Flows (money, goods, people) always run the same screen direction within a video.
- **Real documents**: real primary documents (SEC filings, court exhibits, annual reports), captured, with the key passage highlighted in the accent colour and the source shown on screen.

## 7. Sound identity
- **[decided]** The fixed narrator, plus character voices cast for each video (D-15). All come from ElevenLabs samples (paid plan) and are generated by Qwen3-TTS.
- **[decided D-24]** No audition. A4 writes a voice brief per character; Franco finds the voice on ElevenLabs and makes the sample. The narrator has its own fixed library of tone clips.
- **[starting point]** Tones: `calm, tension, irony, reveal, hook, question`. The converter accepts only the list in force, which changes only in the bible.
- **[starting point]** A "falling coin" motif on the resolution of the central question. SFX palette: paper, coins, stamps, phone, keyboard.
- **[starting point]** Music: YouTube Audio Library, "attribution not required", chosen for each story; the same track is never the main one two videos in a row.
- **[decided D-33]** A shortlist of 3–5 tracks is allowed from V1; placement and mixing come after picture lock.
- **[decided D-40]** **Moments of silence**: no voice, only the background sound (ambience) is heard; the picture carries the moment.
- **[decided D-53]** **Calm ambience breaths**: from time to time the script leaves short moments without voice where a light, calm ambient sound is heard (for example a journey, a short silence, arriving somewhere). They are marked in `script.md` (`> silence:` and `> sound:`) and mixed at stage 09.
- **[decided D-53, D-54]** **Hook digital noise**: it follows the writing (one light grain per word, plus a breath as the bubble opens); light, under the voice, never a trailer effect; synthesized by the channel or taken from a library listed in the licence register.
- **Levels**: voice around −16 LUFS; final mix −14 LUFS integrated, true peak < −1 dBTP.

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
8. Reusing anything specific to Crayon Capital or another channel: characters, palette, catchphrases, packaging. Copying another channel's thumbnail or title.
9. A press-article screenshot beyond a short, sourced quote.
10. A sound, track, font or voice that is not in the licence register.
11. Removing a watermark or provenance metadata by hand (Gemini, ElevenLabs).

## 10. AI disclosure
- Disclosure is required for realistic content showing an event that did not happen, or a real person. Both are excluded by §9.
- Sticker characters are not realistic and need no disclosure.
- **[starting point]** Tick "altered or synthetic content" in YouTube Studio whenever in doubt. The official policy says this does not limit reach or monetization.
- The channel's About page explains how each video is made: documentary research, script, human validation, generated voices and images.

## 11. Method (D-23)
Franco is the showrunner; the producer tracks. Pre-production is heavy: plan, casting, colour script, sheets, table read, two-round story reel. The Braintrust describes problems without fixing them. Legal review starts at the story reel. Every note is tracked until it is closed. Picture is locked before sound. Every stage is evaluated (D-28: `evaluation.md`).
