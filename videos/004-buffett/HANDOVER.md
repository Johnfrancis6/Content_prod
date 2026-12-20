# 004-buffett — handover (block C session 1 done, 2026-12-20)

## Done (C 1)
- **Script v2** `02_story/script.md` → `script.json` v8 (`wd-validate convert` OK): 14 parts, 48 blocks = the 42 approved phases (D-100), 1,758 words, 103 lines; ≈ **796 s (13 min 16 s)** = speech at 160 wpm + 0.5 s gaps + 85.5 s of action silences. Treatment per block in its first `> show:` (STICKER / TOON / DECOR + bg file). D-99: NARRATOR + CH07 (V-INTER) only; each CH07 line has a `> beat` naming who mimes.
- **Hook**: central question at ≈ 26 s, title promise at ≈ 35 s (E11). Single running phrase: "never lose the basket"; every loss = a rotten apple (device opened in B06.04).
- **Fact-check C1** (subagent, `02_story/factcheck_C1.md`): 0 blocking, 2 major, 10 minor, all applied. **Braintrust C1** (`02_story/braintrust_C1.md`): 8 major, 7 minor, 14 applied (one partly: Stanton stays on V-INTER per D-99, with a narrator cue), 1 open (length). Notes N0020–N0046 in `notes.json`.
- **facts.json v3**: F029–F035 added from SRC13 / SRC11 / SRC10 / SRC04 (confirmed by the fact-check); F028 day contested (voice says "That September"); F010 wording ("about twice the value: some $200 billion more"). E3 quote settled: "the dumbest stock" only.
- `02_story/script_changes_fr.md` (for Franco), `04_audio/voix_V-INTER_brief_fr.md` (V-INTER brief, French: recommended older man, light Southern US accent; option: woman, General American; 4 tone clips + sample to `channel/v_inter/`).
- Sources copy used: Drive `videos/004-buffett/sources/` (rclone).
- `wd-validate video`: OK; non-blocking v2 indicators still fail: S2 (dialogue 10 %, expected under D-99), S4 (longest stretch without relaunch 164 s), S5 (one sentence with two figures: Irish banks, kept), S7 (Franco's hook OK, asked at V3).

## Open for Franco (asked 2026-12-20)
1. **Length target**: accept 13–14 min (recommended, D-94) or add one documented win scene (e.g. Coca-Cola 1988) in C 2 with a quick check (N0036, open, major).
2. **V-INTER voice**: pick old man / Southern (recommended) or woman / GA; drop `VINTER_calm|irony|reveal|tension.mp3` + `VINTER_sample.mp3` in Drive `channel/v_inter/`, with voice name + tool (licence).
3. 1985 set: transcript says the interview was in Buffett's office; studio kept as staging unless he wants a new "office 1984" background.
4. V2 score/sentence/minutes (optional, still missing).

## Note from B 1 for C 2 (2026-12-20, after the system v3.2 session)
- System v3.2 is in (D-102…D-108): generated thumbnails, loosened rules, bible rewritten. Read the new bible parts you need.
- 3 generated T1 thumbnails: `07_publish/thumbnails/T1_gen_A/B/C.png` (Drive, media.json). **Franco picked B** (Buffett burning a banknote, big 'RULE #1', dark red; N0047); A = Test & Compare variant. The hook (A2–A3) should show Buffett holding a burning bill, as on B.
- `research_notes/yt/warren-buffett_2026-12-20/report.md` shows news videos on Buffett's death (1 Dec 2026, already verified: F001) and on **his will (15 Dec 2026)**. The will is not in `facts.json`: if the script uses it (hook or ending), research and add it as a new fact with a quick independent check (overview rule 2a).

## Next step: C 2 (voice), when Franco's files are there
- Check narrator tone clips (`channel/narrator/narrator.json`) and V-INTER clips; blind A/B of the two voices on one sentence.
- Generate every line from the clip of its tone (not one clip for all); Whisper check E6; `04_audio/lines.json`, Drive + `media.json`; licence entries.
- If Franco picks "add a win scene": research + facts + quick check, script v3, convert, then voice.
- C 3–4 (animatic): add `@remotion/three@4.0.548`, `three@0.170.0`, `@react-three/fiber@9.1.2` to `system/remotion/package.json` (render needs `--gl=swangle`); one composition per block; Buffett variants 1964/1985/child to render; actions for static phases (B12.01 etc., N0046 · static phases).

## Next session's prompt
"Tu es la session 004-buffett · C 2 de Whose Dime (v3.1). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Démarre comme docs/v3/sessions.md ; lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/C.md, docs/v3/channel/sound.md, puis videos/004-buffett/HANDOVER.md. Vérifie que Franco a tranché la durée et déposé la voix V-INTER (Drive channel/v_inter/) ; sinon, demande-les-lui et arrête-toi. Fais la session 2 du bloc C : les voix (narrateur + V-INTER, D-99), chaque réplique depuis l'extrait de son ton, contrôle Whisper E6, lines.json, Drive + media.json, licences. Ne touche pas à videos/003-nvidia/. Reste dans le tour pendant les tâches longues. Committe et pousse sur claude/zealous-hopper-deag6z (git pull --rebase avant). Parle à Franco en français."
