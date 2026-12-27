# 009-jet-engines — handover (final film made, V4 approved, 2026-12-27)

## Franco's words (copy into every handover)
- Subject « Moteurs d'avion » (N0001); « Valider l'angle » (N0002); « Valider angle et 2 3 5 » (N0003): angle 1 « La même perte », thumbnails N2 (default), N3, N5 with their titles.
- « je valide . Mais veille a ce que les explication soient bien elaboree  comme dans ma video avec asml » (N0004).
- « Valider avec la scène M », to « Valides-tu le script, avec la scène M et les 4 passages en 3D ? » (N0035, N0036).
- « continue le process jusqu'a la video finale » (N0037): no stop between the steps. It is not a V3 or V4 approval, nor an approval of the French text.
- « je valide .mais refais  moi  ecouter les differents sont . certains  sont a enlever ( je parle des musics) » (N0038): V4 approved, except the music; six tracks sent to him alone, he says which go.
- « tension est relver  comme claimed » (N0039, D-141): `4_tension` removed, EN and FR mixed again.
- « Garder les 5 musiques » (N0040): music settled.

## Done
- English voice: 126 lines, 15:06, Qwen3-TTS seeds 1235 and 1237, Whisper checked; question at 18.2 s. `02_story/rhythm_map.md`.
- Picture: 14 scenes in code (`system/remotion/src/v009/`, `system/v3/a009.mjs`), three calls, four 3D passages (`06_tests/blender/`); 15:15, E7 pass.
- Sound: `06_sound/final_mix.py`, 13 new CC0 sounds (LIC-FS-0077 to 0089); -14.3 LUFS, -1.6 dBTP.
- Package: `07_publish/build.py`, clearance 0 fail; Drive `00_PUBLISH/`.
- French track (D-111): 126 lines, all fit the English timing (at most x1.12), mixed at -14.3 LUFS; text not reviewed by Franco (three wordings changed, `04_audio/fr/changes_fr.md`).

## Careful
- The 1971 losses were forecasts; « at or near a loss »; nothing proves what the passenger pays; the counter shows red or green, never an amount; birthday and insurer sums labelled "example"; invented lines never shown as real quotes; real bosses named, not drawn.
- Independent workshops exist; the engine shortage has several causes; the Pratt bill is compensation for a defect.
- `LIC-GEM-0009` is still `to_check` (Gemini image terms).
- Rendering the picture again needs `system/remotion/public/v3/009-jet-engines/` (git-ignored): voice.wav, `student/` and `profile.png` (from 008's `public_v2.tar` on Drive), 3D frames (made again by `passages.py`, about 30 min).

## Next step
1. Franco uploads, private first (rights check). Any music change: `BEDS` in `06_sound/final_mix.py`.
2. He follows `07_publish/upload_guide.md`; check the news that day.
3. Shorts later, in their own session (D-139).
