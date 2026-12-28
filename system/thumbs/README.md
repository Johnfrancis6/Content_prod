Thumbnails in the D-153 style (`lit.mjs`: models lit from below in a dark scene, to join to the prompts): strong faces over our characters (`faces.mjs`), one page per video that sets the picture, the face, the glow and the name (`nvidia.mjs`), cut-out of the generated picture (`cut_nvidia.py`, run next to `raw.png`); `head_mask.py` cuts the main head so the name can go behind it (used by `nvidia2.mjs`). The frames come from `system/remotion/src/thumbs/ref.tsx` (`ref-clear`). Pictures stay on Drive. Name in Inter (OFL).
`musk2.mjs`: second drawing of Elon Musk for thumbnails (square jaw, high forehead, narrow eyes, T-shirt).

Last step for every picture: `name.mjs JOB.json` (giant name behind the head, lights lifted); example: `job_010_sony.json` (paths relative to the picture folder).
