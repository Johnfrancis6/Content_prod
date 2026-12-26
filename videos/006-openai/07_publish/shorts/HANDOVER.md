# 006-openai · Shorts — handover (2026-12-24, plan v3 validated)

## Franco
- 2026-12-23: « Je veux que les shorts parle plus de la concurence entre open ai et anthropic , les faits actueles et tres prisée, le model economique de open ai ». Plan v3 answers this.
- 2026-12-23: « Je valide, Shorts avant »: 6 scripts validated, S1 to S5 before the long video, S6 after. No separate verdict on the drawing style.

## Done
- Plan v3 (`../shorts_fr.md`), 6 scripts v2 (116–123 words, ≈ 46–49 s estimated), voice texts, `faits_shorts_fr.md` (SF01–SF12, pages read 2026-12-23).
- **Numbering changed**: the donation box is now S6. Its silent draft v1 (made as S1, old ending) is on Drive `07_publish/shorts/draft/006-openai_S1_draft_v1.mp4`. Code `system/remotion/src/shorts/Short006S6.tsx`, composition `Short-006-S6` (render ≈ 57 s).
- Five earlier scripts kept in reserve (commit 7489004).

- 2026-12-24: independent check done, scripts v3 (116–127 words), SF13–SF16 added. Corrected: S1 "doubled" (stalled since), S2 fall (−11 % on closes, then +11 %), S4 tagline (online version only) and ad pace, S5 Ramp (Anthropic still leads).
- S1 animated: `Short006S1.tsx`, composition `Short-006-S1`, on Drive `draft/006-openai_S1_overtake_draft_v1.mp4` (silent, estimated timing). Shared sets in `sets.tsx`.

- 2026-12-24, Franco in the channel session: « utiliser les voix disponibles » → no recording; narrator clips cloned (`system/remotion/src/shorts/sound/README.md`). S1 (49.6 s) and S2 (45.7 s) have voice, music and sounds: Drive `draft/006-openai_S1_v1.mp4`, `draft/006-openai_S2_v1.mp4`. Words checked by Whisper (acting not judged), −14.1 LUFS.

- 2026-12-24, Franco: « Oui, fais la suite » (S1, S2 voice and sound OK), then « les musics seront changee plustard. Fait uns des shorts en style explainer : un personage qui explique la facon dont open ai perd de l'argent d'une maniere simple et assz detaille. » → S3 is now that explainer (presenter: The Blasé, one dollar against its costs, F066). The old S3 "three cash registers" (script only) is kept at the end of `scripts_fr.md`.
- S3 (63.2 s), S4 (50.1 s), S5 (46.6 s) made with voice, music, sounds: Drive `draft/006-openai_S3_v1.mp4`, `S4_v1`, `S5_v1`. S2 re-made because its last line announces the explainer: `draft/006-openai_S2_v2.mp4` replaces `S2_v1`. Words checked by Whisper, −14 LUFS, frames inspected. Shared edit in `edit.tsx`.

- 2026-12-24, Franco in the coordination session (relayed): « la longue vide d'open  ai est a  rafiner. La narration et les animations sont a rafiner. ameliore la qualite de l'animation. inspire toi des conseils de grands  youtubeurs quelle  est leur methodes d'animation veille a la coherence du timing .  si  certains principes ont ete  oublier lors de la conceptions du contenu  veille a sa correction pour un  rendu plus agreable .  Fait de meme pour les autres contenus ». Timing pass on S1 to S5 (method: `research_notes/concurrence/youtubers_method_timing_2026-12-24.md`), wording and takes unchanged:
  - Found: every pause was 0.32 s; events sat on an estimated share of the line, not on the word; S5 had long quiet shots.
  - Now: pauses chosen in `sound/pace.json` (0.3 to 0.8 s between lines, holds inside lines); start of every word measured (`w` in the timing files); each event cued by word, `on('L6', 'gone')`; arrivals with overshoot, public jumps on impacts, music stops before two reveals.
  - Checked: no still stretch over 2.5 s (`fps=5` pixel difference), frames at 2.5 to 4 per second read, words heard again by Whisper on the final voices.
  - Drive `draft/`: S1_v2 (53.6 s), S2_v3 (49.9 s), S3_v2 (69.2 s), S4_v2 (54.2 s), S5_v2 (49.5 s); they replace the versions above. Use the same method for S6.

- 2026-12-24, Franco on the timing pass: « Oui, fais le Short 6 ». Done: S6_v1 (54.1 s), voice + sound, new ending (question, then subscribe button and "the full story" on a TV; old wheel scene removed), all cued by word.
  - Defect found while making it, also in S1 to S5 as delivered above: about 20 inserted pauses cut a running syllable. Rule now in `make_short.py`: a pause is added only where the voice dips by itself (24 dB under speech), else the sentence stays in one breath (printed NO GAP). Lines without a dip need a new take to get a pause.
  - Drive `draft/`: S1_v3 (53.2 s), S2_v4 (49.3 s), S3_v3 (67.5 s), S4_v3 (52.9 s), S5_v3 (48.9 s), S6_v1; they replace every earlier version. Wording and takes of S1 to S5 unchanged.

- 2026-12-24, Franco: « n'oubli pas les  version francaises ». Done: the 6 Shorts in French (French narrator D-115, captions, on-screen texts, every event cued on the French words; method in `sound/README.md`). Drive `draft/006-openai_Sx_FR_v1.mp4`: S1 53.6 s, S2 49.2, S3 67.7, S4 57.4, S5 50.5, S6 53.6; voices `voice/SHORT_006_Sx_FR_v1.wav`.
  - Checked: words of the final mixes heard by Whisper (differences are homophones or number spellings), frames read, −1.4 dBTP or lower, no still stretch over 2.6 s, English pictures unchanged. Acting not judged by ear.
  - The French texts say "tu" (as validated); the long video says "vous".

- 2026-12-24, 13:05 UTC, Franco in the channel session: « piste audio française, et remplacer tu par vous ». 15:23 UTC, in the coordination session, to « bruitages plus fins d'abord, ou OK comme ils sont ? »: « Shorts OK ». Read together: English Shorts published as they are, French as an audio track with "vous".
  - French tracks made (`sound/README.md`, last section): same length as the English files, line starts on the English ones (0.26 s late at most), every word heard by Whisper in the final mixes, −14 LUFS, −1.5 dBTP. Acting not judged by ear.
  - Shortened or changed lines: `sound/fr_track_lines.py`. Content lost: S4 "labeled" (still on the English screen).
  - Publishing folder on Drive: `00_PUBLISH/shorts/` (`en/`, `fr/`, `guide_shorts.md`). Sources: `publish/` here (`make_texts.py`, `make_srt.py`, guide). English files identical to draft S1_v3, S2_v4, S3_v3, S4_v3, S5_v3, S6_v1.
  - S2 re-read on 2026-12-24: closes of 18 to 23 December unchanged (StockAnalysis, Yahoo), no news found of OpenAI's round closing. Audio tracks on Shorts: YouTube Help 13338784 read the same day (channels with Advanced features).

## Waiting for Franco
- **ON HOLD since 2026-12-26 (D-139): no more « next Short », spoken or written.** S1 to S5 end with it (voice + `NEXT SHORT` on screen, English and French); S6 does not. Franco decides: correct them or leave them. No work before his answer.
0. His OK on the six thumbnails (his Gemini images + `thumbnails/compose.py`, on Drive `00_PUBLISH/shorts/thumbnails/`).
1. His ear on the French tracks.
   - 2026-12-24, Franco: « Pistes françaises OK » (asked about S1 and S2; S3 to S6 not named).
2. Music decided 2026-12-24, Franco: « Garder les musiques » → the two Pixabay tracks stay (LIC-PIX-0002 / 0003). Terms and FAQ re-read 2026-12-24: commercial video use allowed, no credit; some tracks are in Content ID (a claim is not a strike; dispute needs the track page URL). Still missing: title and page of both tracks.
3. The links once online.

## Next step
1. His remarks, English and French.
3. Only if he changes his mind on the music: change MUSIC / TENSE in `make_short.py`, rerun `plan` and the mix only, English and French (no picture render).
4. S2: recheck price, market value and OpenAI's round on publication day (SF01, SF03, F038).
5. Sets: stand-ins today; generated ones later (D-113).

## Watch
- Safe area 840 × 960 px from (48, 288), strictest third-party figure; check on a real phone.
- Claude is made by Anthropic: keep both sides in every rivalry Short.
- Own files only (D-118). `media.json`, `licences.json`: append after a pull. No upload to YouTube.

## Prompt for the next session
« Tu continues les Shorts de 006-openai (D-118). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, videos/006-openai/07_publish/shorts/HANDOVER.md, puis shorts_fr.md et scripts_fr.md. Fais « Next step ». »
