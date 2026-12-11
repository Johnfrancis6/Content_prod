# 002-anthropic — G2 voice lock · review pack for Franco (block C session 5, 2026-12-11)

G2 locks the voice and the animatic (cards 06 and 07; block_prompt §4). After your OK, block D (picture and sound) starts.

## Watch
- **Animatic v2, full length with the final voice** (540p, 12 min 15 s): Drive `WhoseDime/videos/002-anthropic/storyreel/v2/story_reel_v2.mp4` (https://drive.google.com/file/d/1txS4kVBqRxSMxa3iZHfBfg8dGWOzyYwV/view). Board with one still per block: `storyreel/v2/board.html`.
- Listening guide for the voice: `04_audio/voice_guide.md` (flagged lines with timecodes).

## What I need from you
1. **Verdict**: approved / rejected, **one score 1–5, one sentence**, and roughly how many minutes you spent.
2. **N0156 (major) — the central question.** It is worded three ways on screen: the hook asks "How did they raise $81 billion?" and "And who is behind it?" (0:13–0:18); at 11:06 a card asks "who paid the $81 billion, and what did they get?"; at 11:15 a three-question card adds "Why so fast?". Nothing in S13 answers "who paid / what did they get" on screen. **My recommendation:** make the 11:06–11:24 cards repeat your N0083 wording exactly (How did they raise $81 billion? · Why so fast? · Who is behind it?) and tick each one as S13 answers it. The spoken words stay as they are (script v14 is locked); this is a card change only.
3. **N0157 (major) — 2 min of biography before the money comes back.** From 0:24 to 2:31 the story is Dario's life, with no link to the IPO until 7:01. **My recommendation:** keep your biography-led outline (N0081), and add one silent visual tie: the $81 billion figure in the figure colour, small, on the chapter card at 0:24 and on the file at 2:31. No words change. Or keep it as is.
4. **N0170 (major) — the district court quote.** The card quotes the ruling ("a desire to make a public example out of Anthropic for its 'arrogance' …") and credits "N.D. Cal. ruling (F076)", but we only read AP's report of it. **My recommendation:** credit the card "AP, reporting Judge Rita Lin's ruling (F076)" and keep the quote marks only around 'arrogance' (the word AP quotes from the judge). A card change only.
5. **N0155 — 'That's a queue' (7:47.6)** sounds like "cue" (same sound). OK as is (the bubble writes "queue"), or change the word?
6. **VO3**: 22 of 150 lines were marked for a retake (15 %, over the 10 % mark). 15 are spellings only (Whisper writes "Amadei", "Lynn", "cloud"…). Listen to the five first lines of the voice guide; tell me any line you want regenerated.
7. **Choices made without you** (say if any is wrong):
   - The hook price now jumps straight from $83.00 to $111.50 (your N0151).
   - FS3 order: the teenager (6:21) comes first; the developer with feet up and tea opens the next scene.
   - The stock line at 10:45 is a sketch: only $111.50, $73.85, $122.18 and the $83 line are documented; the rest is drawn and labelled as such.
   - The name list in the park (3:13) shows only "Anthropic"; the other names are not documented, so they are blank lines.
   - The prospectus risk factor (11:00) is paraphrased on a note, not quoted.
   - "This story stops on 8 December 2026" stays as a silent 2 s card pinned to a park chair (script B05.06).

## Fixed since the last review (notes closed with frames from v2)
| Note | What changed | Proof (v2) |
|---|---|---|
| N0158 (major) | The empty frames are filled: the launch terminal stays in frame with its text while the partners' notes arrive (SH06.02.03, camera on the whole desk); a hand-lettered 'each round higher than the last' opens the funding-round sheet before the first card; the notice board in the government corridor appears with the order. The file-card sections themselves are the G1-approved look (S06–S08 on the file). | 4:07 / 4:08 terminal with 'Introducing Claude · 14 March 2023'; 7:21.5 round sheet with its title; 8:17 corridor without the empty panel, 8:38 board with ORDER. check_reel 0 fails. |
| N0159 (major) | Boris (CH22) is out of the co-founders' circle: the park shows Dario and Daniela with name cards and four faceless dark silhouettes; Boris gets his own shot at his desk with his name card on 'the people who built the products' (L13.03.02). The names now sit on cards under the people, not on the chairs. | 11:39.7 park (Dario Amodei, Daniela Amodei cards, 4 silhouettes); 11:46 Boris at his desk with 'Boris Cherny'. s09_s13.py B13.03. |
| N0162 (minor) | The unnamed co-founders (CH30) are flat dark silhouettes (face and hands in the wardrobe colour: Figure look 'silhouette'), as the extras sheet says; only Dario and Daniela show faces, each with a name card. | 2:42 corridor (two dark silhouettes, Daniela and Dario carded); 3:09 and 11:39 park. |
| N0165 (major) | The school scene (B02.03) now carries the block's 'Illustration' card (scene recon on). | 0:46.5 and 0:48.5 show 'Illustration' top left. |
| N0166 (major) | The party carries 'Illustration — fictional colleague' (make_reel_data reads Illustration cards, block C s4). | 2:31.5 'Illustration — fictional colleague'. |
| N0167 (major) | The fictional scenes carry their script cards: 'Illustration — fictional banker and investor', 'Illustration — fictional investor', 'Reconstruction — illustration, fictional developer'. | 6:21.5 'Reconstruction — illustration, fictional developer' (B09.02); 6:22.6 'Illustration — fictional people' (B09.03); 7:37.5 and 10:12 'Illustration — fictional banker and investor'; 7:56 'Illustration — a picture, not how Claude works'; 11:52 'Illustration — fictional investor'. |
| N0168 (major) | Name cards under every drawn real person: Daniela in the corridor (B05.02), Dario and Daniela in the 2021 park (B05.05) and at B13.03, Boris at his desk (B13.03); scene-level captions in shots.json (StoryReelV2 merges them with the block's). | 2:42 'Daniela Amodei' + 'Dario Amodei'; 3:09.5 park two-shot both carded; 11:39.7 and 11:46. |
| N0169 (minor) | Same fix as N0159: Boris is no longer in the co-founder circle; he is shown apart, at his desk, on the products line. | 11:39.7 (no CH22 in the park), 11:46 (Boris at his desk). |
| N0171 (major) | Document rows and their highlight now stay above the quote (rows that would reach it are not drawn), so no grey line crosses a quoted word. | 2:37 OpenAI note, 3:03 WSJ quote, 3:47 Constitutional AI quote: no line crosses a quoted word. |
| N0172 (minor) | Document headers use Inter (LIC-FONT-0001, OFL 1.1, embedded via @fontsource) instead of 'Georgia, serif'. | system/remotion/src/anim/Sets002b.tsx:271 fontFamily="Inter"; v2 2:36 'OpenAI · company update' in Inter. |


## Refused (with the reason)
| Note | Reason |
|---|---|
| N0160 (minor) | The revenue line joins the only two documented points (F027 early 2023 $0, F145 Q3 2026 $17.0bn); drawing points in between would invent data. The chart titles ('his memory, not a published chart', 'sketch: only the marked points are documented') are 34 px on the 1080p frame, readable at full size; the review read them on reduced stills. Franco can ask for bigger labels at G2. |
| N0161 (minor) | Each of these is an on-screen-only item in the G1-approved script v14 (B07.02 show: Mythos, Opus, Sonnet, Haiku [F116]; B09.04 show: 47 % US, 18 % Jan 2026 [F128]; B12.03 show: +$6.6bn cash from operations [F031]; B13.03 show: 50.1 % of the general vote, trust elects most of the board [F068][F069]). All are sourced; the script is locked (G1). |
| N0163 (minor) | The card is scripted (B05.06 show, F138; D-84 Q5: the story stops after the first bet) and approved at G1; the 2 s silence is the script's 'silence: 2.0'. Shown to Franco at G2 among the choices. |
| N0164 (minor) | The black frame at 0:12 does not occur in v2 (frames at 12.0, 12.5, 12.8 and 13.2 s show the prints and the full bubble 'Who could have guessed that a company this young would grow this fast?'). The montage's size and pace belong to the hook, which is Franco's (D-84 Q4): shown to him at G2, not changed alone. |


## Diff since G1 (what you have not seen)
- Final voice (12:15, VO1 135/150 exact, every block at −16 LUFS ± 0.5).
- The whole animatic: 260 shots, 86 scenes, cutting 21.2 shots/min (001 was 12); check_reel 0 motion over, 0 framing fails.
- v1 → v2: name cards for Daniela (2:36) and for Dario and Daniela in the park (3:06, 11:39); the unnamed co-founders are flat dark silhouettes; Boris is no longer among the co-founders at 11:39, he gets his own shot at his desk on "the people who built the products"; fictional scenes carry "Illustration — …" cards; document headers in Inter (licensed); quote lines no longer look crossed out; no blank sheet before the funding rounds (7:21) or empty notice board (8:17).

## Scorecard
```
Whose Dime 002 — scorecard (2026-12-11)          BLOCKING: all pass ✔
Stage           criteria  pass  below   worst item
01 Research            1     1      0   —
02 Fact-check          2     1      0   — (1 not measured)
03 Plan & art          5     3      0   — (1 not measured, 1 recorded only)
04 Casting             2     2      0   —
05 Script              6     6      0   —
06 Animatic/G2         2     1      0   — (1 not measured)
Franco scores: G1 3                              Judge vs Franco gap: —
System: —
Trend (last 5 videos): no criterion measured twice yet
```
