# Upload of 002-anthropic (guide for Franco)

Block E, 2026-12-14. I publish nothing: you upload it yourself in YouTube Studio, on a computer.

## The files
| What | Where |
|---|---|
| Final video | Drive `WhoseDime/videos/002-anthropic/final/final_v2.mp4` (https://drive.google.com/file/d/1ry6WGmCXo9D0Ni3Tdpr0ND3Ic-yAFxoW/view), 12 min 42 s, −14.3 LUFS, sha256 1bf31050… |
| Thumbnail (your pick, version 1) | `07_publish/thumbnails/thumb_A_orange.png` (1280 × 720), sent in the chat; also on Drive `07_publish/thumbnails/` |
| Subtitles | `07_publish/subtitles.srt` (210 cues, English), sent in the chat |
| Description | `07_publish/description.txt` (4,961 characters of 5,000; chapters inside), sent in the chat: paste it whole |

## Step by step in YouTube Studio
1. **Create → Upload videos** → choose `final_v2.mp4`.
2. **Title**: pick one (all three ≤ 70 characters). My recommendation: **1**, because the thumbnail already says "Claude's history", so the title adds the stakes:
   1. `They Left OpenAI. Their IPO Sold $81 Billion.`
   2. `From Park Chairs to an $81 Billion IPO`
   3. `A Physicist Turned Biologist Left OpenAI. Then an $81 Billion IPO.`
3. **Description**: paste all of `description.txt`. YouTube builds the 13 chapters by itself (the first at 0:00).
4. **Thumbnail**: "Upload thumbnail" → `thumb_A_orange.png`.
5. **Audience**: "No, it's not made for kids".
6. **Show more**:
   - **Altered content**: **No** (your choice, D-79 / D-84 Q15: drawn, non-realistic animation; the synthetic voices are stated in the description).
   - **Video language**: English. **Subtitles**: "Upload file" → "With timing" → `subtitles.srt`.
   - **Category**: Education (as for 001).
   - **Tags** (optional): `Anthropic, Claude, Dario Amodei, Daniela Amodei, OpenAI, IPO, AI company, company story`
7. **Video elements**: end screen → add 001 (Nvidia) as "Best for viewer" for the last 20 s; no cards.
8. **Checks**: wait until YouTube has finished (copyright: the music and sounds are CC0).
9. **Test & compare**: only one thumbnail now, so skip it. If "Advanced features" is on, we can test a second thumbnail later.
10. **Visibility**: first **Unlisted**, watch it once on YouTube (sound, subtitles, chapters, thumbnail on a phone), then **Public**.

## Clearance report (clearance.json)
**19 checks: 18 pass, 1 warning, 0 fail** (PU1 = 0, the blocking condition is met). The warning, to look at before you monetise:
- **ElevenLabs voices**: commercial use of the Voice Library voices is not confirmed on their pricing page. Check on your ElevenLabs account that the voices used allow commercial use.

Also noted (your call for this thumbnail, N0189): the Claude mark is drawn by Gemini and the thumbnail shows a scene that is not in the video. The Gemini image licence (LIC-GEM-0002) stays "to check" until someone reads Google's terms in full.

## G4: what I need from you to close the gate
1. The **title** you keep (1, 2 or 3).
2. **One score from 1 to 5 and one sentence** for the whole package (title, thumbnail, description), and **how many minutes** you spent on it.

## After the upload
- Paste the video link here: I record it and set the video to `published`.
- **On day 7**: read the "average percentage viewed" in YouTube Studio (PU5, target ≥ 35 %) and give it to me.
- If a comment reports an error: we correct it in public (pinned comment + description) and log it in `channel/errors.jsonl`.
