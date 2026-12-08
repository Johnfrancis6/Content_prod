# Audit session 11 — L4 Packaging and hook (001-nvidia)

Worker 5, 2026-12-07. Status: **closed 2026-12-08** — analysis done; live hook workshop skipped by Franco ("on saute cette étape, va à la synthèse", relayed by the coordinator).
Rules: D-81 (report only; hook concepts one at a time, Franco's OK before writing in full; any thumbnail generation described first), D-82.

## 1. Sources
- Live title "Nvidia explained in 11 minutes" (D-80); other candidates in `videos/001-nvidia/07_publish/publish.json`.
- Thumbnail H `07_publish/thumbnails/thumb_H.png` (D-79), viewed at 320×180 (YouTube browse size) on 2026-12-07; 12 options A–H, E2, R1–R3 in the same folder.
- Hook: script v6 `02_story/script.md` B01.01–B01.02; frames 0:00–0:55 in `docs/audit/img/L3_contact_1.jpg`.
- 342 impressions / 4 views on thumbnail H: **Franco's figure** (2026-12-07), not measured by a session. That is a click-through of about 1.2 % (computed from his figure; impressions-to-views, not YouTube's CTR metric exactly).

## 2. One promise? Title + thumbnail + hook read together
| Element | What it promises | Evidence |
|---|---|---|
| Title "Nvidia explained in 11 minutes" | a summary of a company everyone knows; no conflict, no question, no stake | live title, D-80 |
| Thumbnail H | "Nvidia is big": a tower and a glowing logo; Huang small, neutral face, bottom left; the only text is the name | thumb_H at 320×180 |
| Hook 0:00–0:36 | a company that nearly died, then $215.9 billion; a question; "we keep score one bet at a time — bet one is already lost" | script B01.01, contact sheet 0:00–0:30 |

### Findings
- **F1.1 The three elements make three different promises** (measured from the files; severity **major**). The title sells an explainer, the thumbnail sells size, the hook sells a near-death story told as a scorecard of bets. The strongest promise (near-bankruptcy → $215.9 billion, scored bet by bet) is only in the hook, which a viewer reaches after clicking. Recommendation: **merge** — one promise written first (stage 02 plan > Promise), then title, thumbnail and first 5 s derived from it. Gain: CTR and retention (assumed, not measured).
- **F1.2 The title has no curiosity gap and names the format, not the story** (major). "X explained in N minutes" is a generic search-style title shared by countless videos; the candidates the system itself produced ("The Wrong Bet That Almost Ended Nvidia", "Nvidia Lost Its First Bet. Then It Kept Betting.") carried the bet and the risk. Franco chose the explainer wording (D-79): **his choice; the audit does not propose dropping it without asking him** — question for L5.
- **F1.3 Thumbnail H shows no tension and no human emotion** (major). At browse size: the logo-eye and tower read, the face reads as neutral, "NVIDIA" reads. Nothing is at stake, nothing is wrong, nothing is unresolved. The channel's best device, the Bet ledger with a crossed-out bet (L3 F3.3), is absent. Recommendation: **simplify** to one image of the conflict (see workshop).
- **F1.4 The hook opens dark and slow** (major). 0:00 is a dark shelf (L3 F4.1); the first line starts with a date ("Early in 1996…"); the figure that creates the gap ($215.9 billion) arrives at 0:20; the question at 0:25. Then 0:30–0:36 a static card "This story stops in July 2026" and 0:36 a 3 s calm breath on a road (D-53) and the Kentucky childhood: energy drops right after the promise, before bet one starts at 1:23. Recommendation: **simplify** — contrast in the first 5 s, cut straight into bet one; move the date-limit card to the description/on-screen corner and the childhood later or shorter (Franco's D-53 calm breaths: **ask him**).
- **F1.5 The hook already contains the right idea but says it last** (minor). "Bet one is already lost" (0:30) is the open loop; it should come first, with the ledger on screen.
- **F1.6 Twelve thumbnail options, chosen without a click test** (L1 F2.5). YouTube's "Test & compare" (thumbnail A/B on the live video) exists; availability on this channel **not verified** — assumed, check with Franco.

## 3. Benchmark (public pages only, never copied)
Searched 2026-12-07 (web search, standard). Visual check of competitors' thumbnails and first 30 s **not done**: no YouTube page or image was read from this session. Title patterns found:
- Think School, "The INSANE Rise of NVIDIA: From Bankruptcy to $4 Trillion? | Business case study" (recapio.com digest).
- Explorist, "Nvidia's Explosive Rise from Zero to $3 Trillion (Documentary)" (recapio.com digest).
- CNBC, 18-minute live-action documentary on 30 years of Nvidia (blogs.nvidia.com).
Pattern: the competing titles state the **contrast** (bankruptcy/zero → trillions) in the title itself. 001 has that contrast only in the hook. The channel's distinct angle, which none of them use, is the **scorecard of bets checked against documents**.

## 4. Live hook workshop (D-81)
Concepts are proposed one at a time in French to Franco; nothing is written in full before his OK.

**Method validated by Franco (2026-12-08, in this session)**: "je valide cette méthodologie (m'expliquer les intentions du hook, attendre ma validation et mes retouches avant de concevoir)". For L5: proposed as the standing method for the hook at stage 02 (intentions explained first: concept, why it holds, second by second, match with title and thumbnail; Franco validates or retouches; only then is it written and drawn). Not validated, workshop skipped by Franco 2026-12-08 → open points for L5: concept 1 itself, and moving the July 2026 card and the Kentucky childhood after bet one (touches D-53).
| # | Concept | Status |
|---|---|---|
| 1 | "The ledger opens on a lost bet" (cold open on the crossed-out bet, contrast in 5 s, open loop on the coin still in the air) | proposed 2026-12-07; **not validated, workshop skipped by Franco 2026-12-08 → open point for L5** |

## 5. For L5 (open points and proposals)
- **Adopt the hook method Franco validated** (intentions first, his OK and retouches, then writing/drawing) as the stage 02 rule.
- **One promise first**: write the promise in one sentence at stage 02 (plan > Promise); derive the title, thumbnail and first 5 s from it (F1.1).
- **Concept 1 and the D-53 question**: not validated; reopen with Franco at video 002's hook.
- **Title**: keep the "explained" format (D-79, Franco's choice) or move to a contrast/bet title? Ask Franco (F1.2).
- **Thumbnail**: one conflict image (crossed-out bet, a readable emotion); test 2 options live if YouTube Test & compare is available (F1.3, F1.6). No thumbnail was described or generated in L4.
- **Data**: ask Franco for Analytics screenshots (CTR by source, retention at 0:30 and 1:00) before ranking the packaging findings.

## 6. Résumé pour Franco (FR)
- Le titre, la miniature et le hook de 001 font trois promesses différentes (résumé / taille / quasi-faillite + paris). La plus forte n'arrive qu'après le clic.
- La miniature H n'a ni tension ni émotion, et le registre des paris, notre meilleur atout, en est absent.
- Le hook s'ouvre dans le noir, sur une date, puis l'énergie retombe avant le pari n°1 (1:23).
- Tes chiffres : 342 impressions pour 4 vues, environ 1,2 %.
- Benchmark : les concurrents mettent le contraste « faillite → milliers de milliards » dans le titre. Aucun n'a notre angle du tableau des paris vérifié sur documents.
- Tu as validé la méthode du hook en atelier. Le concept 1 et la question D-53 restent ouverts pour L5.

## 7. Not verified
- 342/4: Franco's figure. CTR, impressions by source and audience retention at 0:30/1:00: need Franco's YouTube Analytics screenshots.
- Benchmark thumbnails and openings: not viewed.
