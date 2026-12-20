# 003-nvidia · handover (block D session 3 animation pass → next: sound mix on v5, waits for Franco's music), 2026-12-20

## Done (block D, session 3 — animation refinement)
- **Franco** (2026-12-20): no list of his own, "fais ta revue"; keep the quote marks in B01.02; delete final v2/v3 (done on Drive, `media.json`; notes N0064–N0066).
- **Review**: contact sheets of 3 frames per shot for all 235 shots of v4, section by section; fixes in `05_production/direction/S01…S10.json`, each section rendered alone and checked in stills. Timing unchanged (no shot start/end, voice or line moved). French list of every fix: `views/D3_corrections_fr.md`.
- **Tool fixes**: `make_shots.py` and `check_v3.py` aim at a walker where he is at the shot start (Jensen's close-ups at 0:22 and 12:42 were half off frame); `kit.tsx` gauge label white with a dark halo (was unreadable on dark sets). `check_sheets.py` ok.
- **Final picture v5**: Drive `05_production/003-nvidia_final_v5_1080p.mp4` (id 1POQuIXyX8Locul3_6H_A5ETr6KwAL5zQ, sha256 42d300b4…, `media.json`) = 10 section renders concatenated (29,338 frames, same as v4), audio stream copied from v4; full decode without error.
- **E7** (`check_v3.py --video` v5): pass, 0 fail; black 167.4–169.1 s is the intended black set.
- **E3**: independent subagent on 245 texts / 197 frames: wording 0 fail; 9 picture fails found, fixed, re-checked 9/9, 0 new (`05_production/checks/E3.json`, minor warnings listed there).
- Commits 0b7… → this one (`git log --oneline | head -20`).

## Done after: sound mix on v5 (2026-12-20)
- Franco dropped MA (156 s), MB (107 s), MC (30 s, looped) in Drive `inbox/sounds/003-nvidia/` (copied to `06_sound/sounds/`). Mix: `mix_v3.py` on v5, 95/95 events placed, then +0.9 dB trim: **-14.0 LUFS, -2.4 dBTP** (`06_sound/measured.json`). Drive `06_sound/v2/003-nvidia_mix_v2_1080p.mp4` (`media.json`), FLAC stems in `06_sound/v2/stems/`.
- **Waiting for Franco**: the 3 music sources (for `channel/licences.json`) and the mix score 1–5 + one sentence (then `sound_lessons.md`, E8).

## Franco, 2026-12-20 (after the mix)
- « on garde cette video telle quelle » : picture v5 + mix v2 are final (N0067). Music: Pixabay (LIC-PIX entries in `channel/licences.json`, track page URLs still to note). No mix score given.
- His remarks became **D-110** for the next videos (sound on writing/pop-ins/contacts, characters do not wait for the narrator, more illustrative story); 003 is not changed.

## Next: block D session 4 — packaging (003 had no P stage: titles and thumbnails are chosen now)
- Final file for publication: `06_sound/v2/003-nvidia_mix_v2_1080p.mp4` (Drive id 14K5MQ4-fJW5ryHs0dMUhsq9iNJKBEmMC).
- Steps (`docs/v3/blocks/D.md` step 3–4): 10–30 titles by category + 2–3 thumbnail concepts described in French → Franco picks; build 3 thumbnails; description with sources + chapters; English subtitles (from `04_audio`/lips timing); end screen + playlist; 2–3 Shorts; E9 clearance; Drive `videos/003-nvidia/00_PUBLISH/` (final mp4, thumbnail, subtitles, description, titles, upload guide) + `docs/` + `README.md`; V4.
- Open: Pixabay page URLs for MA/MB/MC; F006 source gap (The Information, Nov 17).

## Next session prompt
« Tu es la session bloc D, session 4 (packaging et publication) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/D.md et videos/003-nvidia/HANDOVER.md. La vidéo finale est 06_sound/v2/003-nvidia_mix_v2_1080p.mp4 (image v5 + mix v2, gardée telle quelle par Franco). La 003 n'a pas eu d'étape P : propose d'abord à Franco les titres par catégorie et 2–3 miniatures décrites en français, puis construis le paquet (miniatures, description avec sources et chapitres, sous-titres, écran de fin, Shorts), E9, le dossier Drive 00_PUBLISH/ et V4. Committe et pousse sur la branche claude/zealous-hopper-deag6z. Parle à Franco en français. »
