# 001-nvidia — Plan v2 (A2 plan, A3 art direction, 2026-12-05; v2 after Braintrust round 1, notes N0015–N0022)
Built on `facts.json` v2 only (gate 02 passed). Every figure and date cites its fact. No script prose here (stage 05 writes it).
Decisions that frame this plan: central question D-45; story stops at the cut-off below and CUDA → AI stays an interpretation (D-46); Lamp as default direction until Franco's visual session (D-43); dialogue share within the D-19 range.

## Promise
- **Title idea**: "The Wrong Bet That Almost Ended Nvidia". Alternative: "Nvidia Lost Its First Bet. Then It Kept Betting." Both rest on Nvidia's own telling of its near-death [F006]; the video attributes it, the title cannot, so Franco chooses at V1 whether the title may carry it.
- **Thumbnail idea**: a dime spinning on a dark workbench under the lamp; one face shows a cracked old graphics board, the other a glowing server rack; hand-drawn text "THE WRONG BET". No logo, no real person, no brand green.
- **What the viewer will understand**: how a graphics-chip start-up survived losing its first bet, how its gaming chips ended up running the work of AI researchers, and what the giant now depends on, told from filings, with the one causal link nobody documents (CUDA → AI dominance) shown as an interpretation.
- **The story in three sentences** (S6, D-39):
  1. In 1993 three engineers founded Nvidia [F002]; its first chip bet on a standard of its own, the PC industry chose Microsoft's and SGI's, and in Nvidia's own telling the company came close to bankruptcy [F004, F006].
  2. It survived by building for the standard it had bet against [F008], put a programmable architecture called CUDA in every chip, in its own telling a costly bet [F028, F062], kept spending on research through a second crisis in 2008 [F022, F057], and in 2012 AI researchers trained a landmark network on two of its graphics cards [F029].
  3. By fiscal 2026 data centers made 89.7 % of its revenue [F050], 63 times its 2009 level [F052]; the AI industry depends on Nvidia, and Nvidia depends on a few customers [F053] and on Washington and Beijing [F037, F041].

## Shape
- **Device: the bet ledger.** The story is a run of bets, kept by the narrator on a hand-drawn ledger. Each bet opens with a coin toss (the channel's dime) and is scored only when a document allows it: lost, won, or "Nvidia's score" when only Nvidia tells the outcome [F062]. Chronological under the ledger. Why: the central question asks *how*, which is a sequence of decisions under uncertainty; Nvidia itself calls its CUDA decision a bet [F062]; and the ledger shows on screen who is scoring, which keeps the CUDA → AI link visibly an interpretation (D-46).
- **Second thread: the same card, four buyers.** One recurring everyman (CH02) buys Nvidia cards across the decades: gamer, laptop owner, lab student, crypto miner. He carries the viewer's point of view and makes each turn of the market concrete.
- **Hook type**: cold open in the near-death, then a two-date contrast. Tipping point before 15 s: early 1996, NV1 sales have stopped [F004] and the company has lost money every year since 1993 [F009]. Full hook by 0:40: Nvidia's own "near-death brush with bankruptcy" [F006], attributed, then fiscal 2026, $215.9 billion of revenue [F045], and the central question on screen.
- **Point of view**: the narrator as investigator keeping the ledger; the card buyer (CH02) as the forgotten player. Real people (Huang, the co-founders) are never drawn and never voiced by a character: Huang speaks once, through his documented quote read by the narrator [F007].
- **Ending**: open. The ledger is full except the last line, the coin is still in the air, and a card states where the story stops. The answer to the central question is given before it, with the CUDA → AI link marked as the channel's reading.
- Cut-off: 2026-07-26 — on screen: "This story stops in July 2026." Chosen as the date of the latest source read (10-Q, quarter ending 26 July 2026 [F061]); nothing after it is used (D-46).
- **Dialogue budget**: about a tenth of running time (some fifteen short lines by archetypes, no sourced figure in their lines, each reconstructed scene flagged on screen).

### Planned fingerprint
- hook: cold open in the near-death, then a two-date contrast
- device: bet ledger (chronological run of bets scored on screen)
- pov: narrator-investigator plus a recurring everyman card buyer across decades
- ending: open, the coin still in the air at the cut-off date
- palette: Lamp, warm to cold to warm arc, amber figures
- music_main: to choose at V1 (D-33)
- thumbnail_pattern: one object, a two-faced spinning coin, hand-drawn text
- title_form: statement with a turn

## Sections
- S01 · Two dates [0:00–0:40] — relaunch: the ledger appears with bet one already marked lost: how does a company keep betting after that?
  - Beats: unsold NV1 boxes in early 1996 [F004] · its own prospectus: a loss every year since its founding [F009] · Nvidia's own "near-death" telling, attributed [F006] · jump to fiscal 2026, $215.9 billion [F045] · central question on screen · card "This story stops in July 2026."
  - Picture: Gemini shelf of unsold boxes (no text); coded ledger + coin; amber counter.
- S02 · A standard of their own [0:40–1:50] — relaunch: Microsoft and SGI pick a different standard, and the only customer starts to wobble.
  - Beats: founded April 1993 by Huang, Malachowsky and Priem [F001, F002] · NV1 in May 1995, aimed at game consoles [F003] · one board maker, Diamond, makes 86 % of 1995 revenue [F011] · bet one on the ledger: Nvidia's own standard.
  - Dialogue: CH01 the engineer (pride in the standard), CH03 the customer (the only buyer). Picture: Gemini workshop at night; coded timeline; customer-share bar.
- S03 · The near-death [1:50–3:10] — relaunch: to survive, Nvidia has to build for the standard it bet against.
  - Beats: the industry adopts Direct3D and OpenGL, NV1 sales stop in early 1996 [F004] · the NV2 console chip is dropped [F005] · Sega contract given up, "a near-death brush with bankruptcy" in Nvidia's telling [F006] · Huang's lesson in his words, read by the narrator [F007] · the prospectus: losses every year to late 1997 [F009], a $17.1 million deficit [F010] · bet one scored: lost.
  - Silence (D-40): a few seconds, the empty workbench, the lamp flickers. Primary document on screen: the 1999 prospectus, losses passage highlighted [F009].
- S04 · Giving in [3:10–4:25] — relaunch: ten years later the chips start failing inside laptops.
  - Beats: RIVA128 ships in August 1997, built for Direct3D [F008] · IPO in January 1999 at $12 a share [F012], about $37 million [F015], 184 employees [F016] · Microsoft's $200 million advance for Xbox chips [F017] · the rival 3dfx's assets bought [F018]; its patent suit dropped, no verdict [F019] · bet two scored: won.
  - Dialogue: CH03 (the customer comes back), CH02 as a gamer (first card). Picture: Gemini small office by day; coded money flow Microsoft → Nvidia [F017].
- S05 · The laptops fail [4:25–5:35] — relaunch: in Nvidia's own telling, the feature it kept in every chip had not paid off for years [F062]; who was it for?
  - Beats: bet three opened: in Nvidia's telling, from 2007 it put CUDA in every chip, a costly bet [F062] · July 2008, a $196 million charge for notebook chips failing in the field, no single root cause [F021, F022] · revenue falls from $4.1 billion to $3.4 billion [F023, F024] · a $30 million loss in fiscal 2009 [F026], $68 million in fiscal 2010 [F027] · research spending still $855.9 million in the crisis year [F057] (no fact says how much went to CUDA) · bet three not scored yet.
  - Dialogue: CH02 as a laptop owner. Primary document on screen: the 2 July 2008 8-K [F021]. Picture: Gemini repair counter; coded revenue dip.
- S06 · The feature nobody asked for [5:35–6:55] — relaunch: the same card is about to find another buyer, and the SEC will ask who.
  - Beats: what CUDA is: graphics chips that can be programmed for general work [F028] · 2012: AlexNet trained on two GTX 580 cards [F029] · bet three scored "Nvidia's score" (interpretation flag, D-46).
  - Dialogue: CH02 as a student reading the published paper in a library, after the fact (never in the lab, never one of the authors; flagged as reconstruction). Primary document on screen: the 2012 NIPS paper, the hardware sentence highlighted [F029]. Picture: Gemini library at night, one desk lamp and a screen glow.
- S07 · Another buyer [6:55–7:55] — relaunch: while regulators watched its cards, Nvidia tried to buy the pipes around them.
  - Beats: the SEC's order says Nvidia did not disclose how much crypto mining drove its fiscal 2018 gaming sales [F030] · settled without admitting or denying, $5.5 million [F031] · the investors' suit: Supreme Court dismissal in 2024 [F032], class certified in March 2026, nothing decided on the merits [F061].
  - Dialogue: CH02 as a crypto miner. Primary document on screen: SEC press release [F030, F031]. Picture: Gemini garage of mining rigs; flicker.
- S08 · Buying the plumbing [7:55–8:55] — relaunch: in the year a chatbot launched [F042], the bill came due in Nvidia's favour.
  - Beats: Mellanox, agreed in 2019 [F033], closed in 2020 for about $7.0 billion [F034] · Arm, $40 billion, announced in 2020 [F035], abandoned in 2022 over regulators [F036], the $1.25 billion prepayment lost [F063] · bet four scored: half won, half lost.
  - Picture: coded network map on a blueprint board in the workshop, flows left to right; no data-center set yet (the hall is first seen in S09).
- S09 · The bill comes due [8:55–10:00] — relaunch: one Monday in January 2025 the giant lost nearly $600 billion of value in a day [F059].
  - Beats, spoken: revenue $27.0 billion in fiscal 2023 [F042], $215.9 billion in fiscal 2026 [F045], 8 times in three years [F051] · first company worth $5 trillion, October 2025 [F058].
  - On screen only, on the curve: $60.9 billion [F043] and $130.5 billion [F044]; net income $120.1 billion [F046]. Headcount is cut from the video.
  - Picture: coded growth curve in amber (GrowthChart) carries the yearly values; Gemini data-center hall, first seen here; full warm light.
- S10 · What the giant depends on [10:00–11:00] — relaunch: so who is really holding the coin?
  - Beats: the DeepSeek day, nearly $600 billion, figures vary [F059, F060] · export licences for A100 and H100 to China from August 2022 [F037] · a $4.5 billion H20 charge [F039] · Nvidia says Beijing discourages its products [F041] · one unnamed direct customer at 22 % of revenue, another at 14 % [F053], echoing Diamond's 86 % in 1995 [F011].
  - Dialogue: CH04 the export official. CH03 is seen, silent and faceless at the end of a long table; the filing speaks for the unnamed customer. Primary document on screen: the fiscal 2026 10-K, customer passage highlighted [F053]. Picture: coded customer-share bars 1995 vs 2026; split warm/cold light.
- S11 · The coin in the air [11:00–11:45] — relaunch: the last line of the ledger stays open; the card says where the story stops.
  - Beats: the answer to the central question, step by step from the ledger [F004, F008, F028, F029, F050] · the CUDA → AI link stated as the channel's reading, not a documented cause (D-46) · coin spins, cut-off card, end motif.
  - Picture: back to the opening workshop and lamp; coin.

## Art direction
- **Style**: channel base D-30 (cast v2 line, black 10 px) on the Lamp direction (D-43 default), until Franco's visual session for this video. Sets and graphics keep the hand line (D-41). Bubbles white with black text.
- **Image/code mix (D-14)**: Gemini backgrounds for places (shelf, workshop, office, repair counter, lab, mining garage, data-center hall), no text, no logo, no person; Remotion code for everything that carries a figure or a structure: the bet ledger and coin (new component), timeline, growth curve, customer-share bars, network map, document highlights. Estimated split by screen time: about half image-led, half code-led (assumed; measured at stage 08).
- **Primary documents on screen** (bible §2, ≥ 3): prospectus [F009], 8-K of July 2008 [F021], NIPS paper [F029], SEC release [F030], 10-K fiscal 2026 [F053]. Five moments.
- **Colour script** (`colour_script.json`): warm workshop lamp at the start → cold teal and a failing lamp at the near-death → daylight panels for the recovery → grey for the failing laptop chips [F021] → a night lab lit by one screen → harsh flicker for crypto → cool blueprint for the plumbing → full amber flood for the boom → split warm/cold for the dependencies → back to the opening lamp. Amber `#ffb627` is reserved for figures; Nvidia's brand green is never used.
- **Readability** (PI6, computed from the hex values): amber on every section key clears the PI6 contrast threshold, except S04's daylight key, which fails it. In S04 every figure sits on the dark data panel.
- **Flows** run left to right in the whole video (bible §6).
- **Cast needs** (draft `story` sections in `03_cast/cast.json`): CH01 the engineer · CH02 the card buyer (one face, four outfits across the decades) · CH03 the customer who matters too much (speaks as the 1995 board maker [F011]; silent as the unnamed buyer of 2026 [F053]) · CH04 the export official. Narrator fixed (D-06). Four voices for Franco to find (D-24).
- **Writing cautions for stage 05**: "data centers" is not "AI": the 89.7 % [F050] is data-center revenue; the script must not call it AI revenue. The DeepSeek figure uses the contested wording [F059, F060]. Crypto findings are the SEC's, settled without admission [F030, F031].
