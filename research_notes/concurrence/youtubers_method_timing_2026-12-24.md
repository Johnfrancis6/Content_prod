# How big YouTubers time picture and narration, and what our videos miss (2026-12-24)

Asked by Franco in the coordination session: « la longue vide d'open ai est a rafiner. La narration et les animations sont a rafiner. ameliore la qualite de l'animation. inspire toi des conseils de grands youtubeurs quelle est leur methodes d'animation veille a la coherence du timing . si certains principes ont ete oublier lors de la conceptions du contenu veille a sa correction pour un rendu plus agreable . Fait de meme pour les autres contenus ».
For 006 (long), 006 Shorts, 007; 004 when it restarts. Complements `crayon_grammaire_montage_2026-12-24_fr.md` (editing grammar): read both. Author: coordination session.

## 1. What they say (pages read 2026-12-24)
| Who | Method | Source |
|---|---|---|
| Kurzgesagt | About a dozen script drafts; the best visual metaphor per scene is debated before drawing; **the voice-over gives the timing to the animators**; music and effects last | https://kurzgesagt.org/youtube/ |
| Johnny Harris | Script in two columns, words left, picture right: "every word must pair with a motion or an action"; active sentences, "who did what to whom"; first lines drop the viewer into an action; then a rough timed draft (his "shame draft") to watch before producing | auto transcript: https://sozai.app/transcript/johnny-harris-writing-youtube-videos/ |
| MrBeast (leaked guide, 2024) | First minute loses the most viewers: it must match the title and thumbnail; minutes 1-3: stop announcing, show, make the story move fast; a **re-engagement** near 3 min and near 6 min; "no dull moments"; abrupt ending | https://gwern.net/doc/economics/advertising/2024-mrbeast-howtosucceedinmrbeastproduction.pdf |
| 3Blue1Brown (contest criteria) | Clarity, a reason to care within 30 s, something memorable | https://www.3blue1brown.com/blog/some1 |
| Learning research (Mayer) | Picture and matching words **at the same time**; remove what does not serve the idea; point at what matters; cut into segments | https://pmc.ncbi.nlm.nih.gov/articles/PMC7940870/ (the "same time" result comes from a search summary of the Cambridge Handbook, not read in full) |

Their live-action or science formats are not ours: we take the method, not the look. None of them gives pause lengths in seconds.

## 2. What we measured
From `animatic.json` (v2 of 006), `lines.json`, `blocks.json`:
1. **Every pause between two lines is exactly 0.5 s**: 99 of 99 in 006, 131 of 131 in 007, after a joke, a figure or a question alike (`GAP = 0.5` in `system/sound/final_voice.py`). Only the pauses between blocks vary. The animation card asks for 0.6-1 s after an impact: forgotten. Probably a main cause of a mechanical narration (inference, nobody has judged it by ear).
2. **Tones barely differ in speed**: 006 calm 2.98 words/s, tension 3.29, question 3.30, reveal 3.21. 007 calm 3.22, reveal 3.24.
3. **Long lines in one breath**: 10 lines over 9 s in 006 (L14.02.02 = 13.4 s), 21 in 007 (L06.02.01 = 15.1 s, L02.02.02 = 14.7 s).
4. **Uneven picture rhythm in 006 v2**: hook 39 shots/min, then 15-24. 33 of 270 shots have no scripted event inside. 31 stretches over 3 s without a scripted event (cuts not counted); longest: 11:30 (7.6 s), 12:11 (6.4 s), 9:22 (5.7 s), 5:25 (5.2 s), 13:12 (4.7 s), 2:00 (4.6 s), 9:55 (4.5 s). Some are wanted holds; check each. On frames, 5:08-5:12 (kitchen door), 5:12-5:16 (board table) and 12:12-12:17 (phone) barely change.

## 3. Principles to put back
**Narration**
1. A pause has a reason. Starting values, ours, to test: quick reply 0.15-0.25 s; same idea 0.3-0.4; new idea 0.5-0.6; after a joke 0.6-0.8 with a reaction on screen; after a question or key figure 0.8-1.2.
2. Slower on the key figure, faster on lists and comic exchanges.
3. One idea per sentence; split lines over about 8 s. Active: who does what to whom. Read it aloud.
4. Each scene starts from the consequence of the last one ("so", "but"), not "and then".
5. Something worth staying for near 3 min and 6 min: a twist, a surprising picture, a stake.

**Picture**
6. Word and picture together: the object arrives on its word (±0.15 s). Early only as a planned tease, never late.
7. Anticipation → action → reaction → hold, for each key action; nothing starts or stops dead.
8. No unexplained stillness over about 3 s: a reaction, a change of state, or a hold with a purpose.
9. Shot length follows the meaning (explanation long, gag short), not an average.
10. One thing to look at; the rest quiet. Text stays long enough to read twice, never cut by the frame.
11. Key object keeps its place, size and state from shot to shot.
12. Sound on the contact frame; silence before a reveal.

## 4. Check before showing Franco
- Pauses: distribution printed, not one single value.
- Every key word → its event: offset listed, fail over 0.15 s late.
- Stretches over 3 s without an event: each fixed or justified in a word.
- Watch dense frame strips (≥ 4 per second) of each scene, not one frame per shot.
- One pass with sound off (mechanism understood?), one reading of the text alone (story understood?).
