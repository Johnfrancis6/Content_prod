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

## (old) sound mix steps
- Drive `inbox/sounds/003-nvidia/` still has no `MA`/`MB`/`MC` (checked 2026-12-20 ~01:05 UTC).
- When they are there: `python3 videos/003-nvidia/06_sound/make_voice.py DIR` (DIR holds `voice.wav`, `anchors/`), copy `06_sound/sounds/*.wav` and Franco's three files into DIR, `python3 system/sound_v3/mix_v3.py videos/003-nvidia/06_sound/sound.plan.json DIR OUT --video 003-nvidia_final_v5_1080p.mp4` (animatic timing unchanged: no need to re-run `build_plan.py`). Register the music (source + licence) in `channel/licences.json`; ask Franco the mix score (1–5); E8.
- Then block D session 4: packaging (thumbnails, description, chapters, subtitles, Shorts), upload folder `00_PUBLISH/`, V4.

## Open for Franco
- His 3 music files MA (tension), MB (story/energy), MC (grave) with source; a look at v5 (`views/D3_corrections_fr.md`); F006 source gap (The Information, Nov 17) still open.

## Next session prompt
« Tu es la session bloc D, session 3 bis (mix son sur la v5) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/D.md, docs/v3/channel/sound.md et videos/003-nvidia/HANDOVER.md. L'image finale est 05_production/003-nvidia_final_v5_1080p.mp4. Vérifie que Franco a déposé MA, MB, MC dans Drive inbox/sounds/003-nvidia/, puis refais le mix sur la v5 (make_voice.py, mix_v3.py), enregistre les licences, demande la note du mix (1–5), E8. Reste dans le tour pendant les longs rendus. Committe et pousse sur la branche claude/zealous-hopper-deag6z. Parle à Franco en français. »
