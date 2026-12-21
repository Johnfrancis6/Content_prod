# Channel style studies on Drive (`wddrive:channel/style/`, channel session "style", 2026-12-21)

Markdown, not JSON: the channel/ validator accepts only files with a schema. Licence: `LIC-CFAPI-0001` (Cloudflare Workers AI FLUX.2 [dev]) in `channel/licences.json`. Prompts in `channel/style/prompts/`.

## v1 (2026-12-21): three directions, same scene (an engineer leaves a big tower for a garage startup)

| File | Bytes | sha256 | Drive id | Gate (blur ≥ 110) | What |
|---|---|---|---|---|---|
| `v1/dir_A.png` | 2,003,210 | `7767038286821edd…` | `1cGsefUEQulPBBRCD9tzJTbAbJivHxFPY` | 223 ok | A: hand-drawn notebook (ink on cream paper, green/red markers) |
| `v1/dir_B.png` | 1,765,320 | `ba685a296d9a0733…` | `1M9wv5nAbSShSt7ypCKZOJ-rEP39vAGNv` | 102 **fail** (study only) | B: documentary infographic (isometric flat vector, navy/teal/orange) |
| `v1/dir_C.png` | 1,857,961 | `98e85ed9c817cf83…` | `1x7AKpDaxGTc6MVG_0A4g2XT7k5T-aptI` | 194 ok | C: hybrid (flat vector map + hand-drawn ink character and marker notes) |

Model `@cf/black-forest-labs/flux-2-dev`, 1920×1080, seed 7, ≈ 21 s each (measured 2026-12-21). A and C show misspelled sign text ("Garage startupp", "Startup Samgo"): prompts must ask for no text, and any text is set by retouching (D-106).

## refs (2026-12-21): Franco's reference screenshots (inspiration only, never published, D-113)

| File | Bytes | sha256 | Drive id |
|---|---|---|---|
| `refs/ref_franco_01.webp` | 125,082 | `e42fa9cd3c2f0d01…` | `1Y2zoB1-hPmx8oEAD1BFUtGvSmDCwVXNe` |

Set prompts for Gemini (Cloudflare quota used up 2026-12-21): `prompts/D1.txt` (home office at night), `D2.txt` (big tech lobby), `D3.txt` (startup last day).

## v2 (2026-12-21): three set studies in the D-113 style, made by Franco in the Gemini app (`wddrive:channel/style/v2/`)

| File | Bytes | sha256 | Drive id | Gate (blur ≥ 110) | What |
|---|---|---|---|---|---|
| `v2/D1.png` | 1,889,305 | `dae60be59db258bd…` | `1T0mimpAtDWwmlnL-SEXdhbBXYBJXAwjd` | 172 ok | home office at night (prompt `prompts/D1.txt`) |
| `v2/D2.png` | 2,725,277 | `581214c86b0553c9…` | `1qyJQEktvLv6b_ygxxCzLzDFLA2sqz7o_` | 224 ok | big tech lobby (`prompts/D2.txt`) |
| `v2/D3.png` | 2,147,373 | `929b190860c4b752…` | `1NXxSkjDNEI4H7_42vuWdq2cmetQF-kfD` | 186 ok | startup last day (`prompts/D3.txt`) |

Gemini output 1344×756, Lanczos-upscaled to 1920×1080 by the `wd-image` gate (2026-12-21). Licence `LIC-GEM-0001` (Gemini app images made by Franco). Places only, no people, no logo; screens and whiteboards carry doodles, no readable text.
