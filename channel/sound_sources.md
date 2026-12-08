# Sound sources (SFX, ambiences, music) — checked 2026-12-06 (session 09)

Franco's choice for 001-nvidia (2026-12-06): **B, YouTube Audio Library** for sound effects and ambiences; code-made sound only for the hook digital noise (D-53).
Each sound actually used still gets its own entry in `licences.json` (SO4). "Read" = official page read on the date; "search" = secondary sources only, to re-read before use.
"Container" = reachable from the cloud container (HTTP measured 2026-12-06); otherwise Franco downloads.

| Platform | Cost | Monetized YouTube | Credit | Content ID | Container | Checked |
|---|---|---|---|---|---|---|
| YouTube Audio Library (SFX + music) | free | yes | no ("attribution not required" filter); CC tracks need credit | never claimed (Google help 3376882) | no (Franco, logged in) | read |
| Sonniss GameAudioGDC bundles | free | yes (FAQ lists monetized YouTube) | no | not addressed | no (403) | read (licence v2.0, 2026-08-27) |
| Pixabay sound effects | free | yes (terms §5, commercial) | no (§6) | not addressed; user responsible for clearance | no (403) | read (terms 2026-10-20) |
| 99Sounds | free | yes ("personal and commercial projects") | no | not addressed | yes | read |
| Freesound, CC0 only | free (API key for downloads) | yes | no | raw clips can be matched; disputable | yes | read (FAQ + CC0 deed) |
| Freesound, CC BY | free | yes | **yes** | as above | yes | read |
| Mixkit SFX (Free licence) | free | likely yes | no (secondary) | not addressed | yes | search only: licence text not read |
| Zapsplat free / Premium | free / paid | yes (secondary) | **yes** when free; no with Premium | not addressed | no (403) | search only |
| Uppbeat | free (few downloads) / paid | yes | **yes** (credit code) when free | free: credit code; paid: safelist | no (429) | search only |
| Epidemic Sound | paid (Creator / Pro) | yes (ads need Pro) | no | direct licence, safelisting | — | read (pricing FAQ; prices not shown) |
| Soundsnap | paid | yes ("Monetization" allowed, Pro) | optional | not addressed | — | read (licence) |
| Artlist SFX | paid | unverified | unverified | unverified | — | pages gave no licence text |
| Envato Elements | paid | unverified | unverified | unverified | — | 403 |
| BBC Sound Effects (RemArc) | free | **no**: personal/educational only; commercial via Pro Sound Effects (paid) | yes | — | — | search only (site blocked) |
| Freesound CC BY-NC | — | **no** (non-commercial) | — | — | — | read |

## Re-read 2026-12-08 (session 12, lot U5; D-84 Q8: YouTube Audio Library **and** Freesound CC0)
Read with curl, HTTP 200, 2026-12-08:
- **Freesound FAQ** (CC0): "you can do pretty much what you want … even sell the sound"; raw sounds can be matched by Content ID through third-party songs that use them; the claim is disputable.
- **CC0 1.0 deed**: "copy, modify, distribute and perform the work, even for commercial purposes, all without asking permission".
- **Freesound web terms**: the *site* may not be used for commercial purposes unless agreed; the sound licences govern the files.
- **YouTube help 3376882** (Audio Library): music and SFX "won't be claimed … through the Content ID system"; CC tracks need credit in the description.
- **Route**: the Freesound API key is refused (HTTP 401 "Invalid token", 2026-12-08), so search goes through the **Openverse API** (`license=cc0&source=freesound`, with curl because Python urllib gets 403/429, ≥ 4 s between calls), files are the Freesound HQ previews, and **CC0 is read on each sound's own Freesound page** before it enters `licences.json` (18 kit candidates checked 2026-12-08).
- Channel sound kit: `channel/sound_kit.json` (files in Drive `channel/sound_kit/`).
