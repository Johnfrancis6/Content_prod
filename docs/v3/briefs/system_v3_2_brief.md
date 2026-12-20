# Brief — system v3.2: generated images, weekly growth program, lighter sound

Written 2026-12-20 by session 004-buffett · B 1 from Franco's request in chat (quoted at the end). For a new **system session** (not counted per video).

## Goal
Make each Whose Dime video more likely to perform (clicks, retention) and cheaper in Franco's time. Images and thumbnails get generated instead of hand-coded. A weekly program feeds packaging with patterns from videos that already work. Sound stops eating Franco's time.

## Read first
CLAUDE.md, `docs/v3/overview.md`, `docs/v3/sessions.md`, `docs/v3/blocks/A.md`, `D.md`, `docs/v3/channel/characters.md`, `sound.md`, `research_notes/concurrence/chaines_a_succes_2026-12-18_fr.md`. Search `docs/DECISIONS.md` for D-92, D-94, D-97, D-98, D-100, D-101 (never read it whole).

## Franco's decisions (2026-12-20; write them into DECISIONS.md with the next free ids, his words quoted)
1. **Thumbnails are generated** (image model), no longer drawn by hand in code. The agent may only edit or retouch generated images (crop, text, colour, compositing). This supersedes the "code-drawn" part of D-101; the rule "thumbnail made at P" stays.
2. **Complex images and scenes are generated** too. Characters keep the sticker style. To caricature better, the agent may generate images of a character as a **reference** before building it in code.
3. Every image must be **clear and sharp**.
4. For each video Franco sends **thumbnail ideas as suggestions**, not orders. The agent uses them to write the thumbnail prompts.
5. For each video the system **researches the best-performing existing videos** on the subject. **Copying is allowed** (Franco, 2026-12-20, second message): many channels copy and perform well. Not drawing on other channels made his content stagnate. Content may be copied **with a few changes that make the difference**, under the right conditions:
   - **Free to copy**: subject, angle, story structure and order of beats, hook pattern, title formula, thumbnail composition and idea, pacing, length, recurring formats, what the comments ask for.
   - **Not copied as such** (copyright strikes, Content ID claims and YouTube's "reused content" demonetisation hit the channel, not the source):
     - their files: footage, drawings, thumbnails, music, voice;
     - their script text beyond short quotes;
     - their named characters, logo and branding.
   - Each copied idea lists its source video and **the changes that make the difference**: our characters, our facts, our angle, our voice.
   This replaces the bible line "never reuse another channel's characters, recurring sets, palette or packaging (Crayon Capital included)". Update `docs/system/bible.en.md` and its copy `system/bible.en.md` (kept identical, `wd-ci` checks it).
6. **Weekly program**, starting this week (Franco, 2026-12-20, second message):
   - **Every Sunday**, one day to wrap everything up before the week's creation:
     - study of channels and trends;
     - demand study;
     - packaging of 6 ideas;
     - research of the thumbnails that work;
     - choice of the thumbnails (3 test variants per idea, in priority order).
   - **Monday to Saturday**: content creation, every day.
7. **Sound**:
   - Franco will look for **1–2 music tracks for the whole channel**. This replaces the 3 tracks per video of D-98.
   - Sound effects are placed by the system itself.
8. The agent **proposes improvements often**, to the system or the content.
9. YouTube: Franco has an API key. If other access (analytics, OAuth) would go further, write him step-by-step instructions in French so he can grant it.
10. **Rules loosened** (Franco, 2026-12-20, third message: « assouplis la caricature, les logos, les titres et nettoie la bible … 4-ok 3-ok 2-ok, ok pour le doublage »):
   - **Caricature of real people allowed**, thumbnails included: exaggerate their known traits (Buffett's glasses, a famous jacket). Never humiliating or defamatory. Replaces bible §4 "light resemblance, without caricature" and §9.2.
   - **Real company logos allowed** to identify the company (nominative use, never suggesting a partnership). Text inside a generated thumbnail is allowed if the agent checks it letter by letter, or it is set by retouching. Replaces §9.3 and the "logos drawn in code only" rule (D-55).
   - **Titles**: the ban on "X Explained", "in N minutes" and format-naming titles is lifted. The Sunday research decides which formulas work. Replaces §4 Title.
   - **Thumbnails generated directly**: 3 variants per idea; Franco picks on images, no text-only description step. Replaces §4 Thumbnail "described before any generation".
11. **Always draw on high-performing content**, not only for packaging: also for the **hook, the script structure and the high points (re-hooks, beats)**. Each video's research step lists the patterns taken and their source (decision 5 applies).
12. **Dubbing / multi-language**: Franco will add a **French version and other languages** that could work for the channel. The agent researches which languages fit (audience size for business/finance stories, competition, YouTube multi-language audio tracks; check the current YouTube docs). It proposes the order and the production path (voice per language, subtitles), as a French note for Franco. Lifts D-97's "out of scope: dubbing".
13. **Clean the bible**: rewrite `docs/system/bible.en.md` (and its identical copy `system/bible.en.md`) to the rules **in force**. Fold in D-90 to the latest decision and this brief, drop the superseded rules (dialogue 10–25 %, no invented lines for real people, no Shorts, 10–17 min, 6–8 music cues, ambience in every scene, sound kit, hook workshop if superseded), keep a short history line. Target: shorter than today. Keep the safety rules: no realistic generated image of a real person, no financial advice and no expert narrator, a source for every figure, date and quote stated as true, no article screenshot beyond a short quote, no watermark removal.
   - Still open, to ask Franco: lighten the hook workshop? Two production tracks (light daily / full)? Defaults: the agent proposes the hook in the script and Franco retouches; the track question goes with question 3.

## Measured so far
- `YOUTUBE_API_KEY` is set in the environment and answered a `videos.list` call. Measured 2026-12-20 by B 1, value never printed.
- `generativelanguage.googleapis.com` is proxy-authenticated. On 2026-12-20, `models.list` returned image models (`gemini-2.5-flash-image`, `gemini-3-pro-image`, `gemini-3.1-flash-image`, …).
- Franco generated 11 backgrounds for 004 in the Gemini app with `videos/004-buffett/05_production/prompts/gemini_004_fr.md`. The 2nd try matched the channel style (style text v2, Buffett sheet attached as reference). Output: 1344×756, drawn frame cropped by the agent. Measured 2026-12-20.
- 3D toon renders here only with `--gl=swangle`. Tested 2026-12-20, see `videos/004-buffett/HANDOVER.md`.
- `freesound.org` is proxy-authenticated (used for 003's effects, D-98).

## Not verified (test before relying on it)
- **Image generation by API**: does it work here, and at what daily quota and output resolution? D-92 measured a Gemini image quota of 0 on 2026-12-13. Test with one real request per model.
- Recognisable real people and text rendering in generated thumbnails.
- YouTube Data API daily quota (default 10,000 units, search = 100 units). Check the Google docs and the console numbers Franco can see.
- What YouTube Analytics (CTR, retention) needs: OAuth by the channel owner. Check the official docs before writing Franco's instructions.

## Do first, and why
Generate 2 images via the API: one 004 thumbnail variant from concept T1 (Buffett recognisable, sticker style, "RULE #1"), and one complex scene background. Measure success, time, resolution and sharpness. Generated images are the base of most of this brief. If the API refuses, fall back to the "prompts for Franco" route (as on 2026-12-20) and say so.

## Ask Franco (interactive: `AskUserQuestion`, one short batch at the start, French)
Each question has a default to use if he does not answer:
1. Who generates: the agent via API, or Franco in the Gemini app with the agent's prompts? (default: API if the test passes)
2. Sound plan: keep his accept/refuse step, or does he hear the effects only at V4? (default: V4 only)
3. Monday to Saturday: one new video per day (6 ideas → 6 videos), or creation work spread over the week? The current budget is ≈ 12 sessions per video, so one video a day needs a much lighter pipeline: say what that would cut. (default: ask, no default)
   - Where the Sunday report goes. (default: French file on Drive `research_notes/weekly/` + chat summary)
4. Apply to 004 now? (default: yes for its thumbnail, block D, and complex images from C 2 on; 003 untouched)
Ask more only when a choice is really his.

## In scope
- DECISIONS.md entries. Update the cards: `blocks/A.md` (packaging uses Franco's thumbnail ideas + pattern research + generated thumbnails, 3 variants), `D.md`, `channel/characters.md` (reference images allowed), `overview.md` (rule 4 images: generated, sharp), `sound.md` (1–2 channel tracks, effects placed automatically). The 3,000-word start budget stays.
- `system/bin/wd-image`:
  - Generates through the Gemini API from a prompt file, with an optional reference image.
  - Saves to Drive, adds the file to `media.json` and `licences.json`.
  - Sharpness gate: minimum 1920×1080 for backgrounds and 1280×720 for thumbnails after any upscale; a blur check with its threshold written down.
- `system/bin/wd-yt`:
  - For a subject, finds the outlier videos (views vs channel median over its last 30 videos) and saves their titles and thumbnails for study.
  - Logs the quota cost of each run.
- `docs/v3/weekly.md` (≤ 600 words): the Sunday program step by step, its outputs (`research_notes/weekly/YYYY-Www/`), the 6-idea packaging format, the 3-variant thumbnail rule, the priority order, the copy rule (decision 5) with a checklist per copied idea.
- `wd-ci` tests for the two new tools (offline: mocked HTTP).
- French instructions for Franco on YouTube Analytics access, only if the docs show it adds data the Studio export (`docs/v3/audience_template_fr.md`) lacks.
- The cleaned bible (decision 13) and the French note on languages (decision 12).
- A short French list of 3–5 improvement proposals for the system or content, each with its expected gain.

## Out of scope (→ open points in STATE.md)
- Running the first Sunday of the program: that is the next session, after Franco's OK on `weekly.md`.
- Changes to 003. Changes to 004's script, voice or animatic (session C 2 owns them).
- Redrawing the sticker characters.

## Done when, then stop
- Franco can check, without reading code:
  - the 2 test images (shown to him);
  - one `wd-yt` report on "Warren Buffett" (outliers table, thumbnails saved);
  - `weekly.md`;
  - the decisions and card changes listed in French;
  - his answers recorded.
- `wd-ci` green; everything committed and pushed; `docs/STATE.md` (≤ 450 words) updated.
- A French summary to Franco in 3 lines + the improvement proposals. Then stop and wait.

## Constraints
- Branch `claude/zealous-hopper-deag6z`, `git pull --rebase` before each commit. Session C 2 of 004 may work on it in parallel: touch only the files above.
- Never print or commit a key. Name environment variables only.
- Talk to Franco in French; system files in English.
- Third-party content: source + licence in `channel/licences.json`.
- Measured / decided / assumed kept apart, dated.
- The container is reclaimed when idle: stay in the turn during long tasks.

## Franco's words (2026-12-20, verbatim)
> desormais le systeme ne dois plus generer la miniature avec la main sauf modifier ou editer les images generer . de plus les images et scenes assez complex doivent etres generer. Pour une meilleurs caricature , tu peut generer les images des persos pour t'en inspirer a la construction . Toujours est ils que les image s doivent etre claire et net. Achaque video je te proserai des idees de miniatures ( pas des inpositions ) et tu t'en servira pour les prompts miniatures. De plus desormais , pour chaque video , le system doit mener des rechereches sur les videos deja existantes , les plus performantes pour m'en inpiere . Je ne cherche pas du contenu authentique sur mesure mais des paternes , des aspects qui sont susceptibles d'acroitre la performances de la chaine. A partir d'aujourd'hui je comence un programme par semaine ( une vielle sur les thematiques qui marches actuellement , une etudes de la demandes , une mises en place du packaging ( 6 idee a concevoir durant la semaine suivante ). On concoit ensuites les miniatures des ces 06(03 exemplaire des test) idee par ordres de priorites ( une recherche doit etre mene sure les miniatures qui marchent). N'esite pas souvent a me proposeer des avis pour ameliorer le systeme ou le contenu. Tu as une cles api youtube si d'autres parametres peuvent et permettre d'aller plus loin fais moi signer avec des instructions a suivres je remarque que le volet son est trop chronophages Je peux rehcher une ou 02 musics pour la chaine, les effets sonnores devront etre ajouter dans le systeme .

## Franco's second message (2026-12-20, verbatim)
> l'etude des chaine et le choix des miniature se fait chaque dimanche ( un jour pour tous boucler avant de commencer un creation de contenu pour chaque jour de la semaine (lunid au samedi). allege la regle pas de contenu copier . Beaucoup de chaine copient et ont des performance elever. Le contenu peut etre copier avec juste quelque modifications pour faire la difference. le fait de ne pas m'inspirer des autres chaine a fait stagner mon contenue. la copie doit juste arriver dans les bonnes conditions
