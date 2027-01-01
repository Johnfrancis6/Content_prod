# Transitions and camera (D-173)
Franco [F], 2027-01-01: « une meilleure coherence des transitions.  Des transitions claires  et bien  places.  Un controle bien calibre des  mouvements de camera ». The numbers below are the agent's [A], set against film 013, whose camera was hardly ever still and often changed direction inside a shot.

**Principle.** The viewer never wonders "where am I?" or "why did it move?". The camera moves to show something, arrives, and stays.

## Transitions
Each passage is written in `05_production/transitions.json` before it is drawn: from where to where, its type, its link (what the eye follows), its reason.

| Type | Use | Link |
|---|---|---|
| `cut` | same place, other size or other angle | on a gesture, a look or the end of a sentence |
| `follow` | another place | the same person or object leaves one picture and enters the next, same direction |
| `match` | an idea becomes another | same shape, same place in the picture (umbrellas → cars) |
| `page` | new chapter, back to the thread | the detective's notebook: the film's own sign, always the same |
| `whip` | surprise, two places at the same moment | at most one per minute |
| `fade` | time passes, or silence after a strong line | short; never to hide a missing link |

- Place: on a gesture or between two sentences; never inside a figure, a name or a reveal.
- Before: the eye is led to the exit point. After: what matters is where the eye already is, within a quarter of the picture.
- After a change of place: the first picture says where we are, in one second, before anyone moves.
- No other effect (spin, wipe, glitch, light leak). A time stop is not a transition: no cut, no camera move.
- A person keeps the same side and direction from one shot to the next.
- Sound: that of the action (page, door, step), never a decorative whoosh.

## Camera
| | Usual | Strong move (one per minute at most, with its reason) |
|---|---|---|
| Slide, top speed | half a picture per second | 1.2 |
| Zoom, top speed | twice as close in about 1 s (0.7) | 1.5 |

- One intention per shot: one start, one arrival. The zoom changes direction once at most.
- Still at least 35 % of a shot over 4 s (a very slow push-in counts as still); arrived 0.4 s before the cut, except when the next shot carries the move on.
- Still while a figure or a sentence is being read: list it in `hold`.
- Soft start and soft arrival, never linear. It starts just after its cause: a look, a gesture, a word.
- Two shots of one place: sizes at least 1.25 apart, or a clearly different angle.
- **Calm is not frozen**: at least 40 % of the shots have one camera move, a slow push-in included, and never more than 3 fixed shots in a row. A shot over 8 s moves once, or is cut. (Added 2027-01-01: the first plan of 014 had 77 fixed shots of 94.)
- Still camera does not mean still picture: people keep acting (D-148).

## Control
1. Engine: `CAM=track.json node engine.mjs …` writes the camera really used, image by image, without rendering.
2. `system/bin/wd-camera track.json --plan 05_production/transitions.json`: must end with 0 to correct, at the animatic and again on the final picture. An exception is written in the plan (`strong`, `angle`) with its reason.
3. By eye, with sound then without: for each passage, the last picture and the first one side by side (contact sheet). Say what links them; if it takes more than one sentence, redo it. The tool sees speed and jumps, not meaning.
