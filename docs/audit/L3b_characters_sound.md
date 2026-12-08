# Audit session 11 — L3b Addendum: why the characters look unfinished, and sound against the scenes

2026-12-08, worker 6, at Franco's request after L5 ("quel aspect rend les personnages peu qualitatifs… pourquoi" and "une analyse sur les sons mise en rapport avec les scènes"). Report only (D-81).
Tags: **M** measured here (source named), **A** assumed / auditor's reading.

## Part 1 — Characters and motion: causes

Sources: `system/remotion/src/anim/{rig.ts,actions.ts,actor.ts,Figure.tsx}`, `videos/001-nvidia/05_production/shots.json`, `docs/audit/img/L3_closeups.jpg`.

| # | Cause | Evidence | M/A | Severity | Recommendation |
|---|---|---|---|---|---|
| C1 | Characters are built from a few code primitives (egg head, egg body, two-bone limbs, flat fills + one grey shade): no texture, no line variation, no clothing detail | `Figure.tsx` (`eggPath`), closeups | M | major | a drawn model sheet per key character (turnaround + 12+ expressions + hands), validated by Franco before animation |
| C2 | Characters are not lit by the set: same fill in Lamp and Daylight, so they read as stickers on the background | closeups 0:13, 1:15, 3:31 vs 5:31 | M | major | shade and rim light from the set's light source (Lamp cone) |
| C3 | Small acting range: 7 brow presets, mouth = 3 numbers (open, smile, round), dot eyes; 5 hand shapes | `rig.ts` `BROWS`, `Pose`, `HandShape` | M | major | more mouth/eye shapes, pupils/eyelids that act, bigger readable hands |
| C4 | Faces seen too small: 47 wide shots vs 6 close-ups | L3 measures | M | major | ≥ 1 close-up per dialogue beat |
| C5 | Gestures are moves between poses, chosen to illustrate the sentence: 168 actions in 72 character shots, top: reach 40, face 24, lean 20, open 16, nod 12 | `shots.json` (count of `do`) | M | major | an acting pass per scene: what the character wants, 3 key poses, one reaction |
| C6 | One easing curve (smoothstep) for every move, minimum durations per gesture, and D-61 slowed everything evenly; overshoot and head follow-through exist, **no anticipation**, no fast/slow contrast | `rig.ts` `ease`, `actions.ts` `MIN` | M | major | anticipation + contrasted timing; keep D-61 only against jerky moves (⚑ Franco) |
| C7 | Shots follow text blocks (45 blocks → 45 "covered"), so the picture changes when the sentence changes, not when something happens; key events (near-bankruptcy, lost bet) are told by the narrator, not played | L2 T1r, script blocks, dialogue 19 % | M / A | major | storyboard by dramatic moment; each scene plays one visible event (show, don't tell) |
| C8 | Checks measured speed (MO1) and coverage (T1r), never expressiveness | L2 | M | minor | Franco's G2 gate (watch the reel in full) is the quality check |

## Part 2 — Sound against the scenes

Sources: `videos/001-nvidia/06_sound/{events.json,mix.json,sound_list.md,mix_guide.md}`, `channel/licences.json`, and the four final stems downloaded from Drive `videos/001-nvidia/sound/stems/` (measured 2026-12-08: RMS per 0.4 s window, mono 8 kHz; "audible" = window above −50 dBFS for ambience, −45 dBFS for SFX and voice). Scene times from `shots.json`; titles from script v6.

### Per-scene table (M)

| Scene | Time | What happens | Music | Ambience audible | Audible SFX hits | Spotted → used | Voice-free s |
|---|---|---|---|---|---|---|---|
| S01 Two dates | 0:00–0:36 | unsold boxes, keynote, hook | M1 | 37 % | 2 | 21 → 6 | 4.4 |
| S02 Before the booth | 0:36–1:23 | road, school, diner, the idea | M1 | 91 % (playground, diner) | 0 | 11 → 6 | 7.6 |
| S03 A standard of their own | 1:23–2:15 | bet one, workshop at night | M1 | **2 %** | 0 | 15 → 1 | 2.8 |
| S04 The sheet | 2:15–3:11 | the filing, empty bench | M1 | 29 % | 8 | 20 → 7 | 8.4 |
| S05 Asking Sega | 3:11–4:06 | the wait, bet one scored (lost) | M1 → M2 | 57 % | 2 | 17 → 6 | 8.0 |
| S06 Giving in | 4:06–5:06 | first GPU, bet two scored | M2 | 99 % (birds) | 1 | 17 → 9 | 3.2 |
| S07 The laptops fail | 5:06–6:03 | failure, counters | M2 → M1 | 100 % (birds) | 3 | 21 → 11 | 5.6 |
| S08 The bedroom | 6:03–6:50 | crypto bedroom | M1 | 54 % (fans) | 1 | 13 → 5 | 4.4 |
| S09 Another buyer | 6:50–7:25 | rigs, network map | M1 | 9 % | 1 | 14 → 4 | 2.8 |
| S10 The rivals object | 7:25–8:26 | letters, FTC hearing | M1 → M3 | 37 % | 3 | 28 → 6 | 3.2 |
| S11 The bill comes due | 8:26–9:17 | curve, keynote, riser + tape stop | M3 → M4 | 99 % (city) | 5 | 19 → 10 | 2.0 |
| S12 What the giant depends on | 9:17–10:19 | documents, world map | M4 | 100 % (night) | 3 | 28 → 14 | 4.0 |
| S13 The coin in the air | 10:19–11:26 | arcade, ledger, ending | M4 | 99 % (night, arcade) | 1 | 21 → 15 | 8.4 |

Event kinds spotted (`events.json`, 242): ambience 79, foley 63, impact 37, paper 24, highlight 16, count 13, silence 7, mood 2, flow 1. Skipped (146): 80 "not one of the 3 essential sounds" (D-73), 31 night rain (D-77), 26 "hand on the table under the voice" (D-69), 8 repeated marker, 1 mood.

### Findings

**SD1 The characters make no sound (M, major).** 63 foley events were spotted (footsteps, carry, put down, cup, chair); **0 are in the mix**: D-73 kept only typewriter key, stamp and paper slide. The 168 gestures of Part 1 happen in silence, so the characters have no weight and no contact with their world. This is a direct cause of "animation not captivating". → **add** a small body foley set to the channel kit (steps on wood, cloth, object down, chair, cup), 1–3 per scene on the gestures that matter, not on every move.

**SD2 The remaining SFX tell the documents, not the people (M, major).** The three kept sounds are all paper/office sounds: ≈ 30 audible hits in 11 min 27 s on the SFX stem; S02 and S03 have **none**. The counters (13 events) and highlighter (16) are silent too. The sound design follows the data track; the human story (childhood, the idea at the diner, bet one in the workshop) has no sound events. → spot by **dramatic moment** (one sound per turn of the scene), not by on-screen object.

**SD3 The night acts lost their sound world when the rain was removed (M, major).** Ambience is audible 2 % of S03, 9 % of S09, 29 % of S04, 37 % of S01 and S10, against 99–100 % in the daylight scenes S06, S07, S11–S13. AMB_01 rain (31 events) was removed after the final mix (D-77) **with nothing in its place**. The crisis scenes — the darkest on screen (L3 F4.1) — are also the emptiest to the ear: the most dramatic part of the film has music + voice only. → each set gets its own room tone (workshop: lamp hum, clock, street far away); replacing a removed bed is part of the removal.

**SD4 The workshop, the main set, has no sound of its own (M, minor/major).** It appears in 9 of 13 scenes; the ambience list has diner, school, office, keynote, arcade, fans, but no workshop ("shelf room tone" spotted, then skipped). The lamp hum (LGT_01) is used twice. → a workshop tone is the first item of the channel kit (reused in every video that has a "lamp" set).

**SD5 One music track covers 57 % of the film (M, major).** M1 "Thriller Ambient" runs 0:00–4:06 and 6:03–8:26 (6 min 29 s) under scenes as different as the childhood road, the diner idea, the Sega wait, the crypto bedroom and the rivals' letters. Music changes by **act** (4 cues), not by scene turn: "bet one scored (lost)" at the end of S05 and "bet two scored" in S06 have no musical punctuation beyond the stamp. The one scene where sound *makes* an event is S11 (riser + tape stop at 9:07): the best sound moment of the film. → a cue (or a change in the same cue: stop, drop, swell) at each scorecard verdict and at each scene turn; 6–8 cues instead of 4; reuse the S11 device (build → hard stop) once or twice per video.

**SD6 The voice never lets go (M, major).** Voice-free time: 65 s in 11 min 27 s; longest pause **5.6 s**. Voice level is −16 dB RMS in every scene (±0.3 dB): no closer/quieter moment, no change of energy. Music sits 13–19 dB below the voice and ducks a further 4 dB; ambience runs −33 to −49 dB. The picture never "takes over" with sound alone (D-40 silences exist only as short gaps, 7 spotted). With L3 F5.1 (LRA 2.4 LU) this makes the film flat. → 2–4 moments per video where the voice stops ≥ 3 s and sound + picture carry the beat (verdicts, the stamp, the coin); vary the music level by scene, not one gain for all.

**SD7 The scorecard has a sound, the coin does not (M, minor).** The stamp (SFX_07) is used 5 times, on the ledger verdicts: a good, recognisable device → **keep**, it pairs with the Bet ledger (L3 F3.3). But S13 is titled "The coin in the air" and **no coin sound was spotted or used** (no "coin" in `events.json`; SFX_16 "coins" was listed for the Microsoft money and dropped). The channel's name and its final image have no sound signature. → a dime sound (spin, fall) as the channel's sonic logo, at the end of every video and maybe at the hook.

**SD8 What works (M).** Clean levels and no masking of the voice; the day switch (S06 birds + M2) is heard clearly as relief; the diner and playground ambiences place S02 well; S11 riser and tape stop; the stamp on verdicts.

### Link to the images (A)
Where the picture is weakest — dark Lamp scenes, static camera, silent gestures — the sound is also weakest (S01, S03, S04, S09, S10). Sound and image were spotted and judged separately (events from the picture lock, then 3 SFX types kept by rule), so neither layer compensates for the other. A scene-by-scene pass that asks "what is the event of this scene, and how does it look *and* sound" would fix both at once.

### Recommendations (for Franco; ⚑ = touches his choice)
1. **Channel sound kit** built once (L3 F5.2): workshop tone, 1 tone per recurring set, body foley (steps, cloth, object down, chair, cup), stamp, paper, counter tick, **dime spin/fall**. ⚑ D-73 "3 SFX max" becomes "≤ 3 at once" rather than "3 types for the whole video"?
2. **Spot by dramatic moment**: 1–3 events per scene, chosen with the picture (scene event, verdict, reaction), 15–30 per video instead of 242 spotted / 99 used.
3. **No hole after a removal**: a removed bed is replaced in the same round (D-77 rain).
4. **Music per scene turn**: 6–8 cues, a stop or a swell at each verdict; reuse the build → hard stop device.
5. **Silences that act**: 2–4 voice-free moments of ≥ 3 s per video; target LRA ≈ 4–6 LU (A, to validate on 002).

## Résumé pour Franco (FR)
- Les personnages paraissent peu finis parce qu'ils sont fabriqués en code avec quelques formes simples (tête et corps en œuf, aplats, une ombre), qu'ils ne reçoivent pas la lumière du décor et qu'on les voit surtout de loin.
- Les gestes manquent de finesse : 20 gestes génériques, une seule courbe de mouvement, aucune anticipation, tout au même tempo, choisis pour illustrer la phrase et non pour jouer une intention.
- Les personnages sont muets : 63 bruits de corps prévus (pas, objets, tasse), aucun dans le mix final (règle des 3 sons, D-73).
- Les 3 sons gardés (touche, tampon, papier) racontent les documents, pas les gens ; S02 et S03 n'ont aucun bruitage.
- Les scènes de nuit, les plus dramatiques, ont perdu leur fond sonore avec la pluie (D-77) et rien ne l'a remplacée : 2 % d'ambiance audible en S03.
- Une seule musique couvre 57 % du film ; elle change par acte, pas aux moments clés. La montée + arrêt net de S11 est le meilleur moment sonore.
- La voix ne s'arrête jamais plus de 5,6 s : l'image ne prend jamais le relais.
- Le tampon des paris marche ; la pièce (« The coin in the air », le nom de la chaîne) n'a aucun son.
- Proposition : un kit sonore de chaîne (atelier, pas, objets, pièce), 1 à 3 sons par scène choisis avec l'image, une musique qui ponctue les verdicts, 2 à 4 vrais silences.
