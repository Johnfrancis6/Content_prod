# cast/ — per-video character looks and model sheets (A3, stage 04)
- `nvidia001.ts`: looks of 001-nvidia (mirror of `videos/001-nvidia/03_cast/cast.json` > `look`), draft until V1.
- `ModelSheet.tsx`: one sheet per key or tertiary character (5 poses, 6 mouths, 5 brows, looks by era) and a shared extras sheet (CA4).
- Render: `npx remotion still src/index.ts Sheet-CH01 out.png` (composition ids `Sheet-<id>`, `Sheet-extras`).
- Base style D-30: hair, clothes, glasses, body width and head shape vary (`Character.tsx` props `hairStyle` incl. `swept`, `glasses` round/rect, `faceless`, `bodyW`, `head`, outfit `leather`). Real people: light resemblance, never a caricature (D-48, D-50).
