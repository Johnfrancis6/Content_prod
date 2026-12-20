# Block A — Packaging + research (1–2 sessions) → P, V1

**Goal**: a promise people click (title + thumbnail), then a story Franco understands and facts he trusts (D-97: packaging first).

**Inputs**: Franco's subject + angle (`00_brief/brief.md`; if missing, ask him for it in 5 lines, French or English, write it unchanged).

**Packaging outputs** (`videos/NNN-slug/07_publish/packaging_fr.md`, before deep research)
- Demand check: competitor videos on the same subject (views vs their channel median, date), the outliers, what they promised; noted in `00_brief/brief.md`.
- 10–30 English titles **by category**: search terms (phrases people type or easily imagine), curiosity (a gap or riddle), number/stakes, contrast/paradox, … (Franco, D-97).
- 2–3 thumbnail concepts, described: 2–3 words max, one face or object, glance test; characters **recognisable** at a glance (the real person's known traits in the sticker style, D-92).
- Recommendation; the hook's promise in one line.
- **After Franco's pick (D-101)**: the chosen thumbnail **built as an image** (`ThumbV3.tsx`, 1280×720, glance test at 160 px) → `07_publish/thumbnails/` on Drive + `media.json`; a new real person in it is described with the concepts and drawn after Franco's OK (D-92). Franco OKs the image before research.

**Research outputs** (`videos/NNN-slug/01_research/`)
- `facts.json`: every fact with source, date, quote text where quoted; a working central question.
- `story_fr.html`: the story **narrated in French**, one self-contained file, colour-coded parts: key facts · events (timeline) · who said what (quotes, with source) · what is known today · overall view. Each fact links to its `facts.json` id.
- `summary_fr.md`: ≤ 300 words, the story in short + 3 possible angles for the video.
- Source copies on Drive (rclone), sha256 in `facts.json`.

**Steps**
1. New video: copy `videos/_template/` to `videos/NNN-slug/` (next free number; slug = company, lowercase, hyphens); `state.json` stage `A_running`.
2. **Packaging pass** (outputs above, quick web check only). Stop ◆ P: Franco picks 1 title + 1 thumbnail, then OKs the built thumbnail image (D-101) (`notes.json`, `stage: "franco_pick"`; `validations.json` `gate: "P"`). An idea that cannot be packaged is dropped or re-angled.
3. Research on the chosen promise: primary sources first (filings, court records, interviews, the company's own words); note what is contested. Full check on money, dates, who did what, quotes; no extra pass on details that do not change the story (overview rule 2).
4. Fact-check: a subagent reads `facts.json` and the source copies, never your reasoning; notes to `notes.json`; you close or refuse each with a reason.
5. Write `story_fr.html` and `summary_fr.md` from the checked facts only.
6. Criteria: E1, E2, E11 (packaging part).

**Done when**: E1 and E2 pass; both French files on Drive and in Git; `state.json` stage `V1_pending`.

**Ask Franco (V1, in French)**: the link to `story_fr.html`, the summary, the angles; ask for his verdict, score 1–5, one sentence, minutes spent. Record in `validations.json` (`gate: "V1"`). Rejected: one note per point, redo only those parts.
