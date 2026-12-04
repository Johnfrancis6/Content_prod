# Brief — Design of the research & fact-checking pipeline for "Whose Dime"
(Pasted by Franco in the architect session on 2026-12-04; verbatim copy kept in the session transcript. Key points below for durability.)

## Context
- Faceless YouTube channel, corporate-finance stories, common thread: who paid?
- Formats: long videos (10–12 min) + Shorts, produced in English and French.
- Voice: owner's cloned voice. Visuals: Remotion coded motion design (money flows, highlighted source documents, counters, timelines) + a few Gemini images.
- Chain: 1 research & fact-checking (this brief) → 2 script → 3 sound (voice-over + word timestamps; later SFX/mix) → 4 production → 5 final QC then publication.

## Non-negotiable (decided by Franco)
- Never from memory. Fact only from a source actually read during research. "Unknown" is valid.
- Source hierarchy: primary (SEC/EDGAR, annual reports, court docs, official releases, regulator data) > reference press > everything else (context only).
- Rumors/anecdotes ("color") wanted, kept separate from facts, labelled by reliability.
- Uncertainty wording natural, storyteller-like, varied; phrase bank proposed to Franco, never imposed.
- Storage: Google Drive for all per-video files.
- Bilingual: outputs serve EN and FR scripts.
- Franco in the loop for most important/risky facts.

## Proposed (not validated)
Steps: 1 scoping → 2 collection (archive: file copy, capture date, archive link, hash; structured data SEC XBRL, FRED, central-bank FX) → 3 extraction (fact sheet + color sheet; calculations by code with formula) → 4 automatic check gate (verbatim quotes, numbers vs structured data, pitfall checklist) → 5 counter-investigation gate (independent agent, blind re-verification, two sources for key facts, search for denials; disagreement → contested) → 6 legal-risk review (attributed wording or cut) → 7 human validation gate (5–10 items with highlighted excerpt) → 8 final check after script and after edit (EN+FR claims and on-screen numbers map to validated fact ID, same value, right hedging; mismatch blocks publication) → 9 post-publication corrections + error log feeding pitfall checklist.
Fact types: fact / estimate / allegation / opinion.
Color levels: A documented; B reference press with anonymous sources (attributed); C documented rumor ("rumor had it"); D legend/denied/unsourced (told with return to reality).
Pitfall checklist seed: nominal vs real (which year's dollars); million/billion (FR milliard); fiscal vs calendar year; restatements; GAAP vs adjusted; pre/post-money; announced vs final deal price; split-adjusted share counts; "as of" date; FX at right date.
Formats: JSON single source of truth (facts, color, sources, timeline, money flows) + generated Markdown views (dossier, a-valider, trous). Money flows reference fact IDs.
Drive layout: Whose Dime/_systeme/ ; videos/<yyyy-mm>_<topic>/{00_brief.md, 01_recherche/{faits.json, couleur.json, sources.json, chronologie.json, flux-argent.json, dossier.md, a-valider.md, trous.md}, sources/ (+captures/), 02_script/…, 05_controle-final.md, description-sources.txt}

## Interfaces to define
Input from Franco: topic + angle. Output to script: every claim cites fact/color ID. Output to production: captures, timeline, money-flow data. Final check input: final script EN+FR + on-screen texts.

## Not verified
Drive connector capabilities (folders, JSON, Sheets, editing files it didn't create); network access to EDGAR/data.sec.gov, FRED, archive.org; PDF table extraction; paywalled sources (rule: not read in full cannot prove); current YouTube inauthentic-content policy wording; any tool/model/API.

## Constraints
Claude Code cloud sessions + Drive connector; code/prompts/docs in repo subfolder, per-video data in Drive; no prices; no secrets in repo; first session on least proven link (Drive R/W of formats + primary-data access).
