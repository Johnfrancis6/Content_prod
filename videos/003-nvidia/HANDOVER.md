# 003-nvidia · handover (block D session 1 done: final picture → next: sound), 2026-12-18

## Done (block D, session 1 — picture)
- **Final picture v3** (current), 1080p, 977.9 s, voice + the three hook anchor clips: Drive `videos/003-nvidia/05_production/003-nvidia_final_v3_1080p.mp4` (id 1BuMlxNUXPTIS0bwN9ZOUFIgTQOzie1GR, `media.json`). v2 = same picture without the anchors.
- **Anchors** (C 3, Franco: existing channel voices): `direction/meta.json` `clips` → `animatic.json` `clips` (make_shots.py), played in both compositions; anchors a1–a3 lip-sync to `05_production/lips/A1–A3.lips.json`. Same 235 shots and timing as animatic v2 (checked: `animatic.json` shots identical before/after), voice offset 3.0 s.
- **How**: `Final-003` composition (`system/remotion/src/v3/Animatic.tsx` `Final`, `Root.tsx`) reuses the animatic data with the final look (`FinalLook` context in `kit.tsx`: wall light, wainscot, skirting, floor boards; chalk smudges and tray; ruled paper; phone status bar; sticker drop shadows on cards; cards and badges fit their text; contact shadows under characters; vignette; no shot label). The animatic render is unchanged.
- **Lip-sync**: `system/characters/lipsync.py` on Drive `04_audio/voice.wav` → `05_production/lips/voice.lips.json` (new schema `lips`); `make_shots.py` now writes `says` (real voice lines) per actor; those mouths follow the voice (`lipsAt`), others keep `talk()`.
- **E7 pass** on the final file (`checks/E7.json`: 0 fail; black 167–169 s is the intended title card).
- **E3 pass** (`checks/E3.json`): independent subagent on all 248 texts vs `facts.json` found 2 fails (Nvidia paraphrase shown as a quote; "record close") and warnings; all fixed in the direction files (text only). Frame check of 197 frames (`system/v3/frames_e3.py` contact sheets) found 4 placement defects, fixed, re-rendered, verified.
- Commits 9d7ce0f … (this one). Render cost measured: ≈ 18 min for 978 s at 1080p, 4 CPU, 0 API calls.

## Next: block D, sound (card `docs/v3/channel/sound.md`)
- Picture is done in one session; the second picture session is not needed (saves one session).
- Write `06_sound/sound.plan.json` → `sound_plan_fr.md`; ask Franco for his files (Drive `inbox/sounds/003-nvidia/`). The three anchor voices (Franco: "prends des voix déjà existantes", Drive `04_audio/anchors/A1-A3.wav`) are already in the final picture v3 at 0.2, 1.15, 2.35 s: keep them, do not add them twice; balance them in the mix. Still to ask: optionally a news jingle.
- Mix on the final picture (`mix_v3.py`), E8.

## Open for Franco (not blocking)
- B01.02 keeps the narrator's ironic `"on holiday"` / `"taking a step back"` in quote marks (not attributed to anyone). OK, or italics?
- Key images (overview rule 4): none generated; the sticker sets are drawn in code. Say if a scene deserves one.
- F006 (Nov 17, The Information, Alibaba) rests on a contested Wikipedia-only source: research gap.
- Character sheets of the new people are still not on Drive `channel/characters/`.

## How to work
- Voice + lips: `rclone copy wddrive:videos/003-nvidia/04_audio/voice.mp3 system/remotion/public/v3/003-nvidia/` (delete that folder before `wd-ci`: it has no README).
- Change a text or place: `05_production/direction/Snn.json`, then `python3 system/v3/make_shots.py videos/003-nvidia`; re-render `Final-003` (`05_production/README.md`).
- Stay in the turn during long renders.

## Next session prompt
« Tu es la session bloc D, session 2 (son) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/D.md, docs/v3/channel/sound.md, channel/sound_lessons.md et videos/003-nvidia/HANDOVER.md. L'image finale est faite (Drive 05_production/003-nvidia_final_v3_1080p.mp4, voix + présentateurs du hook). Écris le plan son, demande ses fichiers à Franco, puis mixe sur l'image finale (E8). Reste dans le tour pendant les longs rendus. Committe et pousse sur la branche claude/zealous-hopper-deag6z. Parle à Franco en français. »
