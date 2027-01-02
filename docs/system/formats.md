# Exchanged files: tree, naming, formats

Every format has a JSON Schema in `system/schemas/` (restructuring session, 2026-12-04). A file that fails its schema is refused before any handoff: `python3 system/bin/wd-validate video videos/NNN-slug` (schemas, links between files, blocking criteria; `--help` for the other commands).
All examples below are **invented** to show the shape; they are not facts, and the slug is not the pilot. Every example passes its schema (checked by `system/tests/`); hashes are full 64-character values, never abbreviated.

## Tree
```
Content_prod/ (Git)
├── system/  skills/wd-*/ · schemas/ · remotion/ · colab/qwen_tts.ipynb · bible.en.md (copy of docs/system/bible.en.md)
├── channel/ narrator/narrator.json (A4) · lexicon.tsv (A4) · licences.json (A5) · sound_kit.json (A4, kit manifest, lot U5) · fingerprints.jsonl (A5) · errors.jsonl (producer)
└── videos/NNN-slug/
    ├── state.json · notes.json · validations.json · media.json · evals.json   (producer)
    ├── views/scorecard.md                                           (generated: wd-validate scorecard)
    ├── 00_brief/brief.md                                            (Franco)
    ├── 01_research/ facts.json · dossier.md · calc/ (A1) · counter_check.md (fact-check)
    ├── 02_story/ plan.md · script.md · script.json (A2) · ear_proposals.json (A4/A2) · colour_script.json (A3)
    ├── 03_cast/ cast.json (A2 story · A4 voice · A3 look) · voice_briefs.md (A4)
    ├── 04_audio/ table_read.json (A4, stage 06) · lines.json · blocks.json · words.json · choices.json (v4 voice: takes, silences) · old_timeline.json (A4, v3 timing: system/v3/README.md) · fr/{lines_fr,words_fr,measured_fr}.json (French audio track: system/sound/README.md)
    ├── 05_production/ storyreel.json (A3, stage 06) · shots.json · assets.json · prompts/batch_NN.md · reports/ (A3) · v3: direction/Snn.json · animatic.json · checks/ (block C)
    ├── 06_sound/ events.json (A3) · mix_rules.json · mix.json (A4)
    └── 07_publish/ clearance.json · publish.json · fingerprint.json · subtitles.srt (A5)
Drive WhoseDime/videos/NNN-slug/: inbox/ · sources/ · cast/ · images/ · audio/{lines,blocks,table_read}/ ·
    storyreel/ · renders/blocks/ · renders/picture_lock.mp4 · sound/ · final/ · views/
```

## Naming
| Object | Id | Object | Id |
|---|---|---|---|
| Video | `NNN-slug` | Character | `CH01` (`NARRATOR` reserved) |
| Fact / colour / source | `F001` / `C001` / `SRC01` | Shot | `SH02.03.01` |
| Section / block / line | `S02` / `B02.03` / `L02.03.04` | Visual asset | `A0001` |
| Sound event / note | `E0001` / `N0001` | Franco's drop | `<id>_<free>.<ext>` |
| Version | suffix `_vN` | Evaluation criterion | stage-card id (`R1`, `S3`…) |

Times are in **seconds**, with 3 decimals, counted from the start of the video. Remotion converts them to frames at 30 fps.

## `facts.json` (A1)
```json
{"video": "001-example", "version": 3,
 "sources": [{"id": "SRC01", "kind": "primary", "title": "Form S-1", "publisher": "SEC EDGAR", "url": "https://www.sec.gov/…",
   "accessed": "2026-12-05", "file": "sources/SRC01_s1.pdf", "sha256": "e6c2447685dd856a6e4dbabbf27df321699fcdb15447bc8d240dce55f301fafc", "read_in_full": true}],
 "facts": [
  {"id": "F012", "type": "fact", "claim": "Consortium invested in the company", "value": 9.3, "unit": "USD bn",
   "as_of": "2018-01-18", "quote": "…exact sentence…", "source": "SRC01", "locator": "p. 142",
   "status": "verified", "risk": "sensitive", "wording": null, "calc": null, "counter_check": "confirmed"},
  {"id": "F020", "type": "allegation", "claim": "Regulator alleged misleading statements", "quote": "…", "source": "SRC04",
   "locator": "§12", "status": "contested", "risk": "sensitive", "wording": "the regulator alleged that…", "counter_check": "confirmed"},
  {"id": "F031", "type": "estimate", "claim": "Loss per ride, 2017", "value": 0.58, "unit": "USD", "source": "SRC01", "locator": "p. 88",
   "status": "verified", "risk": "normal", "calc": {"formula": "operating_loss / trips", "inputs": ["F029", "F030"], "code": "calc/F031.py"}}],
 "colour": [{"id": "C003", "level": "B", "claim": "Board members privately doubted the plan",
   "wording_example": "people close to the board told the Journal…", "sources": ["SRC07"]}],
 "timeline": [{"date": "2018-01-18", "event": "Consortium investment", "facts": ["F012"]}],
 "money_flows": [{"id": "M01", "from": "Consortium", "to": "Shareholders", "amount_fact": "F012"}],
 "central_question": {"question": "How did a cheap ride become a $9bn bet?", "answer": "…", "facts": ["F012", "F031"], "confidence": "documented"}}
```
Each `calc/Fnnn.py` uses the standard library only and prints the value as the **last line of stdout**; R1 reruns it (ex R2) and compares with `value` at the stored precision.
`type`: fact · estimate · allegation · opinion. `status`: verified · contested. `risk`: normal · sensitive. Colour levels A–D: bible §4. `confidence`: documented · partial · unknown. `money_flows` is optional (only when money moving is part of the story, D-37).

## `script.md` (A2, master) → `script.json` (generated)
```markdown
## S02 · The cheap ride
### B02.03 · Driver meets the city council
> where: council chamber, late evening
> who: NARRATOR, CH01, CH02
> intent: the viewer feels the driver is cornered
> recon: yes
> hook: no
> show: money flow Consortium → Company, amount [F012]
> sound: the room goes quiet before the number
> beat L02.03.03: CH01 slides the pay slip across the table

NARRATOR (tension): In January 2018, a consortium put {{$9.3 billion}} [F012] into the company.
CH02 (calm, relaunch): So every ride we subsidise… who exactly is paying for it?
CH01 (irony): Sure. Cheap for who?
```
- Line syntax: `SPEAKER (tone[, thought][, relaunch]): text`.
- `{{…}}` marks a keyword to time (a few per video).
- `> hook: yes` marks the block or blocks that form the hook.
- `> silence: 4.0` (D-40) marks a moment of silence: no voice, only the background sound; estimated seconds. A block with `silence` may have no spoken line; its seconds count in `est_duration_s` and become `silence_s` in `script.json`.
- `> timing L01.02.01: breaks 0.5 0.4; pause 0.6; rate 0.95` (2026-12-24): silences between the sentences of that line (one per boundary, `-` = as spoken), silence after it (default 0.5 s) and tempo (pitch kept). `final_voice.py assemble` applies them; without the line nothing changes.
- Accepted tones (bible §7): `calm, tension, irony, reveal, hook, question`. The list can only change in the bible.
- The converter (`wd-validate convert`) **refuses** a file that has: an unknown tone; an unknown fact id; a figure without `[F…]`; a speaker missing from `cast.json`; a forbidden tag; a line by a real person that is not their own documented words (D-48: `speech: quotes_only`, the line cites a fact of `quote_facts` whose `quote` holds the words, verbatim or cut at `…` without adding any word, in a block with `> recon: yes`); a line by a real person with `speech: none` or by an extra; a forbidden phrase. It also refuses a block without `where`, `who`, `intent`, `recon` or `hook`, a speaker absent from `who`, and any line that is neither `> field: value` nor a spoken line.
- "Figure without `[F…]`" (S1, **starting point**): every **sentence** that holds a digit, `%` or a number word (million, billion…) cites at least one `[F…]` or `[C…]`. Names are not detected automatically.
- Tones, line flags and forbidden phrases live in `system/config/script_rules.json`, a mirror of the bible that CI keeps in sync. Words per minute (`wpm`): the rate basis A4 sets (D-52); **190, measured 2026-12-05** on Qwen3-TTS 1.7B (ICL clone of the narrator sample, 191.7 wpm on 3 passages), re-measured at stage 07. Each line lasts words ÷ wpm; S2–S5 are computed from `script.json` (`system/wdlib/script_eval.py`).

```json
{"video": "001-example", "version": 7, "locked": false, "sections": [{"id": "S02", "title": "The cheap ride", "blocks": [{
  "id": "B02.03", "context": "Driver meets the city council", "where": "council chamber, late evening",
  "who": ["NARRATOR", "CH01", "CH02"], "intent": "the viewer feels the driver is cornered", "recon": true, "hook": false,
  "show": [{"text": "money flow Consortium → Company", "facts": ["F012"]}], "sound": ["the room goes quiet before the number"],
  "beats": [{"line": "L02.03.03", "action": "CH01 slides the pay slip across the table"}],
  "lines": [{"id": "L02.03.01", "speaker": "NARRATOR", "tone": "tension", "thought": false, "relaunch": false,
    "text": "In January 2018, a consortium put $9.3 billion into the company.", "facts": ["F012"], "keywords": ["$9.3 billion"], "words": 12}]}]}],
 "stats": {"words": 1630, "dialogue_share": 0.17, "est_duration_s": 652.0, "wpm_used": 150}}
```

## `plan.md` (A2 + A3): free text under four mandatory headings
`## Promise` (title idea · thumbnail idea · what the viewer will understand) · `## Shape` (device and why · hook type · point of view · ending · the cut-off line `- Cut-off: YYYY-MM-DD — on screen: "…"` · a `### Planned fingerprint` list with the 8 fields of `fingerprint.json`, `- hook: …` · a `### Dialogue budget` subsection (since stage 04, D-49): `- Spoken words: N` and a table `| Snn | who | lines | words |`, words may be a sum `47 + 6 + 14`; P7 computes the planned share, P6 skips these counts) · `## Sections` (one list line each, with its estimated time and the relaunch it carries: `- S02 · The cheap ride [0:40–1:55] — relaunch: …`) · `## Art direction` (style notes · image/code mix · colour-script summary · cast needs).
Every figure or date in `plan.md` cites its fact (`[F012]`). Checked by P1 (with ex P6), P2, P5, P8 (stage card 03); the `### Dialogue budget` subsection is kept as a writing aid (ex P7, S2 measures the script).

## `colour_script.json` (A3)
```json
{"video": "001-example", "base_palette": ["#1d2330", "#c9d4d8"], "money_colour": "#2fbf71",
 "sections": [{"id": "S01", "mood": "hook, cold night", "key": "#24304a", "accent": "#2fbf71", "light": "single hard source"}],
 "boards": "storyreel/colour_script.png"}
```
Optional: `direction` (A Lamp, B Daylight, C Print or a mix, D-43) and `status` (`draft` from A3 at stage 03, `franco_chosen` after Franco's visual session). `money_colour` is reserved for figures; check its contrast on each `key` (PI6: ≥ 3) or put the figures on a panel.

## `cast.json` (three owners) and `voice_briefs.md`
```json
{"video": "001-example", "characters": [{"id": "CH01", "label": "the driver",
  "story": {"archetype": "gig driver who did the maths", "temperament": "tired, dry, fair", "real_person": false, "lines": 9, "tones_used": ["irony", "calm"]},
  "voice": {"brief": "male, 40s, US Midwest, low-mid, unhurried, slightly gravelly", "elevenlabs_search": ["midwest", "gravelly"],
            "sample": "cast/CH01_sample.mp3", "sample_text": "…", "tone_clips": {"irony": "cast/CH01_irony.wav"},
            "fallback": "ElevenLabs direct, same voice", "licence_ref": "LIC-EL-0007", "status": "locked"},
  "look": {"style": "base D-30", "build": {"body_w": 0.92, "body_h": 1.18, "legs": 0.64}, "outfit": "faded windbreaker, cap",
           "sheet": "cast/CH01_sheet.png", "component": "system/remotion/characters/Egg.tsx", "status": "locked"}}]}
```
Story fields added by D-48: `tier` (`key` · `tertiary` · `extra`; an extra never speaks), `speech` (`none` · `quotes_only` · `free`; a real person is `none` or `quotes_only`, never `free`), `quote_facts` (the facts whose quotes hold a real person's own words), `identified_by` (caption card and one documented attribute, never exaggerated features), `silent_scenes` (documented situations where a real person acts silently, with fact ids). Example of a real person (story only): `"real_person": true, "tier": "key", "speech": "quotes_only", "quote_facts": ["F007"], "identified_by": "caption card with his name; black leather jacket in scenes after 2010", "silent_scenes": ["Denny's booth, 1993"]`.
Look fields added at stage 04 (2026-12-05): `poses`, `mouths`, `brows` (the shapes drawn on the sheet, from the bible §6 lists; `wd-validate` warns below 4 poses or 3 mouths for key and tertiary characters, ex CA4). `sheet` is a path in the video folder (`03_cast/sheets/CH01_sheet.png`, rendered from `system/remotion/src/cast/`) or in Drive (`cast/…`). Voice `status` may be `not_needed` for a character that never speaks (`speech: none`): CA1 then needs no voice lock.
`voice_briefs.md` gives each brief in English for Franco: the character, the voice style (gender, age, accent, timbre, pace), the Voice Library filters and search words, what to avoid (for a real person: anything that would sound like them), a Voice Design prompt as plan B, and a 15–25 s sample sentence in English.

## `ear_proposals.json` (A4 proposes, A2 decides)
```json
[{"id": "EP014", "line": "L02.03.01", "issue": "two numbers in one breath", "proposal": "Split the date from the amount",
  "decision": "accepted_modified", "by": "A2", "note": "kept one sentence, moved the date"}]
```

## `notes.json` (one note, one status, one proof)
```json
[{"id": "N0042", "stage": "storyreel_v1", "author": "braintrust", "to": "A2", "target": "S03", "severity": "major",
  "problem": "S03 explains the cap table before we care about the driver", "effect": "viewer drifts around 3:40",
  "suspected_cause": "relaunch comes after the exposition", "status": "closed",
  "resolution": "S03 reordered", "evidence": "script v8 diff", "closed_by": "A2", "franco": null}]
```
- Severity: `blocking` (holds the gate; allowed only from fact-check, legal and validators) · `major` · `minor`.
- Status: `open` · `closed` · `refused` (with a reason). Franco settles refused notes at the next gate.

## `counter_check.md` (fact-check, stage 02)
One entry per key fact (every `sensitive` fact + every fact of `central_question`), then the file-read log.
```markdown
# Counter-check · 001-example · facts v1
> checker: wd-factcheck · date: 2026-12-05 · copies: drive pull, R6 clean

## F012 · confirmed
- reread: SRC01 p. 142 — value, unit, date and wording match the copy
- search: (web) "consortium investment 2018 9.3 billion" → two outlets give $9.3bn; no contradiction
- search: (SRC03) "consortium" → same amount in the 10-K
- note: N0003 (minor) say "about $9 billion" on screen

## Files read
- CLAUDE.md
- videos/001-example/01_research/facts.json
```
- Heading `## Fnnn · verdict`; verdict: `confirmed` · `corrected` (the fact needed a change, sent as a note) · `contested` (a serious source disagrees; the script must attribute both).
- `- reread:` at least one (the source, the locator, what matches or not).
- `- search:` at least one, written `query → what was found` (web, or another source copy named in brackets). **K1** (ex K2) counts the key facts with a verdict, a re-read and such a search, and checks the verdict matches `counter_check` in `facts.json` once A1 has written it.
- `## Files read`: every file the checker opened in the session. K1 (ex K3) also requires 0 lines naming `dossier.md`.

## `lines.json` and `blocks.json` (A4)
```json
{"lines": [{"id": "L02.03.01", "speaker": "NARRATOR", "tone": "tension",
  "spoken": "In January twenty eighteen, a consortium put nine point three billion dollars into the company.",
  "ref_clip": "channel/narrator/tension.wav", "file": "audio/lines/L02.03.01.wav", "take": 2,
  "duration_s": 6.412, "wer": 0.0, "status": "ok"}]}
```
```json
{"video": "001-example", "sample_rate": 48000, "blocks": [{"id": "B02.03", "file": "audio/blocks/B02.03.wav",
  "start": 131.200, "end": 158.940, "lines": [{"id": "L02.03.01", "start": 131.200, "end": 137.612}],
  "keywords": [{"text": "$9.3 billion", "line": "L02.03.01", "t": 135.480}], "lufs": -16.2, "gap_after_s": 0.6}]}
```

## `table_read.json` (A4) and `storyreel.json` (A3), stage 06
The table read and the story reel live on Drive (scratch voices, never published); these two files are their record in Git.
`table_read.json` is written by `system/sound/table_read.py --record`: every line placed on the timeline (takes trimmed at −45 dB, `gap_s` between lines, each block's D-40 silence after its last line) with Whisper's word match; `flags` lists the lines under `min_match`, each with a verdict (`spelling`: every word said, Whisper spells it otherwise; `misread`: a real gap; `remade`; `open`). **T2r** reads `running_time_s`.
```json
{"video": "001-example", "script_version": 3, "date": "2026-11-02", "takes": "audio/table_read/takes",
 "mix": "audio/table_read/table_read.mp3", "model": "Qwen/Qwen3-TTS-12Hz-1.7B-Base", "voices": {"NARRATOR": "NARRATOR_sample.mp3"},
 "gap_s": 0.5, "running_time_s": 655.2, "words": 1702, "min_match": 0.95, "lines_checked": 2, "lines_at_or_above_min": 1,
 "flags": [{"id": "L02.03.02", "speaker": "NARRATOR", "match": 0.917, "heard": "The license was cheap.", "verdict": "spelling", "why": "licence/license"}],
 "blocks": [{"id": "B02.03", "start": 131.2, "end": 140.4, "silence_s": 0}],
 "lines": [{"id": "L02.03.01", "speaker": "NARRATOR", "start": 131.2, "end": 135.0, "match": 1.0, "heard": "The council voted."},
  {"id": "L02.03.02", "speaker": "NARRATOR", "start": 135.5, "end": 140.4, "match": 0.917, "heard": "The license was cheap."}],
 "scratch": "never published"}
```
`storyreel.json` is written by `system/remotion/src/reel/make_board.py`: one entry per block with its time on the reel and its still on the board. The coverage log (ex T1r, `LOG` line of `wd-validate`) = blocks of `script.json` with an entry whose `to_s` is after `from_s` and which has a still.
```json
{"video": "001-example", "version": 1, "script_version": 3, "look": "A", "timing": "measured (table read)",
 "render": {"file": "storyreel/v1/story_reel_v1.mp4", "width": 960, "height": 540, "fps": 30, "seconds": 655.2, "size_bytes": 41000000, "render_s": 900, "date": "2026-11-02"},
 "board": "storyreel/v1/board.html",
 "blocks": [{"id": "B02.03", "from_s": 131.2, "to_s": 140.4, "still": "storyreel/v1/stills/B02.03.png", "set": "room", "sensitive": ["F012"]}]}
```

## `shots.json` (A3)
```json
{"video": "001-example", "fps": 30, "shots": [{"id": "SH02.03.01", "block": "B02.03", "start": 131.200, "end": 137.612,
  "size": "wide", "camera": {"move": "slow push-in", "why": "the number is coming"},
  "layers": [{"kind": "image", "asset": "A0007", "role": "background"},
             {"kind": "character", "id": "CH02", "pose": "listening", "mouth": "audio-driven"},
             {"kind": "component", "name": "MoneyFlow", "props": {"from": "Consortium", "to": "Company", "amount_fact": "F012", "direction": "ltr"}}],
  "hold_after_impact_s": 1.0, "source_on_screen": "SRC01 p.142"}]}
```
*Animation extension (06d D-60, 06e D-62; in the schema since session 08)*: a top-level `scenes[]` holds the staging each shot films (`shot.scene`): `set`, `furniture[]`, `cast[]` (id, look, x, ground, scale, facing `tw`, `seated`, `actions[]` with `do` and `t` in seconds: walk, turn, sit, stand, reach, carry, point, cross, chin, shrug, open, beat, nod, shake, lean, look-down, face, drink; `voiceover` line ids keep the mouth closed), `props[]` (`keys[]`: at rest `x, y` or in a hand `by: "CH01:R"`) and `items[]` (doc, counter, ledger, flow, timeline, curve, maps, bars); other keys of a scene (`lamp`, `day`, `recon`, ...) are switches read by its set. A shot has either a `camera` (`from` / `to` = `[centre x, centre y, zoom]` in the wide frame; `capped` when the zoom was shortened for MO1) or a `frame` (automatic framing: `size`, `on` = actors on screen, `move` push-in / pull-back / hold, `why`, optional `pan`, `side`, `at`); `fg` places an actor seen from behind for an over-the-shoulder. Actor ids may carry a letter (`CH15a`) for several faceless copies of one cast entry (D-48). A shot with nobody on screen has the layer `{"kind": "component", "name": "Set"}`. Top-level `version`, `scope`, `excerpt`, `covered` say which cut wrote the file. Code: `system/remotion/src/anim/` (README, `direction/README.md`).

v4 (session 3, 014+): `05_production/transitions.json` (schema `transitions`): every passage of the film, read by `system/bin/wd-camera` (`docs/v4/camera.md`).

v3 (block C, 003+): `05_production/direction/Snn.json` (schema `direction`, the director's file) → `system/v3/make_shots.py` → `05_production/animatic.json` (schema `animatic`, read by `src/v3/Animatic.tsx`) + `shot_list.md`; `05_production/checks/*.json` (schema `check_v3`): E7 from `system/v3/check_v3.py`, E3 frame check. Block D: `05_production/lips/*.lips.json` (schema `lips`, `system/characters/lipsync.py` on the final voice) → `Final-<id>` in `src/v3/Root.tsx` (same animatic.json, final look). Sound (block D): `06_sound/sound.plan.json` (schema `sound_plan`, written per video, e.g. `06_sound/build_plan.py`) → `system/sound_v3/plan_fr.py` → `sound_plan_fr.md`; `mix_v3.py` → `06_sound/measured.json` (schema `sound_measured`).

`05_production/reports/*.json` (schema `check_report`): the output of `check_reel.mjs`, `framing.json` (FR1) and `motion.json` (MO1): `check`, `thresholds`, `range`, `fails`, `rows[]` (`shot`, `ok`, measures, and `why` for an accepted fail).

## `assets.json` and prompt batches (A3)
```json
[{"id": "A0007", "kind": "background", "purpose": "council chamber at night, empty seats", "prompt_file": "prompts/batch_01.md#A0007",
  "file": "images/A0007_bg_council_v2.png", "sha256": "6c5d0546a4b9e76c1d600d8e57e3b0a335f604ecb49de2db4010939d83b8099b", "model_shown_in_app": "noted by Franco", "date": "2026-12-08",
  "refs": ["A0003"], "status": "locked", "licence_ref": "LIC-GEM-0001"}]
```
`prompts/batch_01.md` has one block per image: `### A0007 — background (16:9)`, then `Prompt: … no text, no logos, no people.`, then `Ref images:` and `Save as: A0007_*.png into inbox/`.

## `events.json` (A3 → A4, spotting sheet) and `mix.json` (A4)
```json
{"video": "001-example", "picture_lock": "renders/picture_lock.mp4", "lock_sha256": "61ea3d3e2531c6de7241405dab6f73c36556dff0cb6a8bab15a2b5b4ada1ac99", "events": [
  {"id": "E0112", "t": 135.480, "kind": "impact", "what": "money counter lands on $9.3B", "shot": "SH02.03.01"},
  {"id": "E0114", "t": 131.200, "t_end": 158.940, "kind": "ambience", "what": "council chamber room tone"}]}
```
```json
{"music": [{"track": "LIC-YTA-0031", "from": 0.0, "to": 64.0, "gain_db": -22, "duck_under_voice_db": -8}],
 "sfx": [{"event": "E0112", "sound": "LIC-SFX-0004", "offset_s": -0.04, "gain_db": -12}], "skipped": [{"event": "E0113", "why": "masks the line"}],
 "target": {"lufs_integrated": -14.0, "true_peak_max_dbtp": -1.0}, "measured": {"lufs_integrated": -14.1, "true_peak_dbtp": -1.4}}
```
- `mix.json` optional fields (per-video plans, block D of 002): `rules` (path of `06_sound/mix_rules.json`, the per-video rules read by `mix_plan.py`), music `cue` (M1…), `fade_in_s`, `fade_out_s`, `why`; sfx `code` (KIT_/AMB_/SFX_/LGT_) and `stem` (`ambience` | `sfx`); `checks` (render report: stems, SO2, LRA, sounds at once, voice-free moments); `exceptions[]` `{rule, what}` (card 09 rules not met, listed before G3).

## Publish files (A5)
```json
{"items": [{"check": "allegations attributed", "status": "pass", "evidence": ["F020 → L04.02.03"]},
           {"check": "logos: identification only", "status": "warn", "note": "logo on SH01.01.02 for 2 s"}]}
```
- `publish.json`: `titles[]` (2–3 contrast/bet titles from the promise, D-84 Q6), `thumbnail {file, text}` (the option Franco picked), `description` (ending with the numbered source sheet), `chapters[]`, `srt`, `ai_disclosure {altered_or_synthetic, reason}` (Franco's decision cited, D-84 Q15); optional `promise` (the plan's promise sentence, verbatim), `thumbnail_options[]` (2–3, `{id T1–T3, conflict, image, emotion, text ≤ 30 chars, status described → franco_ok → generated | rejected, file?}`, D-84 Q7), `test_compare {available true/false/null, checked, plan?}`.
- `fingerprint.json`: `hook, device, pov, ending, palette, music_main, thumbnail_pattern, title_form`.

## Producer files
```json
{"video": "001-example", "stage": "G1_pending", "locks": {"facts": 3, "script": null, "audio": null, "picture": null, "mix": null},
 "waiting_for": "Franco: G1", "blocked": [], "open_notes": {"blocking": 0, "major": 1}, "updated": "2026-12-09T10:12:00Z"}
```
- `validations.json`: `[{gate, date, verdict, versions, franco_notes, notes_decided, scores}]`.
- `media.json`: `[{path, sha256, drive_id, added, by}]`.
- `evals.json`: see `evaluation.md`.
