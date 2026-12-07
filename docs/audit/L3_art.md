# Audit session 11 — L3 Art direction (video 001-nvidia)

Worker 4, 2026-12-07. Report only (D-81): nothing in the system was changed.
Judged **on the pictures and the sound of `final/final.mp4`** (Drive, 130 MB, 686.9 s, 1920×1080, 30 fps), against `docs/system/bible.en.md` §6–7, `inputs/style/` (standing_reference_02, sticker_reference_01), D-41/43/50/53/54/55/58/61/62/64/70/73/77 and `02_story/colour_script.json`.

## Evidence produced
| File | What |
|---|---|
| `img/L3_contact_1.jpg` … `_4.jpg` | 138 frames, one every 5 s (0:00–11:25), 6×6 per sheet, timecode on each frame |
| `img/L3_closeups.jpg` | one frame per key character (12 picks, first medium/close shot of each in `shots.json`) |
| `img/L3_lipsync_5m30.png` | 10 frames, 0.12 s apart, CH17 speaking "Not yours. Not mine. The chip's." (5:29.7–5:30.8) |

Measures (2026-12-07, this session, from `final.mp4` and `shots.json`):
- 137 shots, mean 5.0 s, max 15.1 s, 6 shots over 10 s. Sizes: insert 48, wide 47, medium 22, two-shot 8, **close-up 6**, over-the-shoulder 6.
- Camera: **69 shots with no move, 55 "slow push-in"**, 7 pull-back, 3 pan, 3 hold: 2 moves account for 90 % of the shots.
- Components: Set 14, Ledger 12, Counter 10, DocHighlight 8, Curve 5, NetMap 4, others ≤ 3. 72 of 137 shots have a character.
- Frame mean luminance (0–255, 138 frames): mean 104; **39 frames under 60 (very dark)**, 33 over 150 (daylight acts).
- Frame content, counted by eye on the sheets (assumed ±3): characters on set ≈ 65, data graphics (ledger, counters, curves, bars, maps) ≈ 40, real-document inserts ≈ 18, **empty set with only the caption ≈ 13**.
- Audio: −14.3 LUFS integrated, −1.6 dBTP, **loudness range (LRA) 2.4 LU**; no stretch of 1.5 s under −45 dBFS anywhere (silencedetect).

## Findings

### Characters
**F1.1 The cast reads as one channel and respects the reference — keep.** Round heads, dot eyes, clean 10 px black line, floor shadow, eyebrows that act: every character frame matches `standing_reference_02` and D-41/D-43. The drawing line is consistent from 0:00 to 11:25; no off-model frame seen. *Measured (sheets). Severity: — . Keep.*

**F1.2 Key characters are recognisable only by hair and clothes, and the system leans on name tags.** All heads are the same white egg with grey shading (D-50 "head shapes vary slightly" is barely visible: `L3_closeups.jpg`). CH01 (engineer, orange hoodie + glasses) and Jensen 2024 (grey hair, black jacket) work; the young Jensen 1993, Malachowsky, Priem, Irimajiri and the Sega customer (CH03, bald, seen from the side with no face at 1:53) are told apart by the name tags at the top. CH02/CH17 (5:31) read well thanks to the red hair. *Measured (closeups). Major: the viewer follows 17 cast entries in 11 min. Recommendation: simplify — fewer named characters on screen (cast the 3–4 who carry the story), one strong silhouette mark each (hair shape, colour block, prop), skin/head tint allowed; D-50 kept, pushed further.*

**F1.3 Expressions and lip-sync exist but are small at the scale the viewer sees.** The lip-sync strip shows 3 mouth shapes alternating with the voice plus a blink (`L3_lipsync_5m30.png`): lip-sync works. But 47 wide shots and only 6 close-ups mean most acting happens on a face 120–180 px high in a 1080p frame: brows and mouths are hard to read on a phone. *Measured. Major for emotion. Recommendation: add close-ups on the dialogue beats (≥ 1 per scene with lines), keep wides for geography.*

**F1.4 Framing errors at the frame edge.** Second characters cut in half on the right edge in over-the-shoulder shots (0:15, 1:50, 2:40, 9:50), a speech bubble pushed out of frame at 9:55 ("…then they don't ship"), a counter label overlapping another value at 5:40. *Measured (sheets). Minor. Recommendation: add an automatic safe-area / overlap check on the rendered frames (cheap, frame-level), rather than a new written rule.*

**F1.5 Crowds are faceless blanks.** FTC commissioners and objecting executives (7:45–8:05) are identical white ovals seen from behind or without features. It reads as "anonymous" but also as unfinished. *Measured. Minor. Recommendation: keep anonymity but give a silhouette variety (hair, height, one prop) — style choice for Franco.*

### Motion
**F2.1 Motion is calm and readable; D-61 speed condition met on the samples seen.** No blur, no jerk on the sampled frames; the lip-sync strip shows no jump. Not judged second by second (stills only). *Assumed for the whole film; MO1 recorded 20 overruns never explained (L2 F1.6). Recommendation: one 30 s watch of 3 action scenes by Franco is a better check than MO1.*

**F2.2 The camera grammar is monotonous.** 90 % of shots are "static" or "slow push-in" (`shots.json`). The bible asks that "every move has a reason"; here the reason field exists but the answer is almost always the same move. *Measured. Major for retention (assumed: pace and variety are the classic retention levers). Recommendation: give the shot planner a small vocabulary with quotas (cut on action, whip/match cut between eras, rack to document, hold on impact) and vary shot size within a scene.*

**F2.3 Empty-set shots.** ≈ 13 of 138 sampled frames show a set with no character and no object in motion, only the caption (e.g. 0:40, 3:05, 3:20, 4:15, 5:15–5:20, 6:00–6:05, 11:25). They are transitions that last several seconds. *Measured by eye. Major (dead air on screen). Recommendation: each shot must carry one moving subject or one changing figure; an empty set only as a ≤ 1.5 s establishing beat.*

### Drawing, sets and graphics
**F3.1 Sets are clean but few and reused.** Coded sets (Sets2–4, D-64): workshop with lamp and shelves, diner, daylight lab, meeting room, crypto bedroom, arcade stage. The lamp workshop returns in all four quarters of the film. D-53 asks for "slightly deformed, polished, artistic" objects: the sets are polished but **straight and geometric** (shelves, tables, windows drawn with rulers) — the D-53 deformation is not visible. *Measured vs D-53. Major (gap between decided style and result). Recommendation: either generated or hand-made backgrounds (reopen D-64, Franco's choice — ask him), or a deformation pass in the coded sets.*

**F3.2 Data graphics are clear but bare.** Counters, share bars, curves and maps sit on flat dark panels with large empty areas (2:20–2:25 "Diamond 86 %", 5:40–5:45 bars, 11:00–11:05). The Washington/Beijing map (9:45–9:50, 11:20) is two grey blobs, not readable as countries. Accent amber is applied consistently to figures (bible: one accent colour for figures) — good. *Measured. Minor/major. Recommendation: fewer, bigger graphics placed inside the scene (on a wall, a screen, a newspaper in a character's hand) rather than full-screen panels; real map outlines.*

**F3.3 The "Bet ledger" is the strongest visual device — keep and build on it.** Bet 1 lost / Bet 2 won / Bet 3 CUDA / Bet 4 "1 bought, 1 lost", seen 12 times (Ledger component), gives the film a spine and a payoff at 11:15. *Measured. Keep; it is a candidate for a recurring channel device (with the dime) and for the thumbnail/hook (→ L4).*

**F3.4 Real documents are well handled but frequent.** ≈ 18 sampled frames are SEC/10-K inserts with amber highlight and source: legitimate (bible §6) and clear. They are flat white sheets on a brown desk, all shot the same way. *Measured. Minor. Recommendation: vary the treatment (hand holding it, zoom to the line, paper on a set), not the rule.*

### Style consistency and palette
**F4.1 Lamp ↔ Daylight switch works as story but the dark acts are too dark.** The colour script (D-58: Lamp for S01–S05, S08–S09, S12–S13, daylight for S06–S07, S10–S11) is applied as written. 39 of 138 frames have mean luminance under 60: on a phone in daylight, the opening (0:00–0:45) and the crypto/export scenes are hard to read. *Measured. Major for the first 30 s (hook, → L4). Recommendation: lift the floor of the Lamp look (background ≥ ~40/255, cone brighter), especially for the opening.*

**F4.2 Captions on screen nearly all the time.** A white deformed bubble strip at the bottom carries the narration in almost every frame (D-54/D-55), while YouTube subtitles (`subtitles.srt`) also exist. On a phone with YouTube captions on, both stack. *Measured (sheets). Minor/major (assumed: burned-in narration reduces image impact). Recommendation: question for Franco — keep the burned-in narration only for the hook and key lines, rely on YouTube captions elsewhere. This touches Franco's D-55 choice: ask him.*

### Sound
**F5.1 Levels are on spec, the mix is flat.** −14.3 LUFS / −1.6 dBTP meet the bible. LRA 2.4 LU and no stretch quieter than −45 dBFS mean the film never really breathes: D-40 "moments of silence" (voice stops, picture carries) exist as voice gaps but the bed stays at the same level. *Measured. Minor/major. Recommendation: let ambience/music dip and swell around the silence beats (a few dB), aim LRA ≈ 4–6 LU (assumed target for narrative YouTube, to validate on 002).*

**F5.2 Sound design was cut down to 3 SFX types after rework.** Code-made sounds refused (D-70), 3 SFX max (D-73), rain removed after the mix (D-77), 146 of 242 spotted events skipped (L2 F2.3). The result is clean but sparse; the bible's "falling coin" motif on the resolution was not heard as a distinct signature in the mix guide. *Measured (decisions, mix_guide). Major for time (rework, L1) and for identity. Recommendation: build once a small channel sound kit (coin, paper, stamp, 1 whoosh, 1 room tone per set type) approved by Franco, reused for every video; spot only 10–20 events per video.*

**F5.3 Music sources contradict the bible** (Freesound CC0 vs YouTube Audio Library) — already in L2 F2.4; decision for Franco in L5.

### Benchmark
Not done in this lot (context budget kept for the images). To do in L4/L5 from public pages only: 2–3 animated business-documentary channels, comparing shot length, close-up share, colour brightness and how often the frame changes. *Not verified.*

## What limits quality and creativity most (L3 ranking)
1. Monotonous camera and few close-ups (F2.2, F1.3) — the acting exists but is not shown.
2. Empty/static frames and bare full-screen graphics (F2.3, F3.2).
3. Too-dark Lamp look, especially in the hook (F4.1).
4. Characters that need name tags (F1.2).
5. Sets that do not show the decided D-53 deformed style (F3.1).
Strengths to keep: the drawing line and cast consistency (F1.1), lip-sync (F1.3), the Bet ledger device (F3.3), amber figures, the colour-script act switch.

## Questions for Franco (for L5, none blocking)
- F3.1: reopen D-64 (generated or hand-made backgrounds) or deform the coded sets?
- F4.2: keep the narration bubble at the bottom all the way through, or only for the hook and key lines?
- F1.2: fewer named characters on screen per video?

## Résumé pour Franco (français)
- Le trait et les personnages sont cohérents du début à la fin, fidèles à ta référence ; le lip-sync marche (3 formes de bouche + clignements).
- Mais on voit peu le jeu : 47 plans larges pour 6 gros plans, et 90 % des plans sont fixes ou en lent zoom avant.
- Environ 13 images sur 138 montrent un décor vide avec seulement le sous-titre : du temps mort à l'écran.
- Les actes « Lamp » sont trop sombres (39 images sur 138 très sombres), surtout l'ouverture, donc le hook.
- Les personnages se distinguent surtout par les étiquettes de nom ; les têtes se ressemblent toutes.
- Les décors codés sont propres mais droits : la déformation artistique voulue (D-53) ne se voit pas.
- Le « carnet des paris » (Bet 1…4) est la meilleure idée visuelle : à garder, peut-être pour la miniature.
- Son : niveaux conformes, mais mix très plat (plage 2,4 LU) ; un kit de sons fixe pour la chaîne éviterait les reprises.
- Questions pour toi en L5 : décors (rouvrir D-64 ?), bulle de narration en permanence ?, moins de personnages nommés ?
