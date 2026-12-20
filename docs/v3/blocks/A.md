# Block A — Packaging + research (1–2 sessions) → P, V1

**Goal**: a promise people click (title + thumbnail), then a story Franco understands and facts he trusts (D-97: packaging first).

**Inputs**: the idea packaged on Sunday (`research_notes/weekly/YYYY-Www/ideas.md`, `docs/v3/weekly.md`) or Franco's subject + angle (`00_brief/brief.md`); his thumbnail ideas, when he sends some, are suggestions for the prompts (D-102). Track: **light** or **full** (D-104).

**Packaging outputs** (`videos/NNN-slug/07_publish/packaging_fr.md`, before deep research)
- Demand check: `wd-yt outliers "<subject>"` (views vs their channel median over its last 30 long uploads), the outliers, what they promised; noted in `00_brief/brief.md`. **Patterns taken** (D-103): title formula, thumbnail, hook, structure, re-hooks, each with its source video and the changes that make the difference (checklist in `weekly.md`).
- 10–30 English titles **by category**: search terms (phrases people type or easily imagine), curiosity (a gap or riddle), number/stakes, contrast/paradox, … (Franco, D-97).
- **3 generated thumbnail variants** (D-102): prompts from Franco's ideas and the outlier thumbnails; 2–3 words max, one face or object; real people **caricatured** and recognisable (D-106); generated (`wd-image gen --kind thumb`, Cloudflare; beyond the daily allocation, Franco in the Gemini app), only retouched (crop, text set or checked letter by letter, colour); each passes `wd-image check --kind thumb` and the glance test at 160 px → `07_publish/thumbnails/` on Drive + `media.json`.
- Recommendation; the hook's promise in one line.
- Weekly program: the 3 variants are described on Sunday (Franco OKs the ideas) and generated on the video's own day (D-104); Franco picks **on the images**.

**Research outputs** (`videos/NNN-slug/01_research/`)
- `facts.json`: every fact with source, date, quote text where quoted; a working central question.
- `story_fr.html`: the story **narrated in French**, one self-contained file, colour-coded parts: key facts · events (timeline) · who said what (quotes, with source) · what is known today · overall view. Each fact links to its `facts.json` id.
- `summary_fr.md`: ≤ 300 words, the story in short + 3 possible angles for the video.
- Source copies on Drive (rclone), sha256 in `facts.json`.

**Steps**
1. New video: copy `videos/_template/` to `videos/NNN-slug/` (next free number; slug = company, lowercase, hyphens); `state.json` stage `A_running`.
2. **Packaging pass** (outputs above; skip what the Sunday program already did). Stop ◆ P: Franco picks 1 title + 1 generated thumbnail (D-102) (`notes.json`, `stage: "franco_pick"`; `validations.json` `gate: "P"`). An idea that cannot be packaged is dropped or re-angled.
3. Research on the chosen promise (light track: the promise only, quick check of stated figures, no Braintrust later): primary sources first (filings, court records, interviews, the company's own words); note what is contested. Full check on money, dates, who did what, quotes; no extra pass on details that do not change the story (overview rule 2).
4. Fact-check: a subagent reads `facts.json` and the source copies, never your reasoning; notes to `notes.json`; you close or refuse each with a reason.
5. Write `story_fr.html` and `summary_fr.md` from the checked facts only.
6. Criteria: E1, E2, E11 (packaging part).

**Done when**: E1 and E2 pass; both French files on Drive and in Git; `state.json` stage `V1_pending`.

**Ask Franco (V1, in French)**: the link to `story_fr.html`, the summary, the angles; ask for his verdict, score 1–5, one sentence, minutes spent. Record in `validations.json` (`gate: "V1"`). Rejected: one note per point, redo only those parts.
