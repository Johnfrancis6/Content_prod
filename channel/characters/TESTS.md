# Character base v3 — generator tests (session 14)

## 2026-12-13, measured here (one prompt: generic woman founder, flat vector, white background)
| Generator | Result | Time |
|---|---|---|
| Cloudflare `@cf/black-forest-labs/flux-1-schnell` (JSON, `prompt`, `steps` 8) | works, 1024×1024, clean flat vector; ignores "dot eyes" (draws detailed eyes) | 6.4 s |
| Cloudflare `@cf/black-forest-labs/flux-2-dev` (multipart: `prompt`, `input_image_0`, `width`, `height`, `seed`) | works; with the first image as reference, three-quarter talking pose keeps face, hair, glasses, clothes, colours | 14.6 s |
| Cloudflare `@cf/black-forest-labs/flux-2-klein-9b` (same multipart) | works; same consistency, closer to a true three-quarter | 19.4 s |
| Gemini `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `gemini-3.1-flash-lite-image`, `gemini-3-pro-image` | 429, free-tier limit 0 | — |

Also listed on Cloudflare (not tested): `flux-2-klein-4b`, `@cf/leonardo/phoenix-1.0`, `@cf/leonardo/lucid-origin`.
Price per call: not returned by the Cloudflare models API (unverified). Licences: BFL terms (https://bfl.ai/legal/terms-of-service), to record in `channel/licences.json` when images are kept.

## 2026-12-13 evening: Franco's sticker as reference
- Six flux-2-dev calls with the sticker as reference: all refused, `4006` "daily free allocation of 10,000 neurons" used up (the day's earlier tests used it). The allocation resets at 00:00 UTC (Cloudflare's own message; reset time not yet checked here).
- Meanwhile: six variants **drawn in code** (SVG, same grammar: round head, thick outline, flat fills, stick limbs, mitten hands): `explore/sticker_variants_code_v1.html`, rendered with Chromium.
- 2026-12-14 00:10 UTC: six flux-2-klein-4b calls, still `4006` (allocation not yet back; reset time unverified, maybe shared with other sessions on the account).
- Coded variants v2 (`explore/sticker_variants_code_v2.html`): half-lidded eyes, spiky hair, curved arms, mitten hands with thumb or pointing finger, darker lapels, 7 eye sets and 6 mouths in code, props (cocktail, laptop, cheque, mug, notepad).
- 2026-12-14: first real person in the coded style, Elon Musk (Franco's request): swept-up hair with receding temples, long face, cleft chin, straight brows, black suit or black tee; no brand logo. `explore/real_person_musk_code_v1.html` (head can now be a custom path, brows can be replaced).
