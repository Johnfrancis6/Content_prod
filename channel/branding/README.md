# Channel branding (YouTube account images)

Owner: Franco (choices), drawn in code (`system/remotion/src/channel/`). Started 2026-12-06 at Franco's request, during session 10.

| File | Use on YouTube | Size | Source |
|---|---|---|---|
| `profile_800.png` | Profile picture | 800 × 800 (shown as a 98 px circle) | composition `ChannelAvatar`, `src/channel/Avatar.tsx` |
| `banner_2560x1440.png` | Banner | 2560 × 1440; name and character inside the centre 1546 × 423 (YouTube's 1235 × 338 safe area at 2048 × 1152, ×1.25) | composition `ChannelBanner`, `src/channel/Banner.tsx` |

Banner v1 (Franco, 2026-12-06): name only (WHOSE DIME), plain Lamp background, the student of D-78, all in code. Specs read 2026-12-06: Google help 12950272 (safe area 1235 × 338 at the 2048 × 1152 minimum); 2560 × 1440 recommended and 6 MB max from third-party guides.

Profile picture v1 (Franco's brief, 2026-12-06): a young nerdy student, black hair with a cowlick, round glasses (one lens clear, the other hidden by a reflection with a small dime), right hand scratching his head, puzzled and curious, hoodie, Lamp palette. Franco's answers: same line as the video, Lamp background, puzzled expression, hoodie + dime in the reflection.

YouTube rules (read 2026-12-06, support.google.com/youtube/answer/10456525): profile picture JPG/GIF/BMP/PNG, no animated GIF, ≤ 15 MB, rendered at 98 × 98. 800 × 800 is the size third-party guides recommend (not found on Google's page).
Profile picture v2 (Franco, 2026-12-06): smiling; body at the charter's proportions (body width 0.92 × head); the dime fills the whole hidden lens; tweed jacket, white shirt and burgundy tie (university look); the cowlick reduced to one thin strand.

Profile picture v3 (Franco, 2026-12-06, new pose): he holds the dime up in front of him and looks at it; both lenses normal; the arm is a thin black twig with a small hand. Smile, jacket and tie, one strand of hair kept.

No third-party asset: the drawing is original code.

v2 (Franco, 2026-12-06): profile picture on a **white** background; banner = **black background with the word SUBSCRIBE only** (Caveat Brush, white, inside the safe area).

Watermark v1 (2026-12-06): `watermark_300.png`, 300 × 300 PNG with transparent corners, 42 KB; head and dime of the D-78 student on a white disc with a black ring (composition `ChannelWatermark`). YouTube help 10456525 (read 2026-12-06): square, at least 150 × 150, under 1 MB; set in YouTube Studio > Customisation > Branding. Checked by eye at about 60 px on a frame of 001-nvidia.
