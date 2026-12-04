# Whose Dime — production system design (architect sessions)

Whose Dime is a faceless English-language YouTube channel that tells corporate-finance stories (funding, valuation, buyouts, collapses), always answering one question: **who paid?**
This repository holds the **design** of its new production system: a chain of AI agents with human validation. Nothing is built yet: we are between phase 3 and phase 4 of the design.

## Read next, in this order
1. `docs/STATE.md`: where we are, what is open, what to do now.
2. `docs/BRIEF.md`: the mission of the architect session (phases 0 to 4, rules).
3. `docs/DECISIONS.md`: Franco's decisions (D-01…), which override any brief.
4. `docs/phase3_solutions.md` and `docs/bible.md`: the current proposal.
5. Background only when needed: `docs/phase0_bilan.md`, `docs/phase1_synthese.md`, `docs/phase2_incoherences.md`, `inputs/brief_0*.md` (the four original stage briefs).

## Rules for every session
- Talk to Franco (the owner) **in French**. Files may be in English or French; channel content is English.
- Work phase by phase; at the end of a phase, stop and wait for Franco's explicit approval.
- **Build nothing** (code, skill, agent) before phase 4 is approved by Franco. Quick feasibility probes are allowed if labelled *measured* with date and method, and kept in `docs/previews/` or a scratch folder.
- Before stating that a tool, model, quota or API works, verify it (web search of official docs, or a test in the environment) and date it.
- Never propose dropping one of Franco's choices without asking him.
- Keep measured / decided / assumed apart.
- Never write a key or secret into the repository; secrets live in the environment's secret settings.
- List any third-party content (model, sound, music, font, image) with its source and licence.
- Commit and push to the session branch after each meaningful change; the container is temporary.
