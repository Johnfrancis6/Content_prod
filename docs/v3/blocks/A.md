# Block A — Research (1–2 sessions) → V1

**Goal**: Franco understands the whole story and trusts the facts.

**Inputs**: Franco's subject + angle (`00_brief/brief.md`; if missing, ask him for it in 5 lines, French or English, write it unchanged).

**Outputs** (`videos/NNN-slug/01_research/`)
- `facts.json`: every fact with source, date, quote text where quoted; a working central question.
- `story_fr.html`: the story **narrated in French**, one self-contained file, colour-coded parts: key facts · events (timeline) · who said what (quotes, with source) · what is known today · overall view. Each fact links to its `facts.json` id.
- `summary_fr.md`: ≤ 300 words, the story in short + 3 possible angles for the video.
- Source copies on Drive (rclone), sha256 in `facts.json`.

**Steps**
1. New video: copy `videos/_template/` to `videos/NNN-slug/` (next free number; slug = company, lowercase, hyphens); `state.json` stage `A_running`.
2. Research: primary sources first (filings, court records, interviews, the company's own words); note what is contested.
3. Fact-check: a subagent reads `facts.json` and the source copies, never your reasoning; notes to `notes.json`; you close or refuse each with a reason.
4. Write `story_fr.html` and `summary_fr.md` from the checked facts only.
5. Criteria: E1, E2.

**Done when**: E1 and E2 pass; both French files on Drive and in Git; `state.json` stage `V1_pending`.

**Ask Franco (V1, in French)**: the link to `story_fr.html`, the summary, the angles; ask for his verdict, score 1–5, one sentence, minutes spent. Record in `validations.json` (`gate: "V1"`). Rejected: one note per point, redo only those parts.
