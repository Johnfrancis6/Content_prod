# Session 1: Subject and packaging
**Mission**: find subjects people care about, establish the facts, make the promise clear before a line is written.

**Inputs**: the board; Franco's chosen subject; `research_notes/sujets/`; tools in `docs/v3/briefs/refonte_totale_2026-12-31.md` § 5.

**Pass A, subjects** (when asked): at least 10, with the grid of `templates.md` § Subject. Check that each source opens and says it.

**Pass B, facts**: `01_research/facts.json` in the first video's folder (schema: `videos/010-sony-sensor/01_research/facts.json`), copied into the two others with their own `video` field. Primary sources first; one fact = source, date, exact quote. Write what is contested. Also one **principle card** per mechanism and the batch's **word list** on the board.

**Pass C, packaging**, in each video's `07_publish/packaging_fr.md`
1. One **story card** per video.
2. **4 titles and 4 thumbnails [F]**, as 4 pairs. Easy to understand, consistent, brand explicit, no mystery, proof of the problem treated [F]. Each thumbnail: one character with a clear emotion, one real object, the brand; 0 to 4 words that do not repeat the title.
3. The reader tests the pairs (central arranges it) before Franco sees them. YouTube tests 3 at most: the 4th stays in reserve.
4. **Thumbnails are always made by Franco in Gemini, some of them inspired by thumbnails that work [F]** (D-167). Look at the pictures of videos far above their channel's median (link, views, multiple), write the pattern that works (layout, emotion, object, number of words), and use the pattern only, never the picture (D-103). Code sketches show an idea, they are never the thumbnail.
5. One Gemini prompt per pair, before his choice [A]: he chooses on real pictures. A character not yet drawn: first **one sheet per character** (front, three-quarter, profile, 6 expressions, hands, plain background; none for a real person without asking Franco), then the thumbnail pictures, using the sheet as the model. One prompt per message block, with file name and Drive folder. Two of the four show the mascot, as a normal coloured character, no sticker outline [F] (D-168): give a clean PNG of it to attach in Gemini.
6. Check what he gives: `wd-image import`, then `check`; glance at 160 px.

**Output** (current video only [F], D-166): facts, principle cards, word list, 1 story card, 4 pairs, prompts, character sheets on Drive (`media.json`), `03_cast/cast.json` (model: 010; the script converter needs it).

**Refused if**
- a figure or date has no source that opens;
- a title promises something the facts do not hold;
- a title needs another video of the batch to be understood;
- the everyday moment is not something most viewers did this week;
- the reader cannot say what a pair promises.
