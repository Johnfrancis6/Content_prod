# Block A — Packaging + research (1–2 sessions) → P, V1

> **Superseded from video 014 (D-155, 2026-12-31)** by `docs/v4/sessions/1_subject.md`. Kept for videos 001 to 013.

**Goal**: a promise people click (title + thumbnail), then a story Franco understands and facts he trusts (D-97: packaging first).

**Inputs**: the idea packaged on Sunday (`research_notes/weekly/YYYY-Www/ideas.md`, `docs/v3/weekly.md`) or Franco's subject + angle (`00_brief/brief.md`); his thumbnail ideas, when he sends some, are suggestions for the prompts (D-102). Track: **light** or **full** (D-104).

**Packaging outputs** (`videos/NNN-slug/07_publish/packaging_fr.md`, before deep research)
- **Subject gate (D-146, from 013)**: a name or event the general public knows, with similar videos that already did well (thresholds: `docs/v3/weekly.md`, step 3).
- Demand check: `wd-yt outliers "<subject>"` (views vs their channel median over its last 30 long uploads), the outliers, what they promised; noted in `00_brief/brief.md`. **Patterns taken** (D-103): title formula, thumbnail, hook, structure, re-hooks, each with its source video and the changes that make the difference (checklist in `weekly.md`).
- English titles in **4 families** (D-133), 2–5 each: **profile** (answers a problem of the viewer), **search** (words people type; check autocomplete), **answer to the thumbnail** (promises the answer, never gives it), **news**.
- **5 thumbnails** (D-133), one per kind: curiosity (known striking fact) · exaggeration · profile (the channel's student, D-78, standing for the viewer) · inspired by a large channel (pattern only, D-103) · one object + one figure, no face. The agent writes the prompts (`thumbnails/gemini_*_fr.md`: 16:9, thick black outlines, flat vivid colours, plain background, empty title area, no text); **Franco generates in Gemini**; the agent sets the text in code (`title.js`, example 008).
- **From 013, one formula instead of the five kinds (D-146)**. Fixed on every thumbnail: the known name in large capitals at the top; one drawn face of the main person (cartoon only, D-106; the channel's student when there is no person), large, one clear emotion, in our character style; one object or place that tells the story; dark background with one accent colour; same outline, same light. The agent makes 3 that change one thing only (expression, object, or the 2–4 words). Franco said: known name, drawn face, same style; the rest is the agent's detail. Pattern taken from Capital Case and Crayon Capital, never their drawings, characters or layout as such (D-103). **Made in two steps (D-153)**: the agent writes the Gemini prompts and joins our own character as the model (`system/remotion/src/thumbs/ref.tsx`), Franco generates, the agent sets the name very large in code, retouches and checks; example of prompts: `docs/v3/briefs/miniatures_gemini_2026-12-28_fr.md`.
- **Text**: 2–4 words that raise a question or a shock and do not repeat the title; never on a face, nothing bottom right (duration badge); every claim true in the video. Real people caricatured (D-106). `wd-image import` + `check --kind thumb` + glance test at 160 px → `07_publish/thumbnails/` on Drive + `media.json`.
- **Franco picks 3** to go online (YouTube's limit per test), each paired with a title; 2 in reserve.
- Recommendation; the hook's promise in one line.
- Weekly program: the ideas are described on Sunday (Franco OKs them) and generated on the video's own day (D-104); Franco picks **on the images**.

**Research outputs** (`videos/NNN-slug/01_research/`)
- `facts.json`: every fact with source, date, quote text where quoted; a working central question.
- `story_fr.html`: the story **narrated in French**, one self-contained file, colour-coded parts: key facts · events (timeline) · who said what (quotes, with source) · what is known today · overall view. Each fact links to its `facts.json` id.
- `summary_fr.md`: ≤ 300 words, the story in short + 3 possible angles for the video.
- Source copies on Drive (rclone), sha256 in `facts.json`.

**Steps**
1. New video: copy `videos/_template/` to `videos/NNN-slug/` (next free number; slug = company, lowercase, hyphens); `state.json` stage `A_running`.
2. **Packaging pass** (outputs above; skip what the Sunday program already did). Stop ◆ P: Franco picks 3 thumbnails with their titles, 1 as default (D-133) (`notes.json`, `stage: "franco_pick"`; `validations.json` `gate: "P"`). An idea that cannot be packaged is dropped or re-angled.
3. Research on the chosen promise (light track: the promise only, quick check of stated figures, no Braintrust later): primary sources first (filings, court records, interviews, the company's own words); note what is contested. Full check on money, dates, who did what, quotes; no extra pass on details that do not change the story (overview rule 2).
4. Fact-check: a subagent reads `facts.json` and the source copies, never your reasoning; notes to `notes.json`; you close or refuse each with a reason.
5. Write `story_fr.html` and `summary_fr.md` from the checked facts only.
6. Criteria: E1, E2, E11 (packaging part).

**Done when**: E1 and E2 pass; both French files on Drive and in Git; `state.json` stage `V1_pending`.

**Ask Franco (V1, in French)**: the link to `story_fr.html`, the summary, the angles; ask for his verdict, score 1–5, one sentence, minutes spent. Record in `validations.json` (`gate: "V1"`). Rejected: one note per point, redo only those parts.
