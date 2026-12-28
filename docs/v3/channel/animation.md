# Card — animation (v3, D-93, D-112)

How a v3 scene moves: camera, timing, speed. Franco approved this grammar and the test scene (5/5, 2026-12-14). These are **defaults**: a scene may break one when it has a reason, and the shot list says why.
Code: `system/remotion/src/camera/camera.tsx` (camera) and `system/remotion/src/characters/` (acting). Example: `camera/SceneTest.tsx` (40 s, 10 shots). Renders: `channel/animation/MEDIA.md`.

## How block C/D directs a scene
1. **Act once, shoot with several cameras.** Each scene is one acted timeline in world px (1080p units): sets, characters, voice lines at their times. The shots only move the camera over it (`Shot[]` + `edit(shots, t)`). Two places sit side by side in the world; a whip pan joins them.
2. **Place the voice first** (block C: `talk()` from line times; block D: `lipsync.py` → `useLips` + `lipsAt`). Then the gestures (`perform()`, one gesture per idea, hold ≥ 0.8 s), then the cuts.
3. **Write the shot list**: id, start, size, move, transition, and a 3-word note on why (`checkShots()` lists lengths and warnings).
4. Characters go inside `<Layer>` (depth 1) and take the camera zoom (constant line weight). Far backgrounds: depth 0.5–0.7 (parallax); foreground silhouettes 1.2–1.3.

## Shot sizes (`frame(size, x, y, scale, dx)`)
| Size | Zoom | Use |
|---|---|---|
| **wide** | ×1 | opens a scene or a place, walks, who stands where |
| **medium** | ×1.6 | dialogue, the default |
| **close** | ×2.6 | reaction, punchline, emotion, a key line |
| **insert** | ×3–3.4 | an object, a figure, a document: what the video states as fact |
| **two-shot** | `twoShot()` | both speakers, an exchange, a confrontation |
| **badge** | plate = half the width | who is it: first important appearance of a real person (D-119) |

**Badge reveal** (D-119): person acts without being named → fast zoom on the badge (0.6 s) → hold 1–1.4 s, still, front view, light sweep (`badgeGleam`), the narrator says the name ("It was Sam Altman.") → back to the face with a reaction. Once per person and per video.
`dx` gives room on the side the character looks toward (≈ 60–160 px).

## Moves
- **Push-in** `push(cam, t, t0, t1, 0.05–0.15)`: tension rising, a reveal coming. Most shots get a small one (0.05).
- **Pan / follow** `move(a, b, t, t0, t1)`: follow a walk, go from A to B in the same set; eased, stops ≥ 0.3 s before the cut.
- **Whip pan** (`trans: 'whip'`, 0.3 s, horizontal blur): change of place or time jump only. Within a scene: **cut**.
- **Shake** `shake(cam, t, t0, 6–12)`: one impact, rare (≤ 1 per scene).
Never a linear move; no move while a key figure is on screen.

## Timing (defaults)
- Shot length **2.5–6 s** (median ≈ 4 s; 12–18 shots per minute). An insert can be 2.5 s; an establishing wide up to 6 s.
- **Cut on the action** (on the gesture's anticipation) or on a sentence boundary; switch a character's view (profile → front) **on the cut**.
- **After an impact** (key figure, punchline, reveal): hold **0.6–1 s** with a silence in the voice; a push-in may run into it.
- **Reaction**: 1–1.5 s, expression change + one gesture (or one comic symbol).
- Gestures: `perform()` timing (anticipation 0.15, move 0.45, settle 0.25, hold ≥ 0.8, return 0.5). Walks: `walkPath()` (planted feet), runs `runPath()`.

## Speed (one tempo per scene, in the shot list)
| Tempo | Shots | Camera |
|---|---|---|
| **calm** | 5–7 s | slow push-ins, long holds |
| **normal** | 3.5–5 s | small push-ins, cuts on lines |
| **fast** | 1–2 s montage | cuts on beats, inserts, whip pans between places |
A **reveal**: slow down just before (a longer hold), then cut to a close-up or an insert.

## Acting vocabulary
Profile/back views, seated, lectern, run, jump, typing, signing, counting, handshake, variants, comic symbols: see `channel/characters/README.md` § Session 15 (check sheet `PointsSheet`). Switch a view on a cut; one symbol per reaction.

## Story and acting rhythm (Franco, 2026-12-20, D-110)
- **More illustrative**: show what the narration says with characters and actions on screen; cards and paper alone only for a figure, a date or a quote, never for whole stretches.
- **Characters do not wait for the narrator**: the pose "looks at the camera until the narrator finishes, then replies" is reduced, not removed (keep it for a punchline). Characters keep acting during the narration; a reply may follow the narration tightly or start on its last words.

## Sets, notes, rhythm (from 005; D-112 amended by D-113)
- **Sets** (D-113): illustrated, detailed, sharp hand-drawn backgrounds (a little cartoon-like, slightly distorted by hand: crooked shapes and perspective, nothing ruler-straight; clean sharp outlines, clear defined shapes, vivid saturated flat colours with light shading; never dull or blurry), generated then retouched; the place and situation read at a glance. Prompts: `channel/style/prompts/D1–D3.txt`.
- The next three lines (D-112) are kept (D-114 (4): « garde ce qui est deja concu », agent's reading, Franco may correct).
- **Marker notes** over the world: arrows, circles, doodled $, motion lines, symbols, drawn on screen stroke by stroke (`anim: write`, with their sound, D-110); they carry the idea with few words (D-111).
- **Faster**: tempo `normal` becomes 2.5–4 s shots (median ≈ 3 s), `fast` montages more often; `calm` only for a key explanation.
- **Gags**: on each playful moment one visual gag (slapstick beat, exaggerated reaction, object that misbehaves), built as anticipation → action → hold 0.6 s → reaction; at most one gag per ≈ 30 s so the explanation stays clear.

## Interactions and objects (from 006, D-117; example `PlainDemo`)
- **One action per shot**: who does what to which object. Write it in the shot note (`giver 1 → drops note → box`).
- **Contact is real and visible**: the hand lands on the object (`reachTo` + `toLocal`), arm in front of the head (`over`), no head hiding the hand.
- **Objects react**: weight, squash, shake, fall, fill or empty. A key object keeps its state from scene to scene (the donation box grows and empties).
- **Chain**: action → object → reaction of the nearest person → crowd, 0.05–0.2 s apart; never all at once.
- **Crowd lives but stays quiet**: breathing, blinks, one shared small action; no gesture stronger than the main one.
- **Few objects, each with a role**: about 1–3 active objects per shot; the key one has the strongest colour.

## Movement from 008 (D-125; example `src/review/Step1.tsx`, `R1-C`)
- Bodies calm: no slide, no hop to show who speaks, no idle gesture. Breathing, blinks, looks, and the one action of the shot.
- The camera carries the movement: one continuous move that follows the action, rather than a cut.
- **Amended by D-148 (2026-12-28)**: the camera is not the only thing that moves. In 010–012 no comic symbol was used and most moods never changed within a shot. From now on, each shot with a character on screen over 2 s: he does or feels something the narration calls for (look, change of face, one gesture, recoil, lean, shrug), 0.2–0.5 s after its cause; the others look or answer, one after the other. About one comic symbol per 20–30 s, on a strong moment only. Not everyone at once, no loop, no gesture without a cause.
- Objects never travel alone: someone carries, hands over, takes the weight (lean, small settle).
- Replaces the "Faster" default above; gags stay for the funny moments.

## Talks, sets, text from 008 (D-126; example `src/review/Step2.tsx`, `R2-N`)
- **Talk**: group people at different depths, never a line facing us; one gesture each, on their line; listeners look at the speaker. Wide to place them, then the camera closer to who speaks.
- **Set**: one illustrated image per important place (D-113; `wd-image gen`, about 5 free images a day shared by all sessions, or Franco in Gemini), right for the place and date, with open floor in front. Characters in a `<Layer>` over it, set at depth ≈ 0.92, soft shadows; feet never on furniture. No sunburst in place of a real place.
- **Text**: names, dates, figures on a wall, sign, screen or object of the set; bubbles small, near the speaker, whole in the frame.

## Objects that appear from 008 (D-127; example `src/review/Step3.tsx`, `R3-1`)
- While the narrator lists or explains, characters may stop and buildings **rise from the ground one by one**: 0.55 s, starting 0.3 s before the word, slowing as they land, no overshoot, a little dust.
- Agent's defaults: 3 to 5 objects at most, camera pulls back to make room, a quiet life at the end (windows). Elsewhere objects are carried (D-125) or already in the set.

## Time passing from 008 (D-128)
A jump of several years: the year counts on a board, sign or calendar of the set, on the narrator's words; seasons and light change without flashes; one thing tied to the story grows or appears (a real change, or clearly only an illustration). The character stays still. Example: `src/review/Step4.tsx`, from 4.6 s.

## Guests in front, main characters behind, from 008 (D-129)
Party, conference, office, street: two anonymous people (`anon`) talk in front, large and sharp (gestures, small bubbles); the main characters are in the gap behind them, slightly blurred. When the narrator names them: one eased move of about 1.4 s (zoom about x1.5), the blur passes to the guests, who leave by the edges; then the main characters act. Once or twice per video (proposal). Example: `src/review/Step5.tsx`.

## 2D/3D mix from 008 (D-136; example `videos/008-tesla-spacex/06_tests/blender/link3d.py`)
- 2D is the base. 3 to 5 passages in 3D per video, 3 to 5 s each, 20 s at most in all (the first call's student apart).
- For: something breaks, falls or transforms; a place or mechanism to see from all sides; the reveal. Never for a number, a map or a plain conversation.
- Starts and ends on the 2D framing, 0.25 s cross-fade; the camera moves after the fade. Match head width and sign position to the 2D picture (seen in the trial's fade).
- Black outlines, flat colours, same characters, sets and palette; no new text. Only the action's sound, none for the passage.
- Block C marks the passages in the storyboard. Measured: 3.3 s in 960x540 = about 5 min on 4 CPUs; 1080p not measured yet.

## Calls to subscribe from 008 (D-135; code `system/cta/`, renders Drive `channel/cta/v1/`)
| Call | When | Picture | Narrator (wording changes per video) |
|---|---|---|---|
| start, ≤ 6 s | right after the first chapter's question (D-134) | the student in 3D, black outlines, comes up, points down; button rises, hand clicks; he drops out | the student speaks: narrator's voice, a little higher and playful: "Before we go on, subscribe, right down here." |
| middle, ≤ 5 s | after 6 min, end of a scene that leaves a question open; none if the video is under 8 min | subscribe button and click, then the channel picture with +1 | "Still with us? Subscribe, so you don't miss the next story." |
| end, ≤ 4 s | after the last sentence, before YouTube's end screen | bell, like, share appear together, then each moves in turn | "Liked it? Bell, like, share!" |
Each click, bell and pop has its sound (D-98). The speech bubbles of the trials only stand for the voice: no bubble in the final.

## Fixed choices (Franco, 2026-12-14, D-93)
- Characters move at **30 i/s** (smooth; "on twos" stays available: `actTime(frame, 30, true)`).
- Characters stay **bright** in dark scenes: only the set darkens.
- No channel signature detail for now (ask again later).

## Cost (measured 2026-12-14, 4 CPU)
Render ≈ **1.1 s per second** of video (40 s scene: 46 s, incl. ≈ 5 s bundling), 0 API calls. Agent time: assumed 3–4 min of picture per session (to measure on 003).

## Ask Franco
Only at V3 (animatic) and V4 (final cut): the link, score 1–5, one sentence. A shot choice he dislikes goes to `notes.json` (`franco_pick`); a repeated one changes this card.
