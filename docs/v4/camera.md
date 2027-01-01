# Cinema: staging, camera, transitions (D-173, D-174)
Franco [F]: « C'est un  cinema  qu'on met  en place  pas du simple theatre » · « des mouvement fluide immersifs , et qui s'inspiree de  regles de cinema » · « Des transitions claires  et bien  places » · « les personnages sont sans vie , des gros yeux ouvert » · « les mains sont mal  agencee » · « Beaucoup  de temps mort ». Style chosen: **A**, our cartoon made alive (`videos/014-uber-price/03_cast/style/A.png` on Drive). Values below are the agent's [A].

**Theatre** = people in a row, seen from the front, at the same distance, waiting for their line. Refused.
**Cinema** = the viewer stands somewhere in the scene, sees through someone, and wants the next picture.

## 1. Before drawing: the scene in four lines
Who wants what? What stops them? What changes between the first and the last picture? Through whose eyes? No answer = no scene.
Then, per shot: what the viewer learns or feels, which he did not before. Two shots that say the same thing: cut one.

## 2. Staging
- **Three planes** in every place, drawn as separate layers: something close and cropped (shoulder, lamp post, crate), the action, a living background. They move at different speeds when the camera moves.
- **Angles**: over the shoulder, reverse shot, point of view, low angle (power), high angle (small, trapped), insert on a hand. Frontal group shot: once per scene at most.
- Change size with a purpose: wide to place, medium to act, close to feel. The closest shot is kept for the moment that matters.
- Off centre, with room in front of the look; lines of the street or counter lead to the subject.
- Side of the action kept (180°); a look off screen is answered by what is seen.
- One main light with a direction; light shows what matters. Colour says the mood of the chapter.
- Reveal: hide, then let see (behind a passer-by, by a turn of the head, by a step back).

- **Blocking sheet before drawing [F: « la gestion  des differents  angles  pour  une meilleurs visibilite et une narration immersive »]**: two small stills per shot (key moment, landing), one line each: angle, what must be seen, whose eyes, move, landing. Central looks at it first.
  - Visibility: what must be seen is what the eye finds first; nothing in front of it; subject at least a third of the height, a price at least 7 %; clear against its background. If not, move the camera, not the actor.
  - Immersion: each shot is lived through someone. No two shots in a row from the same height and side; a cut changes the angle by 30° or more, or clearly the size; one wide per place.

## 3. Camera: a person who is there
- It starts because of something (look, gesture, word), goes with it, and lands on new information. Soft start, soft landing.
- **It rests when there is something to notice [F]** (D-175: « reduit la mobilite quant le spectateur doit remarquer quelque  chose »): a change of face, a price, a clue, an object in a hand, a joke. The camera arrives, **locks** (no drift, no breathing, no roll, no focus change) 0.2 s before the thing happens, and stays until it is understood: 0.8 s at least for a look, 1.2 s for a price. The face moves, not the camera. Each of these moments is written in `hold`.
- Move, rest, move: the travel is frank and has a goal; between two travels, rest. No floating on a face, ever.
- **Vocabulary**: follow someone walking; travel sideways with a foreground passing; push in when someone understands; pull out to reveal; move around a shoulder; go through (window, phone, page); tilt from a hand to a face; focus from one plane to another; hand-held only in a run or a shock, never on a face that acts.
- Most shots live by a real move in depth. A plain enlargement of a flat picture does not count as one. Inside them, the rests of the rule above.
- One movement may carry several pictures (move inside the shot rather than cut). At least one long, fluid take per chapter.
- Vary: two neighbouring shots never use the same move at the same speed.
- Zoom never goes back and forth.

## 4. Acting
- Order of a reaction: eyes, then head, then shoulders, then hand; before a gesture a small move the other way, after it a small overshoot and a settle.
- **Eyes**: lids rest on the iris; pupils look at something in the scene; wide eyes only for a real surprise, under 1 s. Blink on a change of thought. Brows are not symmetrical.
- **Body**: three-quarter by default, profile and back when the angle asks; weight on one leg; the spine bends. Nobody stands with both arms hanging.
- **Hands**: an object is held by a grip (fingers behind, thumb in front), at wrist height; arms never cross someone else's; the hand arrives before the object moves.
- Everyone on screen wants something, the silent ones too. Listeners react before the end of the sentence.

## 5. Rhythm
- Something new to see every 2 to 3 s (action, look, arrival, light). Nothing without change for more than 0.7 s, unless written as a held moment with its reason (`motion.py`).
- Cut on the action, one beat before the viewer is done. Voice may start over the previous picture, and the next sound before its picture.
- The silences between chapters are used: page, look, consequence, joke. If nothing needs the time, ask central to shorten it.
- Tempo changes: a quick passage, then a held one. Same tempo for 30 s = monotony.

## 6. Transitions
Written in `05_production/transitions.json`: from, to, type, link (what the eye follows), reason.

| Type | Use |
|---|---|
| `cut` | same place, other size or angle; on a gesture, a look, the end of a sentence |
| `follow` | the same person or object leaves one picture and enters the next, same direction |
| `match` | same shape, same place (umbrellas → cars) |
| `page` | new chapter: the detective's notebook, always the same sign |
| `whip` | surprise; one per minute at most |
| `fade` | time passes, or silence after a strong line |

Never inside a figure, a name or a reveal. Eye within a quarter of the picture from one shot to the next. New place understood in one second. No other effect (spin, glitch, light leak). Liked by Franco on 014: notebook page, apple → pin, writing in the notebook, causes falling into the phone.

## 7. Blocks: one session each [F]
- A film is cut into blocks (a chapter, 1 to 2 min). Each block session thinks, stages, draws and animates its block, details and meaning included. Two blocks at a time (Franco's choice for 014).
- Before the blocks: the hook, finished, approved by Franco. It fixes the look, the tools and the level.
- Unity is kept by central: one kit of characters, sets and camera; one page of continuity (clothes, places, light, last picture of a block = first of the next); the kit changes only through central.
- Each block is seen by central picture by picture, then in motion, before the next pair starts.

## 8. Control
1. `system/bin/wd-camera track.json --plan transitions.json` finds speeds that hurt, zooms back and forth, frozen rows, missing links. **0 to correct proves nothing about cinema**: it only removes faults.
2. `motion.py`: no passage over 0.7 s without a change, except the held moments written down.
3. By eye, honestly, in this order: first picture of each shot alone (would I stop on it?); film without sound (do I want to know more?); faces and hands at full size; first and last picture of each passage side by side.
4. A block is refused if it could be played on a stage without losing anything.
