# Style boards — three candidate directions (style session, D-32)

Status (2026-12-04): **Lamp (A) validated as the default for now (D-43)**; the direction is chosen per video in a dedicated visual session, from the script and story. B and C stay as starting points.

Same scene in each direction: a founder in a small workshop points at a growth curve; the title is the video's central question (D-38, no digits in free text, PI1); then a **silent beat** (D-40): text and chart leave, no voice, the camera pushes in slowly, the lamp dims, the character looks at the coin.

| | A — Lamp | B — Daylight | C — Print |
|---|---|---|---|
| Sheet | `docs/previews/style_boards/sheetA.png` | `sheetB.png` | `sheetC.png` |
| Motion (7 s) | `boardA.mp4` | `boardB.mp4` | `boardC.mp4` |
| Line | dark brown `#2b1a12`, 9 px, hand wobble 3 px | black `#141414`, 10 px, wobble 2.2 px | charcoal `#262626`, 6 px, wobble 2.6 px, fills offset 7/5 px (two-pass print) |
| Light | warm lamp cone (D-11 tool), dark teal walls | flat daylight, cool grey-blue | flat, sage paper and terracotta |
| Accent (figures only) | amber `#ffb627` | signal orange `#e84a10` | cobalt `#2c5bff` |
| Title / body font | Caveat Brush / Shantell Sans | Shantell Sans 800 / Shantell Sans | Kalam 700 / Shantell Sans |
| Bubbles (D-41) | white fill, black text, black hand line | same | same |
| Mood it serves best | drama, night, failure, tension | clarity, explainer, growth | editorial, archive, history |

Characters keep the cast v2 line in every direction (black 10 px, clean, `CHARACTER_LINE` in `Character.tsx`); the line rows below apply to backgrounds and graphics only.

Revision 2 (D-41): hand-drawn fonts, every object slightly irregular (panels, curves, axes), speech and thought bubbles (`components/Bubble.tsx`).

## Readability check (PI6), measured 2026-12-04 (WCAG contrast ratio, computed from the hex values)
| | accent on data panel | accent on wall | body text on panel |
|---|---|---|---|
| A | 9.6 | 7.5 | 14.5 |
| B | 3.9 (orange darkened from `#ff5a1f`, which gave 2.95) | 2.6 → figures in B must sit on a panel | 17.4 |
| C | 5.0 | 3.8 | 14.5 |

Target: ≥ 3 for large figures and graphics (WCAG 1.4.11), ≥ 4.5 for body text.

## Render cost, measured 2026-12-04 (this container, 4 CPU, concurrency 4)
- Each board, 210 frames (7 s) at 1080p30: **≈10.5 s wall time**, bundling included (A 10.4 s, B 10.5 s, C 10.5 s). The hand wobble is computed once in the path geometry, not with an SVG filter, so A and C cost the same as B.
- One sheet still: ≈12 s including bundling.

## Gemini background prompts (for Franco, Gemini app; one per direction)
Common rules (bible §6, §9): no text, no letters, no numbers, no logo, no real person, no character; keep the centre-left floor empty for the cut-out character; 16:9.

- **A — Lamp**: "Flat 2D cartoon background, a small home workshop at night. Dark teal-grey walls, worn dark wooden workbench, a metal pendant lamp throwing a warm cone of light onto the floor, a window with night outside, a shelf with cardboard boxes. Hand-drawn, slightly uneven dark brown outlines, flat colour fills, soft simple shading. Empty floor space centre-left. No people, no text, no letters, no numbers, no logos. 16:9."
- **B — Daylight**: "Flat 2D vector cartoon background, a small tidy workshop in daylight. Pale cool grey-blue walls, white workbench, a large window with soft light, a shelf with simple boxes. Clean, even black outlines, flat colours, almost no shading. Empty floor space centre-left. No people, no text, no letters, no numbers, no logos. 16:9."
- **C — Print**: "Flat 2D illustration background in a two-colour risograph print style, a small workshop. Sage green walls, warm sand floor, terracotta workbench and boxes, fills slightly offset from thin charcoal outlines, faint paper grain. Empty floor space centre-left. No people, no text, no letters, no numbers, no logos. 16:9."

## What the boards already contain (components in `system/remotion/`)
- Character rig (`components/Character.tsx`): D-30 proportions as constants; mouths smile, grin, o, flat, frown, talk; brows neutral, raised, worried, angry, skeptic; poses idle, point, shrug, hips, think; blink, look, tilt, breathing; wardrobe colours as props (casting sets them per video, D-15).
- Growth curve + counter (`components/GrowthChart.tsx`): values only from props with a fact id (PI1), `data-fact` on every rendered figure.
- Workshop background drawn in code (board stand-in for the Gemini image), lamp cone, coin.

## Reference sheet (Lamp)
`docs/previews/style_boards/referenceA.png`: character base (5 poses, bubbles), set + silent beat, timeline + org chart (`components/StoryGraphics.tsx`), real-document highlight. Measured 2026-12-04: still in ≈4.5 s (cached bundle). Each `Reference{A,B,C}` composition renders the same sheet in another direction.

## Open
Real Gemini backgrounds in the boards (probe T3, D-31); slot of the per-video visual session in the chain (stage 03/08 sessions); more silent-beat patterns (D-40) at stage 08; the sticker-on-Gemini cut-out.
