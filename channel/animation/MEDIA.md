# Animation renders on Drive (`wddrive:channel/animation/`, session 15)

Markdown, not JSON: the channel/ validator accepts only files with a schema (unchanged while 002 runs).

## v1 (2026-12-14): test scene "the round" + points 5–9 sheet (`wddrive:channel/animation/v1/`)

| File | Bytes | sha256 | What |
|---|---|---|---|
| `v1/SceneTest30.mp4` | 5,855,477 | `e54ca08e1838819e…` | 40 s, 10 shots, characters at 30 i/s |
| `v1/SceneTest15.mp4` | 5,660,801 | `7426af20f882ef13…` | same, characters "on twos" (15 i/s), camera 30 i/s |
| `v1/PointsSheet.png` | 394,334 | `8bea8161df289bee…` | profile/back views, positions, two-hand actions, variants, symbols |

Voice: six 002 lines (L10.01.03–L10.02.04, CH03 and CH11 voices), internal test only, not published.
Render time (4 CPU, measured 2026-12-14): 40 s scene ≈ 46 s each version (incl. ≈ 5 s bundling) → ≈ 1.1 s per second of video.
