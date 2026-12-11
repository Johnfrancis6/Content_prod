# Counter-check · 002-anthropic · facts v1
> checker: wd-factcheck (two independent subagent sessions in parallel, part 1 = F001–F034, part 2 = F037–F080; neither saw A1's session or dossier.md) · date: 2026-12-10 · copies: `wd-research drive pull 002-anthropic`, R6 clean · 60 key facts (sensitive + central question)

Verdicts on the 58 key facts of v1: 53 confirmed · 4 corrected (F018, F030, F047, F057) · 1 contested (F015). One blocking note (N0002, F018). Notes N0002–N0014 (part 1) and N0050–N0063 (part 2) in `notes.json`. v2 adds two key facts, F081 and F082 (checked 2026-12-10 by a third independent session): both confirmed, no new note.
Web searches: web search tool, 2026-12-10. EDGAR reads: `wd-research` fetcher and direct downloads to the checkers' scratchpad, 2026-12-10.

## F001 · confirmed
- reread: SRC03 ¶16: "closing of its initial public offering of an aggregate of 1,127,000,000 shares of its Class A common stock at a public offering price of $83.00 per share". Value, unit and wording match. The price was set on 18 Nov 2026 (pricing FWP, SRC01 cover); `as_of` 2026-11-20 is the closing date, which is consistent with the release.
- search: (SRC02) "IPO Price" → Item 8.01: "at an offering price of $83.00 per share (the “IPO Price”)"; same price
- search: (EDGAR, pricing FWP filed 2026-11-19, `anthropicpbc-fwppricing.htm`) "Price to Public" → "$83.00 per share", pricing date 18 Nov 2026; no contradiction
- search: (web) "Anthropic shares debut ANT opened at first trade closed $97.17 market value valuation" → AP (via Anchorage Daily News), TechRepublic and others give $83; the AP text also says "$82 per share" once, an internal slip of that article, contradicted by every primary source

## F002 · confirmed
- reread: SRC01 cover ¶56–58: "To the extent that the underwriters sell more than 980,000,000 shares of Class A common stock, the underwriters have the option to purchase up to an additional 147,000,000 shares". The cover header gives "980,000,000 Shares": 956,351,354 sold by Anthropic and 23,648,646 by selling stockholders. Matches.
- search: (EDGAR, pricing FWP) "Size (excluding Option to Purchase Additional Shares)" → "$81,340,000,000"; base shares 956,351,354 + 23,648,646 = 980,000,000; no contradiction

## F003 · confirmed
- reread: inputs F002 (980,000,000 shares, SRC01 cover) and F001 ($83.00, SRC03 ¶16) re-read; 980,000,000 × 83 = 81,340,000,000 (re-run `calc/F003.py` from `01_research/`: 81340000000.0). The SRC01 cover table states it directly: its "Initial public offering price" row gives $83.00 per share and $81,340,000,000 in total.
- search: (SRC01 cover table) "Proceeds, before expenses, to selling stockholders" → $1,949,565,525 of the $81.34bn went to selling stockholders; Anthropic's base proceeds before expenses were $78,840,438,875
- search: (web) "Anthropic IPO largest in history SpaceX IPO size billion" → Anadolu Agency factbox and Al Jazeera give "$81.34 billion"; no contradiction
- note: N0004 (minor). Say who received the money: the $81.34bn includes about $1.9bn paid to selling stockholders.

## F004 · confirmed
- reread: SRC02 Item 8.01 ¶65: "completed its IPO of 1,127,000,000 shares of Class A Common Stock, consisting of 1,103,351,354 shares sold by the Company and 23,648,646 shares sold by certain selling stockholders", including full exercise of the 147,000,000-share option. Matches. 980,000,000 + 147,000,000 = 1,127,000,000.
- search: (SRC03) "1,127,000,000" → ¶16 gives the same total and split; no contradiction

## F005 · confirmed
- reread: inputs F004 (1,127,000,000) and F001 ($83) re-read; 1,127,000,000 × 83 = 93,541,000,000 (re-run `calc/F005.py`: 93541000000.0).
- search: (SRC03) "93.5 billion" → ¶16: "aggregate gross proceeds from the offering … were approximately $93.5 billion, of which approximately $91.6 billion was received by Anthropic"; matches the calc
- search: (web) "Anthropic IPO largest in history SpaceX IPO size billion" → Anadolu Agency: "could reach $93.54 billion if its underwriters exercise their option in full"; no contradiction

## F006 · confirmed
- reread: SRC02 Item 3.02: 313,253,007 Class N shares to AMD, Broadcom, Google, Micron, Microsoft, NVIDIA and TSMC Partners "at a price per share equal to the IPO Price"; "The aggregate proceeds from the Concurrent Private Placement were approximately $26.0 billion." Matches (313,253,007 × 83 ≈ $26.0bn).
- search: (SRC01) "previously committed investment" → the cover says Google buys "funding a portion of its previously committed investment obligations under the Google 2026 NPA"; per-buyer split in The Offering (Google and NVIDIA about $10.0bn each, AMD $2.5bn, Broadcom, Micron and Microsoft $1.0bn each, TSMC $500m)
- search: (SRC03) "313,253,007" → same buyers, shares and $26.0bn; no contradiction
- note: N0005 (minor). Google's part partly funds an existing commitment, so "$26bn of new money from seven partners" needs care.

## F007 · confirmed
- reread: SRC02 Item 8.01 ¶65: "The aggregate gross proceeds from the IPO, including proceeds from the shares sold by the selling stockholders, and the Concurrent Private Placement were approximately $119.5 billion". Matches word for word.
- search: (SRC03) "119.5 billion" → the release gives the same figure and the same scope (incl. selling stockholders); no contradiction. Anthropic's own gross share is about $91.6bn + $26.0bn = $117.6bn (SRC03 ¶16), see N0004

## F008 · confirmed
- reread: inputs F005 ($93.541bn) and F006 ($26.0bn) re-read; 93.541 + 26.0 = 119.541 → 119.5 (re-run `calc/F008.py`: 119.5). Matches F007.
- search: (SRC02) "approximately $119.5 billion" → the 8-K figure equals the calc at one decimal; no contradiction

## F010 · confirmed
- reread: SRC05 standfirst ¶44–46: "Anthropic’s IPO surpasses SpaceX, marking the largest initial public offering in US history at $81bn." Al Jazeera's own words; the `wording` attributes it to Al Jazeera. The article body says "the largest initial public offering in history" (no "US").
- search: (web) "Anthropic IPO largest in history SpaceX IPO size billion" → Anadolu Agency factbox: SpaceX's June 2026 IPO was $75bn at first pricing and $86.25bn after its option. On 18–19 Nov it said SpaceX "retains the record for the largest completed IPO" because Anthropic's option was not yet exercised. Anthropic's option was exercised in full (SRC02: $93.5bn), so Anthropic is larger on both measures ($81.34bn vs $75bn base; $93.5bn vs $86.25bn with options)
- search: (web, AP via Anchorage Daily News) → "The initial offering overtook SpaceX as the largest IPO in history"; no contradiction
- note: N0006 (minor). Compare like with like if SpaceX's figure is shown; SpaceX's size is not a fact in facts.json.

## F011 · confirmed
- reread: SRC05 body ¶60–62: "at 11:50am in New York (16:50 GMT), it was trading at $111.50 per share, a 34 percent rise." Matches the claim and value (111.50 / 83 = +34.3 %).
- search: (web) "Anthropic stock first trade $111.50 time Nasdaq debut November 19 opened shortly before noon" → TechRepublic ("Opens at $111.50") and Stock Analysis ("opens 34 percent above IPO price") agree on $111.50. One report puts the first trade at 11:48 a.m. ET. One outlier gives about $115
- note: N0007 (minor). Do not show the exact minute.

## F012 · confirmed
- reread: SRC05 body ¶60–62: "It closed the day at $97.17, still nearly 17 percent higher than its IPO price." Matches, but 97.17 / 83 = +17.07 %, slightly above 17 %, not "nearly".
- search: (web) "Anthropic shares debut ANT opened at first trade closed $97.17 market value valuation" → AP: "close up 17% at $97.17"; The Next Web: "close 17% above their IPO price"; no contradiction on the price
- search: (web) "Anthropic ANT stock December 2026 shares since IPO" → one aggregator gives a $88.91 close on 20 Nov 2026; nothing later found
- note: N0008 (minor). Say "about 17 %".

## F014 · confirmed
- reread: SRC05 body ¶59–61: "said last week that it would offer 825 million shares … at a price range of $70 to $78 per share. However, that changed on Wednesday when the Dario Amodei-led company announced it would sell 980 million shares at $83 each." Matches, and both parts of the claim are in the paragraph.
- search: (EDGAR, S-1/A No. 2 filed 2026-11-10 and No. 3 filed 2026-11-17, covers) "825,000,000 Shares" → "It is currently estimated that the initial public offering price per share will be between $70.00 and $78.00"; 801,351,354 shares by Anthropic + 23,648,646 by selling stockholders; option 123,750,000. Primary confirmation
- search: (EDGAR, pricing FWP dated 2026-11-18) → 980,000,000 shares at $83.00; the 155m extra shares are all Anthropic's
- note: N0009 (minor). Cite the S-1/A and the pricing FWP as primary sources.

## F015 · contested
- reread: SRC05 body ¶59–61: "The artificial intelligence (AI) lab, valued at $2 trillion, said last week…". Al Jazeera gives no basis or time for the figure.
- search: (web, Reuters via Devdiscourse) "Anthropic IPO fully diluted valuation $1.5 trillion $83 Reuters" → "On a fully diluted basis, Anthropic's IPO values it at about $1.5 trillion … and on a non-diluted basis at about $1.1 trillion"
- search: (web, AP via Korea JoongAng Daily) → the $83 price "values the AI giant at $1.5 trillion"; AP's debut story says it was "at one point surpassing $2 trillion in value"
- search: (web) "\"Anthropic\" debut \"$2 trillion on a fully diluted basis\" opening" → Khaleej Times, Devdiscourse/Reuters, The Register and City AM give "over $2 trillion" fully diluted at the $111.50 opening; reports at the close range from about $1.75tn to "just under $1.8 trillion"
- note: N0003 (major). The $2tn is the fully diluted value at the first trade, not the value at the IPO price. Each figure needs its basis.

## F018 · corrected
- reread: SRC01 The Offering / Capitalization: the quoted counts (6,626,752,642 Class A, 5,323,285,271 Class N) are the base that the post-offering count "is based on": shares outstanding as of 30 Sep 2026 after the conversions. They do **not** include the shares sold in the IPO or the placement. The Offering table states "Class A common stock to be outstanding after this offering and the concurrent private placement: 7,583,103,996 shares (or 7,730,103,996 shares if the underwriters exercise their option … in full)" and "Class N … 5,636,538,278 shares"; all classes "13,219,642,276 shares (or 13,366,642,276 …)". Check: 6,626,752,642 + 956,351,354 = 7,583,103,996 and 5,323,285,271 + 313,253,007 = 5,636,538,278.
- reread: arithmetic redone. `calc/F018.py` gives 991.9 from the pre-offering counts. With the post-offering counts: 13,219,642,274 × $83 = $1,097.2bn (base deal), 13,366,642,274 × $83 = $1,109.4bn with the option, which was exercised in full (SRC02).
- search: (web, Reuters via Devdiscourse) "Anthropic IPO fully diluted valuation $1.5 trillion $83 Reuters" → "on a non-diluted basis at about $1.1 trillion"; it agrees with the corrected figure, not with $991.9bn
- search: (web) "\"Anthropic\" debut \"$2 trillion on a fully diluted basis\" opening" → Reuters: about $1.5tn on outstanding shares at $111.50; 13.37bn × 111.50 ≈ $1.49tn, consistent with the post-offering count
- note: N0002 (blocking). Wrong value; inputs F016 and F017 have the wrong share basis.

## F019 · confirmed
- reread: SRC01 Use of Proceeds (after p. 128): "We estimate that the net proceeds … will be approximately $104.8 billion, based upon the initial public offering price of $83.00 per share … or approximately $117.0 billion if the underwriters’ option … is exercised in full". Matches; both figures are the company's estimates.
- search: (SRC02, SRC03) "exercise in full" → the option was exercised in full at closing (SRC02 Item 8.01; SRC03 ¶16: $91.6bn gross received by Anthropic + $26.0bn placement), so the operative estimate is about $117.0bn, not $104.8bn
- note: N0010 (minor). Use about $117bn as the company's estimate of net proceeds after the option.

## F021 · confirmed
- reread: SRC01 Prospectus Summary, Overview (p. 7): "as demonstrated by revenue growing from $0 at commercial launch in the first quarter of 2023 to $17.0 billion for the three months ended September 30, 2026". Matches. The same sentence calls this "the fastest enterprise adoption of any technology in history", a company claim that is not in the fact. The MD&A adds Q3 2025 = $1.4bn.
- search: (EDGAR, S-1/A No. 3, 2026-11-17) "17.0 billion for the three months ended September 30, 2026" → same sentence; the H1 2026 figure in the 26 Oct S-1 ($16.3bn, per FourWeekMBA and HackerNoon) + $17.0bn ≈ the 9-month $33.2bn, consistent
- search: (SRC01, notes F-21) "recognizes revenue on a gross basis" → sales through cloud (CSP) marketplaces are booked gross, with Anthropic as principal
- note: N0011 (minor). The revenue is booked gross on cloud-marketplace sales, and "fastest adoption" is the company's own claim.

## F022 · confirmed
- reread: SRC01 Summary Consolidated Financial and Other Data, Statements of Operations: "Revenue | $ 41 | $ 386 | $ 4,585 | $ 2,545 | $ 33,242" (in millions; 2023, 2024, 2025, 9M 2025, 9M 2026). 2023 = $41m. Matches.
- search: (EDGAR, S-1/A No. 3) summary table → same row; (`wd-research xbrl 2130357 Revenues`) → no XBRL company facts yet (no 10-K filed; the tool errors); no contradiction

## F023 · confirmed
- reread: SRC01 Summary table, same row: 2024 = $386m. Matches.
- search: (web) "Anthropic S-1 revenue 2025 $4.6 billion nine months 2026 $33.2 billion net loss $104 billion convertible notes" → analyses of the S-1 (Decrypt, The Next Web/Reuters) give $386 million in 2024; no contradiction

## F024 · confirmed
- reread: SRC01 Summary table, same row: 2025 = $4,585m. Matches.
- search: (web) same query → "Anthropic's annual revenue increased from $386 million in 2024 to $4.585 billion in 2025"; The Next Web (Reuters): "revenue grew 12-fold"; no contradiction

## F025 · confirmed
- reread: SRC01 Summary table, same row: nine months to 30 Sep 2026 = $33,242m. Matches.
- search: (web) same query → the October S-1 had only H1 2026 ($16.3bn); the 9-month figure first appears in the later amendments (S-1/A No. 3 has the same $33,242m). $16.3bn + Q3 $17.0bn = $33.3bn, consistent with rounding; no contradiction

## F026 · confirmed
- reread: SRC01 Summary table: "Net loss (2) | $ (1,531) | $ (8,309) | $ (41,965) | $ (25,107) | $ (104,039)"; 2025 = −$41,965m. Matches. Of it, −$34,308m is the "Change in fair value of convertible notes, derivative liabilities, and SAFEs".
- search: (web) same query → Decrypt: "a net loss of nearly $42 billion in 2025 … about $34 billion of it was a non-cash charge tied to convertible financing"; no contradiction

## F027 · confirmed
- reread: SRC01 Summary table, Net loss row: 9M 2026 = −$104,039m. Matches. It is made of −$94,324m fair-value change (notes, derivative liabilities, SAFEs), −$10,397m other expense, an operating loss of −$1,260m, +$2,359m interest income and $417m tax.
- search: (EDGAR, S-1/A No. 3) Net loss row → same −$104,039m; (SRC05) "net loss of $104bn" → Al Jazeera: "net loss of $104bn in the first nine months of 2026"; no contradiction

## F028 · confirmed
- reread: SRC01 Summary table: "Operating loss | (551) | (2,980) | (8,060) | (5,224) | (1,260)"; 2025 = −$8,060m. Matches. 2025 operating expenses include a one-off "Bartz settlement" of $1,500m.
- search: (EDGAR, S-1/A No. 3) Operating loss row → same values; no contradiction

## F029 · confirmed
- reread: SRC01 Summary table, Operating loss row: 9M 2026 = −$1,260m. Matches. The MD&A gives Q3 2026 alone as −$567m (operating margin −3 %).
- search: (web) "Anthropic S-1 revenue 2025 $4.6 billion …" → HackerNoon/FourWeekMBA analysis of the S-1: H1 2026 operating loss $693m; $693m + Q3 $567m = $1,260m, consistent

## F030 · corrected
- reread: SRC01 MD&A, Liquidity and Capital Resources (p. 169): "accumulated deficit of $156.2 billion, which includes $135.1 billion related to changes in the fair value of our convertible notes driven by increases in our enterprise valuation and derivative liabilities since 2023, including $94.3 billion during the nine months ended September 30, 2026". The fact's quote stops before "and derivative liabilities since 2023", and its claim says "convertible notes" only. "Non-cash" is not in the sentence. It is an inference from the mark-to-market description (MD&A: "Because these instruments are marked to market, increases in our enterprise valuation drive increases in this expense").
- search: (EDGAR, S-1/A No. 3) "accumulated deficit of $156.2" → same sentence; (web) same S-1 query → analysts call the loss mostly non-cash ("an $80.7B loss that mostly isn't", HackerNoon, on H1 2026); no contradiction of the figures
- note: N0012 (minor). Claim should read "convertible notes and derivative liabilities"; "non-cash" needs its own wording.

## F031 · confirmed
- reread: SRC01 MD&A, Liquidity (p. 169): "We generated positive cash flows from operating activities of $6.6 billion for the nine months ended September 30, 2026". Matches. The same paragraph says operating and investing cash flows were negative in 2023, 2024 and 2025. Cash flow section: 9M 2026 investing −$36.5bn. Risk factors: "we expect these investments to result in significant net cash used in operating and investing activities for the foreseeable future".
- search: (web) "Anthropic prospectus $900.9 billion compute commitments positive operating cash flow $6.6 billion" → one report quotes $6.569bn of operating cash for the period; another cites a Goldman Sachs projection of no positive free cash flow until 2030; no contradiction of the figure
- note: N0013 (minor). Do not tell this as "turned cash-positive" (a lasting state).

## F032 · confirmed
- reread: SRC01 MD&A, Liquidity (p. 169): "As of September 30, 2026, we had cash and cash equivalents of $95.6 billion, $36.3 billion of short-term investments, and $14.8 billion available under the A&R Credit Facility". Matches. The figure is from before the IPO and excludes the short-term investments.
- search: (SRC01 Overview) "36.3 billion of short-term investments" → same figures repeated; (EDGAR, S-1/A No. 3) "cash and cash equivalents of $95.6 billion" → same; no contradiction

## F033 · confirmed
- reread: SRC01 Prospectus Summary, Our Approach to Compute ¶391–393 (p. 8): "As of and subsequent to September 30, 2026 … aggregate committed spend of approximately $900.9 billion, substantially all of which is related to compute and infrastructure"; $451.6bn before 31 Dec 2030, the rest substantially 2031–2045. Matches. Contractual Obligations ¶10633–10635: about $186.2bn is subject to termination rights or contingent conditions. The total excludes non-fixed arrangements estimated at "$150 billion to $175 billion".
- search: (web) "Anthropic prospectus $900.9 billion compute commitments positive operating cash flow $6.6 billion" → the figure rose across filings: $518bn (leaked prospectus / first S-1 coverage, Fortune, InvestmentNews), about $895.4bn (S-1/A of 2 Nov, Unite.AI), $900.9bn (final). The Register: the "compute tab could top $1T" when non-fixed payments are included; no contradiction of $900.9bn as of the final prospectus
- note: N0014 (minor). Give the scope of the figure; the link "the money goes mainly to compute" is our reading.

## F034 · confirmed
- reread: inputs F024 ($4,585m) and F023 ($386m) re-read in the SRC01 summary table; 4,585 / 386 = 11.878 → 11.9 (re-run `calc/F034.py`: 11.9).
- search: (web) "Anthropic S-1 revenue 2025 …" → Reuters via The Next Web and InvestmentNews: "12-fold revenue jump"; consistent

## F037 · confirmed
- reread: SRC08 ¶26: "Along with the model, we’re also introducing a command line tool for agentic coding, Claude Code. Claude Code is available as a limited research preview". Date: SRC08 ¶13 "PublishedFeb 24, 2025". Claim, date, type and wording match the copy.
- search: (web) "Claude 3.7 Sonnet Claude Code limited research preview February 24 2025" → TechCrunch (24 Feb 2025), SD Times and The Decoder report Claude Code launched with Claude 3.7 Sonnet as a limited research preview; no contradiction

## F038 · confirmed
- reread: SRC09 ¶23 (release of 2 Sep 2025, ¶7 "PublishedSep 2, 2025"): "since its full launch in May 2025" and "already generating over $500 million in run-rate revenue with usage growing more than 10x in just three months". Value, unit, date match; the figure is Anthropic's own metric and the wording attributes it ("Anthropic said…").
- search: (web) "Anthropic Series F $13 billion $183 billion ICONIQ Claude Code $500 million run-rate September 2025" → TechCrunch, Fast Company, PYMNTS repeat the company figure (over $500m run-rate, 10x usage in three months, full launch May 2025); no independent figure, no contradiction
- search: (SRC01) "Run-Rate Revenue is not a substitute for revenue prepared in accordance with GAAP" → the prospectus defines run-rate as an annualised trailing 28-day/one-month metric; keeps the "company account" attribution necessary

## F039 · confirmed
- reread: SRC01 Prospectus Summary (after p. 9, text-copy line "Claude Code. The clearest manifestation…"): "For enterprise use cases, we believe the launch of Claude Code was comparable in its impact to the introduction of the first widely adopted conversational SI assistants." The quote is in the copy (the reread tool missed it across a line break). Type opinion and attribution ("Anthropic's prospectus claims") are right. Two gaps: the claim drops the qualifier "For enterprise use cases", and "SI" is how this copy renders the summary text; the same sentence in the Business section (after p. 198) reads "conversational AI assistants".
- search: (SRC01) "first widely adopted" → two hits, Summary ("SI") and Business section ("AI"), same wording otherwise
- search: (web) "Anthropic prospectus Claude Code "comparable in its impact" conversational AI assistants" → no outlet quotes the sentence; Bloomberg (20 Feb 2026, "The Surprise Hit That Made Anthropic Into an AI Juggernaut") makes a similar ChatGPT-vs-Claude-Code comparison as its own analysis. The claim stays the company's opinion; no contradiction
- note: N0050 (minor) keep "for enterprise use cases"; quote the Business-section wording ("AI"), not "SI".

## F040 · confirmed
- reread: SRC09 ¶18: "Anthropic has completed a Series F fundraising of $13 billion led by ICONIQ. This financing values Anthropic at $183 billion post-money." Date 2 Sep 2025 (¶7). Matches.
- search: (web) same query as F038 → TechCrunch (2 Sep 2025), Yahoo Finance and GIC's own PDF give $13bn at $183bn post-money, ICONIQ lead, Fidelity and Lightspeed co-leads; no contradiction

## F041 · confirmed
- reread: SRC09 ¶21: "At the beginning of 2025 … run-rate revenue had grown to approximately $1 billion. By August 2025, just eight months later, our run-rate revenue reached over $5 billion". Values, dates and attribution match.
- search: (web) same query as F038 → Analytics India Mag and Constellation Research repeat "$1bn at start of 2025, over $5bn by August" from the release; no independent figure, no contradiction

## F042 · confirmed
- reread: SRC10 ¶19 (¶7 "PublishedFeb 12, 2026"): "We have raised $30 billion in Series G funding led by GIC and Coatue, valuing Anthropic at $380 billion post-money." Matches. ¶20 adds: "This round also includes a portion of the previously announced investments from Microsoft and NVIDIA."
- search: (web) "Anthropic Series G $30 billion $380 billion GIC Coatue run-rate revenue $14 billion" → Bloomberg (12 Feb 2026, "Anthropic Finalizes $30 Billion Funding at $380 Billion Value"), GIC newsroom and Crunchbase agree; no contradiction
- search: (SRC01) "for aggregate gross proceeds of $30.2" → Note 10: Q1 2026 sale of Series G-1/G-2 at $259.1364 for $30.2bn gross; consistent
- note: N0051 (minor) "new money" wording, see F046.

## F043 · confirmed
- reread: SRC10 ¶22: "Today, our run-rate revenue is $14 billion, with this figure growing over 10x annually in each of those past three years." Value, date (12 Feb 2026) and attribution match.
- search: (web) same query as F042 → Quartz, ITPro and Crunchbase repeat $14bn as the company's figure; one outlet places it in 2025, the release itself dates it to the raise. No contradiction

## F044 · confirmed
- reread: SRC12 ¶18 (¶7 "PublishedMay 28, 2026"): "Anthropic has raised $65 billion in Series H funding led by Altimeter Capital, Dragoneer, Greenoaks, and Sequoia Capital, valuing the company at $965 billion post-money." Matches.
- search: (web) "Anthropic Series H $65 billion $965 billion valuation run-rate revenue $47 billion" → TechCrunch (28 May 2026), Crunchbase and Yahoo Finance (Reuters) agree on $65bn at $965bn; no contradiction
- search: (SRC01) "589.0095" → Note 10: Q2 2026 sale of Series H-1/H-2 at $589.0095 for $65.2bn gross (F048); consistent

## F045 · confirmed
- reread: SRC12 ¶19: "our run-rate revenue crossed $47 billion earlier this month" (release of 28 May 2026 → May 2026). Matches, attributed.
- search: (web) same query as F044 → press repeats "crossed $47 billion in early May" from the release; no contradiction
- search: (SRC01) "Run-Rate Revenue was approximately" → "$81 billion as of October 31, 2026, up $10 billion from September 30, 2026"; later figure, consistent with the trend

## F046 · confirmed
- reread: SRC12 ¶21: "It also includes $15 billion of previously committed investments from hyperscalers, including $5 billion from Amazon". Matches.
- search: (web) same query as F044 → Crunchbase: the $15bn is Amazon's $5bn plus Google's $10bn, "bringing the new funding in the latest raise to … $50 billion"
- search: (SRC01) "Google invested $10.0 billion" → Note 9: "In May 2026 (unaudited), Google invested $10.0 billion in the Company’s Series H redeemable convertible preferred stock financing"; confirms Google's share
- note: N0051 (minor) name Google's $10bn and avoid "$65bn of new money".

## F047 · corrected
- reread: SRC01 Note 10 "Series G and Series H Financings (Unaudited)", F-48: "at a price of $259.1364 per share, for aggregate gross proceeds of $30.2 billion" (first quarter of 2026). Matches (found by text search; the reread tool missed the line break). The same paragraph adds a Q2 2026 sale of G-2 shares at the same price for "aggregate proceeds of $15.0 billion". The note is labelled "Unaudited", so the claim's "audited notes" is wrong in detail (the figure is in the notes to the financial statements, interim period, unaudited); no change in value.
- search: (SRC10) "$30 billion" → the release says $30bn; the $0.2bn gap is rounding in the release; no contradiction
- search: (web) same query as F042 → Bloomberg and Crunchbase give $30bn; no outlet gives a different gross amount
- note: N0052 (minor) drop "audited" from the claim.

## F048 · confirmed
- reread: SRC01 Note 10, F-48: "at a price of $589.0095 per share, for aggregate gross proceeds of $65.2 billion" (second quarter of 2026). Matches.
- search: (SRC12) "$65 billion" → release gives $65bn; consistent with $65.2bn gross
- search: (web) same query as F044 → no outlet gives a different amount

## F051 · confirmed
- reread: SRC01 Note 10 preferred-stock table as of 30 Sep 2026: Series A original issue price $2.57 (F049), Series H-1 $589.01 (F050). Same table, same basis. Redone: 589.01 / 2.57 = 229.19 → 229 (calc/F051.py prints 229.0). Matches.
- search: (SRC01) "10-for-1 stock split" → Note 1: split of 17 Sep 2026 on Class A/N; preferred conversion rate adjusted, per-share data retroactively adjusted. The pro forma table converts 853,394,043 preferred shares into 8,561,242,048 common (4,408,209,450 + 4,153,032,598), about 10 common per preferred. The ratio H/A holds, but neither price is comparable with the $83 IPO price (Series H ≈ $58.90 per common share)
- note: N0053 (minor) never set $589.01 or $2.57 next to $83.

## F052 · confirmed
- reread: SRC01 MD&A, Convertible Notes, Overview (p. 172): "approximately $6.2 billion aggregate principal amount of which remains outstanding"; table total $6,203m as of 30 Sep 2026. Matches its as_of date.
- search: (SRC01) "the conversion of $612.7 million in aggregate principal amount" → $612.7m of the notes convert into 292,768,653 Class N shares immediately before the IPO (up to Amazon's 12% cap); the rest stays as rollover notes. After the IPO about $5.6bn would remain (6,203 − 612.7, prospectus assumption, not a reported figure)
- note: N0054 (minor) date the $6.2bn to 30 Sep 2026.

## F053 · confirmed
- reread: SRC01 Outstanding Notes table (p. 172): Amazon 2023 NPA, $2,186m principal, conversion price $2.0928, 1,044,716,970 Class N shares; footnote (1): converts "at the lower of the fixed conversion price … and the initial price per share of Class A common stock". Matches (2,186m / 2.0928 = 1,044.5m shares, consistent).
- search: (SRC01) "$2.0928" → Note 9 repeats "a conversion price equal to the lower of (i) $2.0928 per share"; and 612.7m / 2.0928 = 292.76m, the IPO conversion share count; consistent

## F054 · confirmed
- reread: inputs F001 (SRC03: $83.00 IPO price) and F053 ($2.0928, per Class N share, post-split; Class N converts 1:1 into Class A). Redone: 83 / 2.0928 = 39.66 → 39.7 (calc/F054.py prints 39.7). Same per-share basis.
- search: (SRC01) "hold more than 12% of our capitalization" → conversion is capped at 12% of capitalisation; only $612.7m converted at the IPO, the rest converts quarterly at the lowest of $2.0928, the IPO price and the 10-day VWAP. The ratio is right; "Amazon turned $2.2bn into 40x" would not be
- note: N0055 (minor) wording.

## F055 · confirmed
- reread: SRC01 Prospectus Summary ownership paragraph: after the offering and private placement, based on share counts as of 30 Sep 2026, Amazon and Google "will hold 1,936,452,353 and 1,774,959,745 shares of our Class N common stock … and 14.6% and 13.4% of our outstanding capital stock, respectively". Matches. These are pro forma figures, and the shares are Class N.
- search: (SRC02) "Class N Common Stock has no voting rights" → 8-K Item 3.02: Class N has no voting rights except as required by law; and SRC01 adds that with full conversion of its notes Amazon "would hold 3,484,128,662 shares … 23.6% of our outstanding capital stock"
- note: N0056 (minor) say "non-voting" stakes.

## F057 · corrected
- reread: SRC01 Note Purchase Agreements table (p. 173): Google 2026 NPA "$ 20,000(1)", draw period ends December 2030, as of 30 Sep 2026. Footnote (1): "Will be reduced from $20.0 billion to $10.0 billion upon the closing of the concurrent private placement". Google section (p. 176): "The exercise of the option will reduce the remaining amount available for issuance under the Google 2026 NPA from $20.0 billion to $10.0 billion upon the closing of the concurrent private placement."
- search: (SRC02) "completed the private placement" → 8-K Item 3.02: on 20 Nov 2026 the company "completed the private placement of an aggregate of 313,253,007 shares" of Class N to seven buyers including Google LLC. The facility is therefore $10bn since 20 Nov 2026; "$20bn available" is true only as of 30 Sep 2026
- search: (SRC01) "Google 2026 NPA" → Note 9: originally up to $30.0bn (March 2026), cut to $20.0bn when Google put $10.0bn into the Series H (May 2026). Requests run "through December 31, 2030" and depend on compute and TTM-revenue conditions
- note: N0057 (major) value superseded by the IPO closing.

## F058 · confirmed
- reread: SRC14 ¶32: "FTX, the crypto exchange founded by Sam Bankman-Fried, reached an agreement to sell the majority of its stake in artificial intelligence startup Anthropic for $884 million." Article dated 25 Mar 2024; the deal was in "a filing submitted late Friday to a Delaware court" (22 Mar 2024). Matches.
- search: (web) "FTX estate sells Anthropic stake $884 million Mubadala March 2024" → CNBC, Axios, The Block, Blockworks agree: about two-thirds of the stake for $884m, largest buyer ATIC (Mubadala-linked); crypto.news later reports the rest sold for about $452m. No contradiction

## F064 · confirmed
- reread: SRC01 "Our Co-Founders", p. 257: "Prior to co-founding Anthropic, Mr. Brown led the engineering of GPT-3 at OpenAI". Matches (found by text search; reread tool missed the line break). Wording attributes it to the prospectus.
- search: (web) "Tom Brown Anthropic co-founder led GPT-3 engineering OpenAI first author "Language Models are Few-Shot Learners"" → alphaXiv profile (GPT-3 engineering lead, Dec 2018–Dec 2020) and several bios list him as first author of the GPT-3 paper (arXiv 2005.14165); no contradiction

## F068 · confirmed
- reread: SRC02 Item 3.02 ¶53: "The Class F Common Stock is entitled to an aggregate number of votes that equals 50.1% of the total voting power … on matters submitted to a vote of stockholders generally, including the election of directors other than the Company’s Class T directors." ¶52: one share sold to the Founder LLC for $7.00 on 20 Nov 2026. Matches; the claim leaves out the Class T exception.
- search: (SRC02) "Founder LLC" → Item 1.01: Stockholders' Agreement among the company, Anthropic Founders, LLC and the Long-Term Benefit Trust; indemnification of the seven co-founders; consistent
- note: N0058 (minor) Class T exception.

## F072 · confirmed
- reread: SRC15 ¶67–68: "The filing comes a little more than a week after its main rival, Anthropic, also filed to go public" and "OpenAI, which was last valued at $852 billion post-money, submitted a draft registration statement". Article dated 8 Jun 2026. Matches.
- search: (web) "OpenAI confidentially files IPO draft registration statement June 2026 $852 billion" → Axios (8 Jun 2026): "exactly one week" after Anthropic; CBS, Decrypt and TechRepublic confirm the confidential filing; Reuters (via Yahoo) gives $852bn post-money from March
- search: (web) "Anthropic confidentially submits draft registration statement IPO date 2026" → Anthropic announced its confidential draft S-1 on Mon 1 Jun 2026 (TechCrunch, GPB/NPR). 1 → 8 June is one week: "a little more than a week" is TechCrunch's phrase only
- note: N0059 (minor) say "a week later".

## F074 · confirmed
- reread: SRC01 Risk Factors, "Other Matters": "In February 2026, in response to our publicly stated position that our technology should not be used for mass domestic surveillance or fully autonomous weapons, the President of the United States stated that he had directed that all federal executive agencies cease using our technology. At the same time, the Secretary of War directed the Department of War to designate Anthropic as a “supply-chain risk to national security”". Then "On March 4, 2026, the Department of War sent us two letters" (§3252 and FASCSA §4713). Matches as the company's account. In February the Secretary *directed* the designation; the formal letters came in March.
- search: (SRC13) "On March 3" → Courthouse News: "On March 3, Secretary of Defense Pete Hegseth announced the designation"; SRC11 (AP) dates the outbreak to February. Dates differ between sources by step (February directive, 3–4 March designation)
- search: (web) "Anthropic Pentagon court ruling news December 2026" → AP, NPR, Al Jazeera and Fortune agree on the February start of the dispute; no contradiction
- note: N0060 (minor) February/March wording.

## F075 · confirmed
- reread: SRC11 ¶78 (AP via PBS, "Aug 28, 2026"): "U.S. District Judge Rita Lin issued a written order Thursday night that the Pentagon acted illegally by punishing the AI company for its criticism of the Department of Defense's views on AI use." Thursday = 27 Aug 2026. Matches. ¶99: "Anthropic has also filed a separate and narrower case that is still pending in the federal appeals court in Washington, D.C."
- search: (SRC01) "largely granted summary judgment" → prospectus (18 Nov 2026): order of 27 Aug 2026 "largely granted summary judgment in our favor"; final judgment entered; "The defendants filed notices of appeal of the preliminary injunction order and of the court’s final judgment."
- search: (web) "Justice Department notice of appeal Ninth Circuit Anthropic summary judgment October 2026" → FourWeekMBA reports a notice of appeal to the Ninth Circuit against the final judgment (Oct 2026, single non-legal source; the appeal itself is confirmed by SRC01); earlier PI appeal of 2 Apr 2026 (AP/WTOP, Axios, Bloomberg)
- search: (web) "Anthropic Pentagon Ninth Circuit appeal Judge Lin final judgment December 2026" and "Anthropic Pentagon court ruling news December 2026" → nothing dated December 2026; no Ninth Circuit ruling found up to 2026-12-10
- note: N0061 (major) the ruling is under appeal.

## F076 · confirmed
- reread: SRC11 ¶87: "Lin wrote that the government's actions "were based on a desire to make a public example out of Anthropic for its 'arrogance' in criticizing the government, not based on any articulable basis to believe that Anthropic would actually sabotage its model."" The judge's words, quoted by AP; type opinion and wording "the judge wrote…" right.
- search: (web) "Anthropic Pentagon court ruling news December 2026" → Fortune (28 Aug 2026, URL "anthropic-pentagon-ruling-rita-lin-arrogance"), NPR and ABC (AP) carry the same quote; no contradiction. Same appeal status as F075 (N0061)

## F077 · confirmed
- reread: SRC13 ¶117–119 (Courthouse News, 25 Sep 2026): "In a 2-1 decision, the appellate panel found the Pentagon had “ample support”…"; Katsas: "On more than one occasion, these restrictions have stopped Claude from performing tasks requested by government users"; joined by Judge Rao. Quote and attribution match. SRC13 also says "Hegseth’s determination relied on Section 4713" and that Judge Karen Henderson dissented.
- search: (SRC01) "We filed a petition for rehearing and rehearing en banc" → prospectus: the D.C. Circuit "denied our petition for review, ruling that the Department of War’s Section 4713 supply-chain risk designation was proper"; Anthropic asked for rehearing en banc
- search: (web) "Anthropic D.C. Circuit rehearing en banc supply chain risk" → Lawfare, MLex, GovInfoSecurity, The Next Web: rehearing petition filed 13 Oct 2026, government opposition 18 Nov 2026; Clearinghouse (case 47887, summary updated Nov 2026): case ongoing; the §3252 designation stays under the N.D. Cal. permanent injunction. No ruling on rehearing found up to 2026-12-10
- note: N0062 (major) scope (§4713 only) and pending rehearing.

## F078 · confirmed
- reread: SRC11 ¶80: "Anthropic CEO Dario Amodei refused to back down over concerns the company's products could be used for mass surveillance or autonomous armed drones." AP's words; matches.
- search: (SRC01) "fully autonomous weapons" → the company's own wording is "mass domestic surveillance or fully autonomous weapons"; SRC13 (Courthouse News) reports "lethal autonomous warfare and the mass surveillance of Americans". Same substance, different phrasing; no contradiction (AP's "armed drones" is AP's paraphrase, keep it attributed to AP or use the company's words)

## F079 · confirmed
- reread: SRC01 Risk Factors, intellectual property (p. 97): "in September 2025, we reached an agreement to settle a copyright infringement class action, captioned Bartz, et al. v. Anthropic PBC (“Bartz”), for $1.5 billion, which was approved by the district court in July 2026." Matches.
- search: (web) "Bartz v. Anthropic $1.5 billion settlement final approval" → Bloomberg Law, Jurist, The Next Web: final approval on 20 Jul 2026 by Judge Araceli Martínez-Olguín (Alsup gave preliminary approval in Sep 2025 and retired); about 482,000 works, roughly $3,000 per work; fees cut to about $101m
- search: (web) "Bartz Anthropic settlement objector appeal Ninth Circuit payments authors 2026" → Authors Alliance (21 Jul 2026) confirms final approval; the search summary reports a notice of appeal by class counsel (18 Aug 2026) on the fee order, not on the $1.5bn; not confirmed by a second source
- note: N0063 (minor) fee appeal may delay payments.

## F080 · confirmed
- reread: SRC01 Risk Factors, intellectual property (p. 97): "various publishers have filed suit against us alleging copyright infringement of song lyrics and unlawful removal of copyright management information in the cases captioned Concord Music Group, Inc., et al. v. Anthropic PBC … BMG … Round Hill … Sony Music Publishing … and others"; "We are vigorously defending ourselves in these pending lawsuits". Type allegation, status contested and wording "music publishers allege in court that…" are right.
- search: (web) "Concord Music v. Anthropic lyrics lawsuit 2026 ruling settlement" → Gizmodo / CDP Institute: Jan 2025 stipulation on lyric guardrails (partial, the suit continues); Complete Music Update: claims revived in the amended complaint; April 2026 stay order while cross-motions for summary judgment are briefed
- search: (web) "Anthropic music publishers summary judgment fair use lyrics decision Judge Eumi Lee" → cross-motions argued (hearing listed 15 Jul 2026), no summary-judgment ruling found up to 2026-12-10; still pending

## F081 · confirmed
- reread: SRC01 Other Matters ¶12589–12591 (prospectus, 18 Nov 2026): "The court entered final judgment largely in our favor. The defendants filed notices of appeal of the preliminary injunction order and of the court’s final judgment." Quote, date and attribution (company account of the case) match; type fact is right for the filing of the appeals. The Risk Factors copy of the same passage (¶4187–4188) only says "The defendants filed a notice of appeal of the preliminary injunction"; the fuller Other Matters text, chosen as locator, is consistent with it and adds the final judgment.
- search: (SRC01) "Ninth Circuit" → 0 hits; the prospectus does not name the appeals court or give a date for either notice
- search: (web) "Anthropic v. Department of War Ninth Circuit appeal final judgment Judge Rita Lin" → AP via WTOP (2 Apr 2026): appeal of the preliminary injunction; National Law Review: that appeal (No. 26-2011) held in abeyance on 27 Apr 2026; AI Weekly and National Law Review: notice of appeal to the Ninth Circuit against the 27 Aug judgment; Clearinghouse (case 47876): district case closed 27 Aug 2026, Ninth Circuit case ongoing as of Oct 2026. No contradiction
- search: (web) "Anthropic Pentagon appeal court December 2026" → nothing dated after Nov 2026; no Ninth Circuit ruling found up to 2026-12-10
- note: no new note; the appeals are pending, as N0061 (F075) already says. Keep "the government has appealed", not "the government lost".

## F082 · confirmed
- reread: SRC01 Risk Factors ¶4190–4193 and Other Matters ¶12592–12596: "On September 25, 2026, in a 2-1 split decision, the D.C. Circuit Court of Appeals denied our petition for review, ruling that the Department of War’s Section 4713 supply-chain risk designation was proper"; "We filed a petition for rehearing and rehearing en banc". Quote, date (`as_of` 2026-09-25) and attribution (company account) match. Same ruling as F077 (SRC13, Courthouse News: 2-1, Katsas for the majority, Henderson dissenting).
- search: (web) "Anthropic D.C. Circuit rehearing en banc Section 4713 supply chain risk decision" → National Law Review, Holland & Knight (29 Sep 2026), Taft, Bloomberg Law, The Hill: panel upheld the §4713 (FASCSA) designation 2-1 on 25 Sep 2026; the §3252 designation is a separate one, vacated and under the N.D. Cal. permanent injunction; MLex and Lawfare (15 Oct 2026): rehearing en banc petition filed 13 Oct 2026; Clearinghouse (case 47887, updated Nov 2026): case ongoing. No order on rehearing found up to 2026-12-10. No contradiction
- search: (web) "Anthropic Pentagon appeal court December 2026" → Al Jazeera, AP (PBS, CTV), Fast Company, The Next Web: same 25 Sep ruling; nothing dated December 2026
- note: no new note; wording "upheld one of the two designations" is right; the pending rehearing is already in N0062 (F077).

## Facts v4: new key facts F083–F146 (fourth independent session, 2026-12-11)
> checker: wd-factcheck subagent, never saw A1's session, `dossier.md`, `02_story/` or `HANDOVER.md` · copies: `.cache/sources/002-anthropic/sources/`, sha256 of all 35 copies re-computed and equal to facts.json v4 · web search tool, 2026-12-11 · 27 key facts in F083–F146: 22 confirmed · 1 corrected (F138) · 4 contested (F092, F134, F136, F137) · notes N0084–N0097 (5 major, 9 minor, no blocking)

## F083 · confirmed
- reread: SRC16 ¶23: "Born in San Francisco in 1983 to a Jewish mother and an Italian father". Matches; ¶24 names the parents (Elena Engel, Riccardo Amodei).
- search: (web) en.wikipedia.org/wiki/Dario_Amodei → "born on January 13, 1983 in San Francisco"; father Riccardo, Italian leather craftsman from Massa Marittima; mother Elena Engel, Jewish American born in Chicago; no contradiction

## F090 · confirmed
- reread: SRC16 ¶26: "His father Riccardo, who’d long fought a rare illness, lost the battle in 2006." Year and attribution (wording "Big Technology reports") match.
- search: (web) "Dario Amodei father hepatitis C Wired Levy" → Wikipedia (citing Wired 2025-05-28) says he "died of hepatitis C when Dario was 23" (Jan 1983 + 23 = 2006); Fortune 2025-08-01 also gives 2006; hepatitis C is not usually called rare
- search: (web) "Dario Amodei father died 2006 illness cure" → only unrelated namesakes; no other date found
- note: N0084 (minor) drop "rare"; the illness is named elsewhere as hepatitis C

## F092 · contested
- reread: SRC16 ¶27: "within four years, a new breakthrough turned the illness from something that was 50% fatal to 95% curable". Quote matches; it is the author's narration, not an Amodei quote.
- search: (web) "Dario Amodei father died rare illness became curable Princeton switched to biology" → Moneywise: Amodei wrote that his father died of a disease "cured only a few years after his death"
- search: (web) "Dario Amodei father hepatitis C Wired Levy" → Amodei quoted: "something like 40% curable when he died ... A few years after, a medicine was invented that made it 95% curable"; Fortune 2025-08-01: "from 50% to roughly 95% just three or four years later". Versions differ (40% curable vs 50% fatal; three, four or "a few" years). For hepatitis C, ~95% cure rates came with direct-acting antivirals approved 2013–2014, seven to eight years after 2006 (general medical history, not re-sourced here)
- note: N0085 (major) attribute to Amodei, drop "within four years" and the exact percentages

## F093 · confirmed
- reread: SRC16 ¶27: "“There was someone who worked on the cure to this disease, that managed to cure it, and save a bunch of people's lives,” Amodei says, “but could have saved even more.”" Verbatim, said by Amodei to the author (Alex Kantrowitz); type opinion and wording "Amodei told Big Technology" match.
- search: (web) "Dario Amodei father hepatitis C Wired Levy" → Fortune and other coverage report the same idea (a cure that came a few years too late) in other words; no contradiction of the quote

## F094 · confirmed
- reread: SRC16 ¶30: "“You heard what I just said, my father died because of cures that could have happened a few years [earlier]. I understand the benefit of this technology.”" Verbatim; "[earlier]" is the outlet's bracketed insertion.
- search: (web) "Dario Amodei father died rare illness became curable" → Moneywise: Amodei wrote "I feel the urgency personally"; same theme, no contradiction
- note: N0086 (minor) keep the brackets or voice it as indirect speech

## F097 · confirmed
- reread: SRC16 ¶54: "OpenAI still entrusted Amodei with the leadership of the GPT-3 project, handing him 50-60% of the entire company’s compute". Author's narration; wording "Big Technology reports" matches.
- search: (SRC17) "GPT" → OpenAI's own post (29 Dec 2020) credits Dario with building GPT-2 and GPT-3 and co-leading research direction with Ilya Sutskever; consistent
- search: (web) "Dario Amodei GPT-3 led project compute share OpenAI" → Stanford profile: "led the efforts to build GPT-2 and GPT-3"; no source found for or against the 50–60% compute share. Single-source figure, attributed

## F100 · confirmed
- reread: SRC16 ¶64: "“The leaders of a company, they have to be trustworthy people,” he says." Verbatim, Amodei to the author; the paragraph names no one; wording "without naming anyone" matches.
- search: (SRC27) "trust" → the WSJ (¶77) reports Dario said he "couldn't work with Brockman" at his exit; it is a separate statement, it does not change the quote or show who it was about

## F102 · confirmed
- reread: SRC16 ¶71: "So in December 2020, Amodei, Clark, Amodei’s sister Daniela, researcher Chris Olah, and a handful of others departed OpenAI to start something new." Matches.
- search: (SRC17) "leaving OpenAI" → "December 29, 2020 ... Today we’re announcing that Dario Amodei, VP of Research, is leaving OpenAI"; departure announced at an employee meeting "earlier this month"
- search: (SRC27) "end of 2020" → WSJ ¶77: "Toward the end of 2020 ... Weeks later, Dario, Daniela and nearly a dozen other employees had left OpenAI"; (SRC01) "co-founded Anthropic in January 2021"; (web) Wikipedia: "In 2020, they left OpenAI along with nine other employees". December 2020 holds for Dario; the group's exits run to about January 2021
- note: N0087 (minor) say "at the end of 2020"

## F104 · confirmed
- reread: SRC27 ¶62: "which he and his co-founders left in late 2020 over concerns about safety. But the reasons for their departure also include personal wounds that have never healed, including jockeying over more classic corporate issues such as power and credit." Matches; the article is by Keach Hagey and Berber Jin, WSJ, dated 28.03.2026 (¶48–50), reprinted by To Vima.
- search: (web) "Dario Amodei GPT-3 led project compute share OpenAI left December 2020 Daniela Chris Olah" → reporting (Kevin Roose via secondary sites, NewsBytes "over vision and trust") also mixes safety and trust/governance; the tovima.com page appears as the WSJ text; no contradiction
- note: N0088 (minor) as_of 2026-03-28 and WSJ byline

## F105 · confirmed
- reread: SRC01 ¶733–734 (Founder Voting Structure, after p. 14): "We believe that our seven co-founders, Dario Amodei, Daniela Amodei, Tom Brown, Jack Clark, Jared Kaplan, / Sam McCandlish, and Christopher Olah, as a group, are distinctly equipped to be stewards of our mission." Same text at ¶12820–12821. `wd-factcheck reread` reports "quote not found" because the quote crosses a line break of the copy.
- search: (SRC01) "co-founded Anthropic in January 2021" → each of the seven has a "co-founded Anthropic in January 2021" biography (¶12898–12935)
- search: (web) "Anthropic seven co-founders Tom Brown Jared Kaplan Sam McCandlish" → The Week, SF Standard, Anthropic leadership page list the same seven; no contradiction
- note: N0089 (minor) locator / quote across two lines

## F120 · confirmed
- reread: SRC28 ¶61 (Boris Cherny, 00:02:04): "There was no master plan. When I joined Anthropic, I was experimenting with different ways to use the model ... through the public API". Matches; Latent Space episode dated 7 May 2025; wording "Boris Cherny told Latent Space".
- search: (web) "Boris Cherny Claude Code started side project terminal internal DAU chart vertical" → Pragmatic Engineer and others: side project begun in September 2024, first used Claude in the terminal, then spread to the core team; no contradiction

## F123 · confirmed
- reread: SRC28 ¶61: "I remember we had this DAU chart for internal users. And I was just watching it, and it was vertical, like, for days." Verbatim, Cherny's own account; type opinion and attribution match.
- search: (web) "Boris Cherny Claude Code ... internal DAU chart vertical" → no other source shows the chart; self-reported, unverifiable; attributed as such

## F128 · confirmed
- reread: SRC29 ¶67: "In May–July 2026, around 39% of professional developers worldwide were using Claude Code at work, up from 18% in January 2026. In the United States, its adoption is even higher at 47%". All three figures match; ¶61–63: Developer Ecosystem Survey 2026, more than 15,000 professional developers.
- search: (web) "JetBrains Developer Ecosystem Survey 2026 Claude Code 39% developers at work" → JetBrains blog (2026-08-18), ITmedia @IT (2026-09-21, incl. US 47%), Gigazine, Digital Today give the same 39% / 18%; no contradiction
- note: N0090 (minor) vendor survey, keep the attribution and the sample size

## F129 · confirmed
- reread: SRC29 ¶67: "Claude Code is the most used AI coding tool for 31% of developers". Matches.
- search: (web) same search as F128 → Digital Today "Claude Code overtakes GitHub Copilot"; no other figure found; see N0090

## F132 · confirmed
- reread: SRC35 ¶32–33 (ABC News, 5 Feb 2026): "viewed by some investors as a potential replacement for widely-used enterprise products"; plugins "released on Friday" for "legal, finance or data marketing". Matches; investors' view, attributed.
- search: (web) "LegalZoom Thomson Reuters shares fell February 3 2026 Anthropic plugins percent" → Anthropic announced 11 open-source plugins for Claude Cowork on 30 January 2026; selloff from 3 Feb
- note: N0091 (minor) plugins released 30 Jan, not February

## F133 · confirmed
- reread: SRC35 ¶34: "Thomson Reuters, a data and services firm, and legal-tech company Legalzoom.com each fell more than 15% on Tuesday" (Tuesday = 3 Feb 2026). Matches.
- search: (SRC36) "Thomson Reuters" → ¶89: "legal giant Thomson Reuters slipped 18%"
- search: (web) "LegalZoom Thomson Reuters shares fell February 3 2026" → Reuters-based: LegalZoom −19.7%; Thomson Reuters −16% (Morningstar) to nearly −18%; both above 15%; no contradiction

## F134 · contested
- reread: SRC36 ¶88 (ITPro, 5 Feb 2026): "the S&P 500 software and services index slipped nearly 5%, according to Reuters, losing $830 billion in market value in a week that saw six straight days of losses." Matches; ITPro citing Reuters.
- search: (web) "Reuters S&P 500 software and services index $830 billion market value week" → only ITPro carries $830bn; the Reuters original not found; other coverage: more than $285bn wiped out in a single session; about $1 trillion since 28 January (different windows)
- note: N0092 (major) one outlet only; attribute or use a range

## F135 · confirmed
- reread: SRC23 ¶44: "dragged the shares down to an intraday low of $73.85 on November 25, below the $83 price that institutional buyers paid". Matches.
- search: (web) "Anthropic stock ANT intraday low $73.85 November 25 IPO" → Stocktwits and Coinpaper: low of $73.85 intraday on Wednesday 25 Nov, about 11% under $83; Seeking Alpha 52-week range 73.85–128.27; Motley Fool (SRC24 ¶222) "as low as $74"; no contradiction

## F136 · contested
- reread: SRC23 ¶29: "jumped 9.3% on Thursday, December 3, to a record high of $122.18"; ¶45: "ending with Thursday’s close at $122.18"; ¶46: "may have briefly reached an intraday peak of $123.20". Quote matches.
- search: (web) "Anthropic ANT closed December 3 2026 close price record $121.04 OR $122.18" → Yahoo Finance data (Seeking Alpha "previous close", FourWeekMBA daily closes) give $121.04 for 3 Dec; InsiderFinance calls $122.18 an intraday record; Aiera says close $122.18 (citing Reuters)
- search: (web) "Anthropic shares December 8 2026 stock price record high $128" → close $126.00 on 4 Dec (Seeking Alpha), 52-week high $128.27; so $122.18 was not the record after 4 Dec
- note: N0093 (major) close disputed and record superseded

## F137 · contested
- reread: SRC23 ¶30: "Anthropic’s market capitalization is about $1.63 trillion." Matches; Crypto Briefing's figure.
- search: (web) "Anthropic shares December 8 2026 stock price record high $128" → Equiti "valuation to $1.62 trillion"; FourWeekMBA "worth about $1.6 trillion"; vendors differ (share count, price)
- note: N0094 (major) say "about $1.6 trillion"

## F138 · corrected
- reread: SRC24 ¶213, ¶222: "By Trevor Jennewine – Dec 8, 2026 at 4:48AM EST"; "It currently trades at $116, representing a 40% premium to the IPO price of $83. But the stock has fallen as low as $74 and surged as high as $128." Price, premium and range match; the article went out before the 8 Dec open, so $116 is the 7 Dec price.
- search: (web) "Anthropic stock closes December 7 2026 ANT shares Monday" → Motley Fool 7 Dec 11:19 AM: "down 6.8%" at 10:55 a.m. from the 4 Dec close of $126.00 (≈ $117); no exact 7 Dec close found
- search: (web) fool.com/investing/2026/12/07/why-anthropic-stock-was-down-today → the price box on the page ($116.20, −1.92%) is labelled "As of 4:00 PM ET 12/10/26", the live quote, not 7 Dec
- note: N0095 (minor) as_of 2026-12-07

## F139 · confirmed
- reread: SRC30 ¶95 (Futurism, 21 Nov 2026): "“It’s already a bubble,” Gary Gensler, an MIT economist and the former head of the US Securities and Exchange Commission, told CNN this week." Matches; Gensler's words to CNN, relayed by Futurism.
- search: (web) "Gensler CNN \"already a bubble\" AI November 2026" → Inc., Anadolu Agency, Tom's Guide, Saudi Gazette report the same CNN interview (about 16 Nov 2026), "It's already a bubble", bust expected before the 2028 election; no contradiction (CNN original not opened)

## F141 · confirmed
- reread: SRC01 ¶2820–2823 (Risk Factors, p. 50): "Even minor degradations in model performance or increases in response latency could cause customers to reduce usage or switch to competitors." Verbatim; it is a risk factor; wording "the prospectus warns" matches.
- search: (SRC01) "switch to competitors" → same risk-factor context (customer retention, rapid AI change); risk factors are standard disclosures, not a report of an event; no contradiction

## F142 · confirmed
- reread: SRC33 ¶44 (CBS/Joe Walsh via Yahoo, 27–28 Feb 2026): "\"America's warfighters will never be held hostage by the ideological whims of Big Tech. This decision is final,\" Hegseth wrote." Verbatim; Hegseth's post on X.
- search: (web) "Hegseth \"held hostage by the ideological whims of Big Tech\" Anthropic supply chain risk" → Washington Times (27 Feb), Axios, AOL and PBS/AP quote the same two sentences; no contradiction

## F143 · confirmed
- reread: SRC33 ¶43: "Hegseth declared on X that effective immediately, \"no contractor, supplier, or partner that does business with the United States military may conduct any commercial activity with Anthropic.\"" Verbatim, Hegseth's words.
- search: (web) "Pentagon clarifies Anthropic supply chain risk designation scope ..." → at the formal notice (Bloomberg 5 Mar, NPR/Defense News/CBS 6 Mar 2026) a Pentagon official said the designation has "a narrow scope", restricting only use of Anthropic AI in Pentagon contracts; Microsoft and Lockheed said they could keep Claude outside Defense work. The quote stands; what applied was narrower
- note: N0096 (major) later event narrows the ban

## F144 · confirmed
- reread: SRC34 ¶482–490 (BankInfoSecurity/ISMG, Emilia David, 14 Oct 2026): "Anthropic filed an anticipated appeal ... arguing that the case's far-reaching implications demand a larger panel of judges"; ¶488: rehearing by the full D.C. Circuit "of 11 judges". Matches; claim "Oct 2026".
- search: (web) "Anthropic en banc petition D.C. Circuit supply chain risk rehearing denied OR granted December 2026" → MLex, Lawfare, unite.ai, Clearinghouse: petition filed 13 Oct 2026 (No. 26-1049); government opposition filed 18 Nov 2026; no report of a ruling found up to 11 Dec 2026; "still under appeal" holds

## F145 · confirmed
- reread: SRC01 ¶1623–1627 (summary data, note 2, p. 28): "$20.1 billion and $94.3 billion for the nine months ended September 30, 2025 and 2026, respectively"; cause "an increase in the fair value of our outstanding convertible promissory notes resulting from an increase in our enterprise valuation".
- search: (SRC01) statement of operations ¶1568–1574 "Change in fair value of convertible notes, derivative liabilities, and SAFEs" → (20,107) and (94,324) $m; net loss ¶1599–1604 (104,039) $m for the nine months 2026, so $94.3bn of a $104.0bn net loss (F027); MD&A ¶8269–8278 same $94,324m, +$74.2bn, +369%; no contradiction
- note: N0097 (minor) explain it is a fair-value accounting charge, not cash

## F147 · confirmed
- reread: (v6 check, 2026-12-11) SRC37 (Investor.gov bulletin, dated Oct. 14, 2022, ¶95) ¶98: "Historically, an initial public offering, or IPO, has referred to the first time a company offers its shares of capital stock to the general public." Verbatim. ¶103: "In conjunction with an IPO, a company usually applies to list its shares on an established stock exchange, such as the New York Stock Exchange or NASDAQ." The listing half of the claim is from ¶103, not from the quote
- search: (SRC01) "under the symbol" → cover ¶11–12: Anthropic's IPO came with a listing of its Class A stock on the Nasdaq Global Select Market under "ANT", the pattern ¶103 describes; no contradiction
- note: N0145 (minor) add the ¶103 sentence to the quote; "where anyone can buy and sell" rests on ¶103 "trading market"

## F148 · confirmed
- reread: SRC01 Definitions ¶306–310: "“Run-Rate Revenue” is an operating metric that refers to the estimated annualized value of our revenue-generating activity as of a measurement date, calculated as the sum of (i) our consumption-based fees during the trailing 28-day period ended on the measurement date, multiplied by 13, and (ii) our aggregate monthly subscription fees as of the measurement date, multiplied by 12." Quote verbatim (spans three lines of the copy, so `reread` misses it; `wd-research find` hits ¶306, ¶308). ¶3934: "Run-Rate Revenue is not a substitute for revenue prepared in accordance with GAAP or a forecast of revenue." ¶3929–3933: the metric "ha[s] not been independently verified by third parties"
- search: (SRC01) "Run-Rate Revenue" → ¶3935–3940 same definition (28-day consumption, single month of subscriptions, seasonal swings); no other definition in the copy
- search: (web) "Anthropic S-1 run-rate revenue definition trailing 28 days multiplied by 13" → HackerNoon, FourWeekMBA, Simon Willison, AlphaSense primer give the same formula and the "not a substitute for GAAP revenue" caveat; no contradiction
- note: N0148 (minor) wording: "last four weeks" covers only the consumption fees; company's own unaudited metric

## F149 · confirmed
- reread: SRC40 (Y Combinator, Post-Money Safe User Guide) ¶31: "A post-money valuation is just the valuation immediately after the investment is made. For example, if a company is raising $2 million at a $10 million pre-money valuation, generally that’s the same as saying that it is raising $2 million at a $12 million post-money valuation." Verbatim; claim and example match
- search: (SRC38, SEC small-business guide) "valuation" → no post-money definition there; the standard sense (pre-money + new money) is not contradicted by any source read
- note: N0146 (minor) YC is a practitioner guide (bible §8 tier 3, context only), not a regulator

## F150 · confirmed
- reread: SRC38 ¶201: "A convertible note is a loan made by an investor to a company that can be converted into a different security. ... Typically, the note will automatically convert from debt into preferred stock of the company upon the closing of the next funding round or other agreed upon conditions." Verbatim; claim matches. Wording "instead of being paid back" is a fair reading of "convert from debt"
- search: (SRC01) "convertible promissory notes" → the prospectus uses the term in the same sense (notes whose fair value rises with the valuation, ¶3780–3781); no contradiction

## F151 · confirmed
- reread: SRC39 ¶499: "Refers to court sessions with the entire membership of a court participating. U.S. circuit courts of appeals usually decide matters sitting in panels of three judges. However, all the judges in the court may decide certain matters together or review panel decisions sitting “en banc”". Verbatim; claim and wording match
- search: (facts.json F144, SRC34 ¶488) "full D.C. Circuit" → rehearing by the full court "of 11 judges"; consistent with the definition

## F152 · confirmed
- reread: SRC01 Underwriting ¶17405–17408: "We have granted to the underwriters an option, exercisable for 30 days from the date of this prospectus, to purchase up to an additional 147,000,000 shares of Class A common stock at the initial public offering price ... The underwriters may exercise this option solely for the purpose of covering over-allotments". Verbatim. Base deal 980,000,000 (¶17402 total; cover ¶57–58). Value, unit, date and wording match
- search: (SRC03 ¶16) "1,127,000,000" → closing release 20 Nov 2026: "including the full exercise by the underwriters of their option to purchase an additional 147,000,000 shares"
- search: (web) "Anthropic IPO underwriters exercise option 147 million additional shares greenshoe" → 8-K (ant-20261119.htm), Newsquawk, FourWeekMBA: option fully exercised, IPO about $93.5bn gross; no contradiction
- note: N0144 (minor) the option was exercised in full at closing

## F153 · confirmed
- reread: SRC01 Risk Factors ¶3775–3781: "We have incurred net losses in each year since our founding, including net losses of $1.5 billion, $8.3 billion, and $42.0 billion for the years ended December 31, 2023, 2024, and 2025 ... These net losses included changes in fair value of convertible notes, derivative liabilities, and SAFEs of $1.0 billion, $5.4 billion, and $34.3 billion". Verbatim; Anthropic's own statement (wording "Anthropic says" keeps it attributed)
- search: (SRC01 statement of operations ¶18823–18862) "Net loss" → $(1,531)m, $(8,309)m, $(41,965)m for 2023–2025; fair-value change (1,045), (5,434), (34,308); rounding matches. Cash-flow statement ¶19694–19720 adds the fair-value change back under "Adjustments to reconcile net loss to net cash", so "not cash spent" in the wording is supported
- search: (web) "Anthropic prospectus net loss 2025 $42.0 billion 2024 $8.3 billion convertible notes fair value" → Reuters-based coverage (Decrypt, Business Today, Korea Times): nearly $42bn loss in 2025, about $34bn non-cash charge; no contradiction
- note: none (no 2021–2022 figure disclosed, as the claim says)

## F154 · confirmed
- reread: SRC41 (claude.com, Anthropic, dated May 1, 2026, ¶105) ¶102: "Kostiantyn Vlasenko had never written a line of code when he set out to build Respiro. Just over a month later, his product was live on the App Store." Verbatim; company account. Same page: title "... in six weeks" (¶101), ¶133 "just under six weeks" from idea to App Store-ready, ¶122 "never shipped a line of code until February 2026", built for a Claude Code hackathon
- search: (SRC41) "six weeks" → the article gives "just over a month" and "just under six weeks"; no independent source checked (company case study)
- note: N0147 (minor) keep attributed; "about a month" vs the article's own "six weeks"

## Files read
- system/skills/wd-factcheck/SKILL.md
- docs/system/stages/02-factcheck.md
- docs/DECISIONS.md
- system/bible.en.md (§4, §8)
- docs/system/formats.md (sections facts.json, notes.json, counter_check.md)
- system/schemas/notes.schema.json
- videos/001-nvidia/01_research/counter_check.md (format example, first part)
- videos/001-nvidia/notes.json (format example, first 5 notes)
- videos/002-anthropic/01_research/facts.json
- videos/002-anthropic/01_research/calc/README.md
- videos/002-anthropic/01_research/calc/F003.py
- videos/002-anthropic/01_research/calc/F005.py
- videos/002-anthropic/01_research/calc/F008.py
- videos/002-anthropic/01_research/calc/F018.py
- videos/002-anthropic/01_research/calc/F034.py
- system/bin/wd-research (header only, for the commands)
- system/wdlib/research.py (User-Agent line only, grep)
- .cache/sources/002-anthropic/sources/SRC01_anthropic_pbc_final_prospectus_form_424b.htm (via a text copy in the scratchpad)
- .cache/sources/002-anthropic/sources/SRC02_anthropic_pbc_form_8_k_ipo_closing.htm (via text copy)
- .cache/sources/002-anthropic/sources/SRC03_anthropic_announces_closing_of_initial_p.html (via text copy)
- .cache/sources/002-anthropic/sources/SRC05_anthropic_starts_trading_in_the_us_after.html (via text copy)
- .cache/sources/002-anthropic/sources/SRC04, SRC06, SRC08–SRC15 (converted to text in the scratchpad in one batch; not read)
- EDGAR (downloaded to the scratchpad): anthropicpbc-fwppricing.htm (FWP, 2026-11-19), anthropicpbc-sx1ax2.htm (S-1/A No. 2, 2026-11-10), anthropicpbc-sx1ax3.htm (S-1/A No. 3, 2026-11-17)
- web: aa.com.tr factbox (biggest IPOs), adn.com (AP debut story), koreajoongangdaily.com (AP pricing story), devdiscourse.com (Reuters valuation story)
- CLAUDE.md
- system/skills/wd-factcheck/SKILL.md
- docs/system/stages/02-factcheck.md
- docs/DECISIONS.md
- system/bible.en.md
- docs/system/formats.md
- videos/001-nvidia/01_research/counter_check.md
- videos/001-nvidia/notes.json
- system/schemas/notes.schema.json
- system/schemas/common.schema.json
- videos/002-anthropic/01_research/facts.json
- videos/002-anthropic/01_research/calc/F051.py
- videos/002-anthropic/01_research/calc/F054.py
- system/bin/wd-factcheck
- .cache/sources/002-anthropic/sources/SRC01_anthropic_pbc_final_prospectus_form_424b.htm
- .cache/sources/002-anthropic/sources/SRC02_anthropic_pbc_form_8_k_ipo_closing.htm
- .cache/sources/002-anthropic/sources/SRC03_anthropic_announces_closing_of_initial_p.html
- .cache/sources/002-anthropic/sources/SRC04_anthropic_files_s_1_with_the_sec_for_pro.html
- .cache/sources/002-anthropic/sources/SRC05_anthropic_starts_trading_in_the_us_after.html
- .cache/sources/002-anthropic/sources/SRC06_anthropic_ceo_interview_why_he_quit_open.html
- .cache/sources/002-anthropic/sources/SRC08_claude_3_7_sonnet_and_claude_code.html
- .cache/sources/002-anthropic/sources/SRC09_anthropic_raises_series_f_at_183b_post_m.html
- .cache/sources/002-anthropic/sources/SRC10_anthropic_raises_30_billion_in_series_g_.html
- .cache/sources/002-anthropic/sources/SRC11_judge_says_pentagon_s_measures_against_a.html
- .cache/sources/002-anthropic/sources/SRC12_anthropic_raises_65b_in_series_h_funding.html
- .cache/sources/002-anthropic/sources/SRC13_dc_circuit_finds_pentagon_justified_in_l.html
- .cache/sources/002-anthropic/sources/SRC14_ftx_estate_selling_majority_stake_in_ai_.html
- .cache/sources/002-anthropic/sources/SRC15_following_anthropic_openai_files_confide.html
- (web) clearinghouse.net/case/47887 (Anthropic PBC v. United States Department of War, case summary)
- CLAUDE.md (third session, F081–F082)
- system/skills/wd-factcheck/SKILL.md
- docs/system/formats.md (section counter_check.md)
- videos/002-anthropic/01_research/facts.json (F075, F077, F081, F082; SRC01, SRC11, SRC13)
- videos/002-anthropic/01_research/counter_check.md
- system/bin/wd-factcheck (help only)
- system/wdlib/factcheck.py (reread function only)
- .cache/sources/002-anthropic/sources/SRC01_anthropic_pbc_final_prospectus_form_424b.htm (sha256 checked; text paragraphs ¶4181–4200 and ¶12577–12602 via wdlib.research)
- (web) search results only, 2026-12-10: wtop.com, natlawreview.com, joneswalker.com, aiweekly.co, clearinghouse.net/case/47876, clearinghouse.net/case/47887, lawfaremedia.org, mlex.com, hklaw.com, taftlaw.com, news.bloomberglaw.com, thehill.com, breakingdefense.com, aljazeera.com, pbs.org, fastcompany.com, thenextweb.com
- (block B quote check, 2026-12-11) system/skills/wd-factcheck/SKILL.md; docs/system/stages/02-factcheck.md; docs/system/overview.md (rclone lines only); system/wdlib/factcheck.py (parse only); videos/002-anthropic/notes.json (ids, N0064)
- (block B quote check, 2026-12-11) videos/002-anthropic/01_research/facts.json (F065, F066, F076, F077, F078; SRC06, SRC11, SRC13)
- (block B quote check, 2026-12-11) .cache/sources/002-anthropic/sources/SRC06_anthropic_ceo_interview_why_he_quit_open.html, SRC11_judge_says_pentagon_s_measures_against_a.html, SRC13_dc_circuit_finds_pentagon_justified_in_l.html (pulled from Drive with wd-research drive pull, R6 clean; sha256 equal to facts.json)
- (block B quote check, 2026-12-11, web) pbs.org live page of SRC11; courthousenews.com live page of SRC13 (HTTP 403, copy used); techcrunch.com 2026/08/28 Lin ruling; lawfaremedia.org en banc article (2026-10-15); search results only: aol.com, businesstoday.in, npr.org, fortune.com, mlex.com, thenextweb.com, unite.ai, hklaw.com
- (v4 check, 2026-12-11, fourth session) CLAUDE.md; system/skills/wd-factcheck/SKILL.md; docs/system/stages/02-factcheck.md; docs/system/formats.md (facts.json, notes.json, counter_check.md sections); system/schemas/notes.schema.json; system/wdlib/factcheck.py (parse); system/wdlib/checks.py (K1 lines); system/wdlib/research.py (function list)
- (v4 check) videos/002-anthropic/01_research/facts.json (v4: central_question, key facts F083–F145, sources); videos/002-anthropic/notes.json; videos/002-anthropic/01_research/counter_check.md
- (v4 check) .cache/sources/002-anthropic/sources/ all 35 copies (sha256 re-computed; text copies made in the scratchpad); read: SRC01, SRC16, SRC17, SRC23, SRC24, SRC27, SRC28, SRC29, SRC30, SRC33, SRC34, SRC35, SRC36
- (v4 check, web) en.wikipedia.org/wiki/Dario_Amodei; fool.com/investing/2026/12/07/why-anthropic-stock-was-down-today; search results only: stocktwits.com, coinpaper.com, seekingalpha.com, fourweekmba.com, insiderfinance.io, aiera.blog, equiti.com, blog.jetbrains.com, atmarkit.itmedia.co.jp, digitaltoday.co.kr, washingtontimes.com, axios.com, pbs.org, npr.org, bloomberg.com, defensenews.com, cbsnews.com, itpro.com, deeplearning.ai, morningstar.com, eweek.com, mlex.com, lawfaremedia.org, unite.ai, clearinghouse.net, inc.com, aa.com.tr, tomsguide.com, moneywise.com, fortune.com, theweek.com, sfstandard.com, newsletter.pragmaticengineer.com, openai.com
- (quote check 2, block B session 3, 2026-12-11) system/skills/wd-factcheck/SKILL.md; videos/002-anthropic/01_research/facts.json (F086, F099; SRC16); videos/002-anthropic/01_research/counter_check.md
- (quote check 2) .cache/sources/002-anthropic/sources/SRC16_the_making_of_dario_amodei.html (pulled from Drive with wd-research drive pull, R6 clean; sha256 equal to facts.json); read through wd-factcheck reread and wd-research find
- (quote check 2, web) search results only for both exact phrases: aiwiki.ai (attributes F086 to an interview with Alex Kantrowitz), no other hit for F099
- (v6 check, F147–F154, 2026-12-11) system/skills/wd-factcheck/SKILL.md; docs/system/stages/02-factcheck.md; docs/DECISIONS.md (grep); system/bible.en.md §4, §8; docs/system/formats.md (facts.json, notes.json, counter_check.md); system/schemas/notes.schema.json; system/wdlib/factcheck.py, system/wdlib/checks.py (K1 lines); videos/002-anthropic/01_research/facts.json (v6: F021, F058, F059, F143, F147–F154, sources); videos/002-anthropic/notes.json; videos/002-anthropic/01_research/counter_check.md
- (v6 check) .cache/sources/002-anthropic/sources/ SRC01, SRC03 (find only), SRC14, SRC33, SRC37, SRC38, SRC39, SRC40, SRC41 (sha256 equal to facts.json; text copies in the scratchpad)
- (v6 check, web) search results only: finimize.com, decrypt.co, businesstoday.in, koreatimes.co.kr, hackernoon.com, fourweekmba.com, simonwillison.net, alpha-sense.com, sec.gov (8-K ant-20261119), newsquawk.com, theblock.co, blockworks.co, cointelegraph.com, pymnts.com, anthropic.com (Series A post), dealroom.co, techcrunch.com

## Quote check for block B (2026-12-11)
Scope: the five quotes to be spoken or shown on screen. Source copies pulled from Drive (`wd-research drive pull`, "R6 clean"); sha256 of SRC06, SRC11, SRC13 equal to `facts.json`. Each `quote` was found verbatim in its copy with `wd-factcheck reread`.

| Fact | Verdict | Evidence (source + locator) | Note |
|---|---|---|---|
| F065 | confirmed | SRC06 Fortune, transcript, Amodei's answer to "Why did you leave OpenAI to form Anthropic?" (reread ¶34, last two sentences) | Verbatim; speaker is Dario Amodei (interviewer Jeremy Kahn). Date: the interview was at Fortune Brainstorm Tech "in July" 2023 (article intro); the article is dated 2023-09-26, so cite it as "told Fortune in July 2023", not "Fortune, July 2023 article". "That idea" refers to the two beliefs (scaling + safety) stated just before; "trusted each other" is about the founding group, not about OpenAI's leadership. Web search: the same transcript is syndicated (AOL); no other wording found. Text is Fortune's transcript, not checked against the video audio. |
| F066 | confirmed | SRC06, same answer (reread ¶34, third sentence) | Verbatim. It is the first of "two things" the group believed; on screen it may start at "…if you pour more compute…" without changing meaning. Same date remark as F065. |
| F076 | confirmed | SRC11 AP (Kaitlyn Huamani) via PBS NewsHour, 2026-08-28, para after the newsletter box (reread ¶87); live page re-fetched 2026-12-11, same sentence, no correction note | Verbatim fragment of Judge Rita Lin's written order of Thursday 2026-08-27 (N.D. Cal.). TechCrunch (2026-08-28) gives the opening: "words and deeds confirm that the challenged actions were based on a desire to make a public example out of Anthropic for its 'arrogance'…". Keep the inner quote marks around 'arrogance': it is the government's word quoted by the judge, not her own label. The AP sentence continues "…not based on any articulable basis to believe that Anthropic would actually sabotage its model"; cutting it is allowed with "…". Ruling under appeal (F081, N0064). |
| F077 | confirmed | SRC13 Courthouse News, 2026-09-25, 4th body para (reread ¶118) | Verbatim first sentence of a longer quote; speaker U.S. Circuit Judge Gregory Katsas, majority opinion, joined by Judge Neomi Rao; Judge Karen Henderson dissented (2-1). Decision Friday 2026-09-25. Live page blocks fetches (HTTP 403); copy used. Later event: Anthropic petitioned for rehearing en banc on 2026-10-13, pending as of the latest reports found (Lawfare 2026-10-15, MLex); already covered by N0064. |
| F078 | confirmed | SRC11 AP via PBS, 2026-08-28, 3rd body para "The dispute between the AI company…" (reread ¶80); live page re-fetched 2026-12-11, same sentence | Verbatim AP sentence (narrator, not Amodei). Locator in facts.json says "para 2"; it is the 3rd paragraph of the story. "Autonomous armed drones" is AP's wording; Amodei's own statement (26-27 Feb 2026, PBS/AP, Fortune) speaks of "mass domestic surveillance" and "fully autonomous weapons". See N0065. |

## Quote check 2 (block B session 3, 2026-12-11): F086, F099
Source: SRC16, Alex Kantrowitz, "The Making of Dario Amodei", Big Technology, published 2025-07-29 (datePublished in the copy). Copy pulled from Drive (`wd-research drive pull`, "R6 clean"), sha256 equal to `facts.json`. Both locators equal the output of `wd-research find`; both passages are before the paywall break. Both quotes are inside quotation marks and attributed by the author to Amodei in the present tense ("he says", "Amodei says"), so they are his words to the journalist, not paraphrase.

| Fact | Verdict | Evidence (source + locator) | Note |
|---|---|---|---|
| F086 | confirmed | SRC16, section "A Curable Illness", ¶24: "His father Riccardo Amodei was a trained leathersmith. “They gave me a sense of right and wrong and what was important in the world,” he says, “imbuing a strong sense of responsibility.”" | Verbatim; speaker Dario Amodei; "they" = his parents, Elena Engel and Riccardo Amodei (same paragraph). The sentence continues with "imbuing a strong sense of responsibility" (also his words); cutting it changes nothing. Wording "Amodei has said of his parents" is fair; "told Big Technology (2025)" also fair. Web: an aiwiki.ai biography repeats the same words, attributed to Kantrowitz; no other wording found. |
| F099 | confirmed, with a context condition | SRC16, section "The Split", ¶61: "“Many of those things,” Amodei says, “are not things that you control just by training the models.”" Preceding ¶60 (author's narration): "Though Amodei led OpenAI’s model development, and directed a good chunk of its compute, parts of the company were out of his hands. This included deciding when to release models, personnel matters, how the company deploys its technology, and how it represents itself externally." | Verbatim fragment; speaker Dario Amodei, to Big Technology. Out of context the fragment is misleading: on its own it reads as a remark about AI models being hard to steer by training (alignment), but "those things" are OpenAI's corporate decisions he did not control while there (release timing, personnel, deployment, external representation). Minimum faithful form: narration first states what was out of his hands at OpenAI, then the full quote with its opening, "Many of those things are not things that you control just by training the models." The source says "things", not "decisions": "decisions" (facts.json claim) is acceptable only outside quotation marks. Web: no other source carries the phrase. |

## Script claims check (v6 check, 2026-12-11): three lines of script v5, against facts.json only
| Claim | Verdict | Evidence | Note |
|---|---|---|---|
| (a) "After FTX went bankrupt, its estate sold most of that stake" | not supported as written | F058 / SRC14 ¶32: the estate "reached an agreement to sell the majority"; ¶43: "The sales are not yet final and must be cleared by Judge John Dorsey"; ¶35 "Bankrupt crypto exchange FTX" supports "went bankrupt". No fact records that the sale closed. Web: court approval of the sale process 22 Feb 2024 (The Block, Blockworks); completion not found | N0141 (major) |
| (b) "At first, Hegseth wrote that no contractor, supplier or partner of the military could do business with Anthropic at all. The Pentagon later narrowed that." | first sentence supported; second unsourced | F143 / SRC33 ¶43 "may conduct any commercial activity with Anthropic" (fair paraphrase). The narrowing is only in N0096 and F143's wording; no fact carries it | N0142 (major) |
| (c) "So for its first two years, the money came from investors" | half supported | F059 (founded Jan 2021) + F021 (revenue $0 at commercial launch, Q1 2023) support "no revenue for about two years". Neither says where the money came from. Web: Series A $124m, May 2021 (anthropic.com); Series B $580m, Apr 2022 (TechCrunch) | N0143 (major) |

## Quote check 3 + script v15 claims (block C session 6, 2026-12-11)
Scope: F121–F123 now spoken by CH22 as Boris Cherny's own words (card "Reconstruction — from Boris Cherny, Latent Space"), and the new or changed lines of script v15 listed below, against `facts.json` v6. SRC28 pulled from Drive (`wd-research drive pull`, "R6 clean"), sha256 `b2ef1b6d…43e22b8` equal to `facts.json`. Speaker check: the copy's intro (Swyx [00:00:12]: "today we're in the studio with Cat Wu and Boris Cherny"), hosts Alessio and Swyx; the only "Boris" in the transcript is Boris Cherny. Episode dated May 7, 2025.

| Fact / line | Verdict | Evidence (source + locator) | Note |
|---|---|---|---|
| F121 (l. 457, CH22) | confirmed | SRC28 ¶61, Boris [00:02:04]: "I was using it to, like, look at what music I was listening to and react to that." | Verbatim; speaker Boris Cherny. Preceded in ¶61 by "one of the really weird experiments was this quad [Claude] that runs in a terminal", which supports the narrator's "did something odd" (l. 456). |
| F122 (l. 458, CH22) | confirmed | SRC28 ¶61, same answer: "And then at some point, I gave it access to the terminal and the ability to code." | Verbatim; speaker Boris Cherny. |
| F123 (l. 460, CH22, partial) | confirmed (re-confirmed) | SRC28 ¶61, same answer: "I remember we had this DAU chart for internal users. And I was just watching it, and it was vertical, like, for days." | The spoken cut starts at "I was just watching it…": meaning unchanged, because l. 459 (narrator) supplies the dropped context ("He watched the chart of internal users"); "it" = the DAU chart of internal users. |
| F122 tag on l. 440 (narrator) "one engineer was already letting it type in his terminal" | supported with a wording fix | SRC28 ¶61 ("When I joined Anthropic… through the public API"); no fact dates this against Oct 2024 | "already" unsupported; "it" reads as computer use. Fix: "one engineer was letting the model type in his terminal". N0177 (minor). |
| F078 (l. 107) "Anthropic's future chief executive, Dario Amodei" | supported | SRC11 ¶80 (AP): "Anthropic CEO Dario Amodei…" | "future" correct against 1983 (F083). |
| F066 (l. 287, CH20 in full) | supported | SRC06 ¶34, Dario Amodei to Jeremy Kahn: "One was the idea that if you pour more compute into these models, they’ll get better and better and that there’s almost no end to this." | Verbatim (apostrophe style only). l. 286 "the group shared beliefs. The first was about scale" matches "a group of us… belief in two things". |
| F150 (l. 389, CH11) "It can turn into shares instead. The lender becomes an owner." | supported | SRC38 ¶201: "a loan made by an investor to a company that can be converted into a different security" (typically preferred stock) | "can" keeps the condition. |
| F117 (l. 436, CH02) "It reads the screen, clicks and types, like we do." | supported | SRC20 ¶27: "use computers the way people do—by looking at a screen, moving a cursor, clicking buttons, and typing text" | — |
| F118 (l. 438, CH02) "They call it experimental." | supported | SRC20 ¶27: "At this stage, it is still experimental" | Scene set at the Oct 2024 launch; present tense fine there. |
| F148 (l. 503, CH11) "It's the company's own measure: a recent stretch of sales, scaled up to a year." | supported | SRC01 ¶306–310 (trailing 28-day consumption fees × 13 + monthly subscriptions × 12; operating metric, not GAAP revenue, ¶3934) | The exact formula is the Nov 2026 prospectus definition; the Sep 2025 figure (F038, SRC09) is not defined in its release, so do not show the 28-day formula next to the 2025 number. |
| F149 (l. 522, CH11) valuation line | supported with a wording fix | SRC40 ¶31: "A post-money valuation is just the valuation immediately after the investment is made." | The rounds shown next are post-money (F040). Fix: "…sets a value on the whole company, new money included." N0177 (minor). |
| F147 (l. 632, CH11) | supported | SRC37 ¶98, ¶103: first time a company offers its shares to the general public; usually listed on an exchange | Matches F147's wording. |
| F030 (l. 666, CH11) | supported | SRC01 ¶9486: "$135.1 billion related to changes in the fair value of our convertible notes driven by increases in our enterprise valuation and derivative liabilities" | Mechanism line, no figure; "No cash went out" = F030 wording "not cash spent". |
| F076 (l. 594, narrator) | supported with a wording fix | SRC11 ¶87 (AP): "Lin wrote that the government's actions \"were based on a desire to make a public example out of Anthropic for its 'arrogance'…\"" | "found" → "wrote" (AP and F076 wording; SRC01: preliminary injunction, then final judgment, under appeal). N0176. |
| F076 (l. 595, narrator) "For what she called its \"arrogance\"" | not supported as written | SRC11 ¶87: 'arrogance' is in inner quotation marks inside the judge's sentence; SRC33: "Hegseth called Anthropic \"sanctimonious\" and arrogant" | The word is the government's charge quoted by the judge, not her label. N0176 (major), fix given there. |
| B04.04 l. 246 CH03 "So he ran the biggest project there, and still didn't make the big calls?" | supported | SRC16 ¶54 (F097): leadership of GPT-3, "50-60% of the entire company’s compute", "a 100x project"; ¶60 (F098): release timing, personnel, deployment, external representation out of his hands | Recap of l. 207–209, which carry the Big Technology attribution; "biggest" is a fair reading of more than half the company's compute. |

Read (this check):
- system/skills/wd-factcheck/SKILL.md; docs/system/stages/02-factcheck.md; system/bible.en.md §4, §8; system/schemas/notes.schema.json; system/bin/wd-research (help); docs/system/overview.md (rclone lines only)
- videos/002-anthropic/01_research/facts.json (F030, F038, F040, F066, F075, F076, F078, F083, F097, F098, F117, F118, F120–F124, F145, F147–F150; SRC28); videos/002-anthropic/01_research/counter_check.md; videos/002-anthropic/notes.json (last note, ids)
- videos/002-anthropic/02_story/script.md v15 (header and lines 100–110, 207–221, 236–250, 380–392, 428–460, 496–524, 586–597, 626–634, 658–668)
- .cache/sources/002-anthropic/sources/SRC28 (sha256 equal to facts.json; speaker intro and ¶60–62), SRC06 ¶33–35, SRC11 ¶86–88, SRC16 ¶53–55 (via wd-factcheck reread); keyword search ("arrogan", "preliminary injunction") over all copies: hits in SRC01, SRC11, SRC33, SRC39
