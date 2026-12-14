# camera — v3 camera (session 15, D-90/D-92)
`camera.tsx`: shot sizes (`SIZE`, `frame`, `twoShot`), moves (`push`, `move`, `camKeys`, `shake`), the edit over one acted
timeline (`Shot[]`, `edit`: cut or whip pan, `checkShots`), rendering (`<Camera>`, `<Layer depth>` for parallax; characters in a
layer get the zoom through `CameraZoom`), `actTime` (characters smooth at 30 i/s or "on twos").
`SceneTest.tsx`: 40 s test scene, 10 shots, six 002 voice lines (internal test; audio git-ignored in `public/chartest/`).
Render: `cd system/remotion && npx remotion render src/characters/index.ts SceneTest30 out.mp4` (or `SceneTest15`).
Card: `docs/v3/channel/animation.md`. Not used by 002 (its `src/Root.tsx` is untouched).
