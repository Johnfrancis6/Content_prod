# Counter-check · 001-nvidia · facts v1 (+ F061 of v2)
> checker: wd-factcheck (independent session, never saw A1's session or dossier.md) · date: 2026-12-04 · copies: `wd-research drive pull 001-nvidia`, R6 clean · 27 key facts (sensitive + central question)

Verdicts on the 27 key facts of v1: 23 confirmed · 2 corrected (F006, F032) · 2 contested (F059, F060). v2 adds one key fact, F061 (confirmed). No blocking note. Notes N0001–N0014 in `notes.json`.
Web searches: US web search tool, 2026-12-04. EDGAR reads: `wd-research` fetcher (declared User-Agent), 2026-12-04.

## F004 · confirmed
- reread: SRC01 MD&A Overview ¶198: proprietary NV standard, Direct3D/OpenGL adopted "by the end of 1996", NV1 sales stopped in Q1 1996. Claim, date and wording match the copy.
- search: (web) "Nvidia NV1 1995 Sega NV2 cancelled RIVA 128 August 1997 history Direct3D" → IEEE Computer Society / Jon Peddie and Tom's Hardware histories agree (NV1's quadratic-surface model lost to Direct3D's polygons); no contradiction
- note: N0007 (minor). The source's own order (sales stop in Q1 1996, adoption "by end-1996") must not be told as "the standards won, then sales stopped".

## F005 · confirmed
- reread: SRC01 ¶198: "ceased development of the NV2, a product designed for a game console platform, and began developing the RIVA128". Matches. SRC01 does not name Sega (the Sega link rests on F006).
- search: (web) same query as F004 → press histories link the NV2 to Sega's next console (Wikipedia's claim is tagged "citation needed"); no contradiction of the SRC01 wording

## F006 · corrected
- reread: SRC06 ¶20: the sentence quoted is the NVIDIA blog's own narration, not Huang's words (¶19 and ¶21 are his quotes, ¶20 is not). The claim holds as "Nvidia's account"; the wording "Jensen Huang has said…" attributes a paraphrase to him.
- search: (web) "Jensen Huang NTU commencement speech Sega contract bankruptcy transcript" → Digitimes and World Journal transcripts have Huang saying "I needed Sega to pay us or Nvidia would be out of business" and that Sega's CEO's agreement "gave us six months to live". The substance is confirmed, but the direct words are in third-party transcripts, not in SRC06
- note: N0001 (major). Attribute to Nvidia's account, or add a transcript as a source for Huang's own words.

## F007 · confirmed
- reread: SRC06 ¶21: direct quote, introduced by "he said". Matches word for word.
- search: (web) same query as F006 → the transcripts carry the same lesson (humility, asking for help); no contradiction

## F008 · confirmed
- reread: SRC01 ¶198: shipments August 1997 / March 1998 / July 1998; "designed to be compatible with Microsoft's Direct3D". Matches.
- search: (web) same query as F004 → Wikipedia (NV3) gives 25 August 1997, and the IEEE piece calls RIVA 128 a Direct3D-compatible turnaround; no contradiction

## F015 · confirmed
- reread: SRC01 Use of Proceeds ¶169: "estimated to be approximately $37.3 million ($43.1 million if … over-allotment … exercised in full)". Matches, and the claim says "estimated".
- search: (SRC03) "public offering" → statement of stockholders' equity ¶461: "Sale of common stock under public offering, net of issuance costs of $4.5 million … 37,539" (USD k, 7,000,000 split-adjusted shares). The recorded figure is $37.5 m, which does not contradict the estimate
- note: N0009 (minor) on the recorded figure.

## F017 · confirmed
- reread: SRC03 Item 1 ¶83: agreement on 5 March 2000; "In April 2000, Microsoft paid us $200.0 million as an advance against graphics chip purchases". Matches.
- search: (web) "Microsoft $200 million advance Nvidia Xbox chip 2000 dispute arbitration" → Game Developer (April 2000) confirms the advance. A later pricing dispute went to arbitration and was settled in February 2003 (Gamespot, internetnews). No contradiction of the amount
- note: N0010 (minor). The advance was repayable or convertible if Microsoft ended the deal (¶83).

## F019 · confirmed
- reread: SRC03 Item 3 ¶121 and ¶162: 3dfx suit of 21 Sept 1998 (RIVA TNT, TNT2, TNT Ultra), Nvidia's suit of 28 Aug 2000, and "jointly filed to dismiss with prejudice" after the closing. Matches. Allegation wording is correct ("accused … never reached a verdict").
- search: (web) "3dfx sued Nvidia patent infringement September 1998 RIVA TNT lawsuit dismissed after Nvidia bought 3dfx assets" → The Register (22 Sept 1998) and Slashdot/The Register (Aug 2000) confirm both suits; no press account of the end found, so the 10-K remains the source for the dismissal; no contradiction

## F021 · confirmed
- reread: SRC11 8-K Item 8.01 ¶37–38: $150–200 m charge stated on 2 July 2008. ¶38: "we have not been able to determine a root cause"; the contributing factors are the weak material set, system thermal designs and customer use patterns.
- search: (web) "Nvidia notebook GPU defect 2008 charge additional charges $196 million later total settlement class action" → TechSpot, The Register, Computerworld, Tom's Hardware confirm the charge, plus investor and consumer suits; no contradiction of the range
- note: N0006 (minor). The claim's "(weak die/packaging material)" reads as the single cause.

## F022 · confirmed
- reread: SRC04 ¶189, ¶462 (recorded in Q2 fiscal 2009), ¶1207 (≈ 6.0 pt hit to gross margin) and ¶975 ($8.0 m insurance reimbursement). $196.0 m matches everywhere.
- search: (web) same query as F021 → Tom's Hardware ("Faulty GPUs cost Nvidia $43.6 million": spending against the reserve, not a new charge) and PCWorld; no source reports a second charge
- search: (SRC04) "material set" + "$" → 12 hits, all $196.0 m; no other amount

## F028 · confirmed
- reread: SRC04 Item 1 ¶134 (also ¶989): "GeForce GTX 295 and GeForce GTX 285 which were designed based on Compute Unified Device Architecture, or CUDA, technology". Matches.
- search: (web) "Nvidia CUDA launched 2006 2007 GeForce 8800 general-purpose GPU computing history" → CUDA was announced in Nov 2006 with the GeForce 8800 GTX (Nvidia blog "CUDA at 20", Jon Peddie Research). F028 is true but late (fiscal 2009) and weak support for the central question's "became general-purpose computers"
- search: (SRC06) "CUDA" → ¶22: Nvidia's own account: the 2007 decision to put CUDA in all GPUs was costly, criticised, and "didn't pay off for years until the chips started being used for machine learning"
- note: N0004 (major). Suggests better facts for the CUDA turn.

## F029 · confirmed
- reread: SRC18 §5 p. 6 ¶35: "five to six days on two NVIDIA GTX 580 3GB GPUs". Matches. The word "gaming" in the claim is not in the source.
- search: (web) "AlexNet trained two GTX 580 GPUs five to six days Krizhevsky 2012" → Wikipedia, d2l.ai and copies of the paper agree; no contradiction
- note: N0008 (minor) on "gaming".

## F030 · confirmed
- reread: SRC07 ¶124–125: "The SEC's order finds that … failed to disclose that cryptomining was a significant element of its material revenue growth". Matches, and the claim is typed `allegation` with a correct wording.
- search: (web) "SEC charges Nvidia cryptomining disclosures May 6 2022 $5.5 million penalty settled" → CNBC, Al Jazeera, The Register, CFO Dive report the same findings; The Register places them in "most of 2017" (calendar), the SEC in fiscal 2018 (consistent); no contradiction

## F031 · confirmed
- reread: SRC07 ¶127: "Without admitting or denying the SEC's findings, NVIDIA agreed to a cease-and-desist order and to pay a $5.5 million penalty." Matches.
- search: (web) same query as F030 → $5.5 m and 6 May 2022 confirmed by four outlets; no contradiction

## F032 · corrected
- reread: SRC20 ¶6–7: per curiam of 11 Dec 2024, "The writ of certiorari is dismissed as improvidently granted." Matches. The clause "so the suit continues" is not in SRC20 or the quote: it is an inference without a source.
- search: (EDGAR) latest Nvidia 10-Q, Q2 fiscal 2027, filed 2026-08-26, legal proceedings → the judgment issued 13 Jan 2025; the Ninth Circuit judgment took effect on 20 Feb 2025 and the case was remanded to the district court; class certified on 25 Mar 2026 (holders 10 Aug 2017–15 Nov 2018). This supports "the suit continues", with a new source and date
- search: (web) "NVIDIA v. E. Ohman J:or Fonder AB after Supreme Court dismissal district court … status 2026" → Kessler Topaz page, Reuters column (Apr 2026: Nvidia appealed the certification). One aggregator reports a settlement filed for preliminary approval on 24 Nov 2026, not confirmed by a second source
- note: N0002 (major).

## F034 · confirmed
- reread: SRC17 8-K Item 2.01 ¶46: completed on 27 April 2020 "for approximately $7.0 billion" ($125.00 per share in cash, ¶47). Matches.
- search: (web) "Nvidia Mellanox acquisition completed April 27 2020 $6.9 billion $7 billion" → Nvidia press release ($7 bn transaction value); the 8-K/A gives a $7.13 bn preliminary purchase consideration (an accounting measure, not a contradiction)

## F036 · confirmed
- reread: SRC14 8-K Item 1.02 ¶43: terminated on 8 Feb 2022 "because of significant regulatory challenges". Matches. Same paragraph: the sellers keep the $1.25 bn prepayment; $1.36 bn charge in Q1 fiscal 2023.
- search: (web) "Nvidia Arm deal terminated February 8 2022 regulatory challenges $1.25 billion" → Nvidia press release, Fortune, Computerworld: the FTC suit (Dec 2021) and the UK CMA concerns; no contradiction
- note: N0014 (minor). Suggests the $1.25 bn as a fact.

## F037 · confirmed
- reread: SRC15 8-K Item 8.01 ¶43: USG informed Nvidia on 26 Aug 2022 of a licence requirement "effective immediately" for China (incl. Hong Kong) and Russia, for A100 and H100. Matches. The same ¶ says Nvidia does not sell in Russia.
- search: (web) "August 31 2022 Nvidia 8-K US government license requirement A100 H100 China Russia" → CNBC, Tom's Hardware, Bloomberg (≈ $400 m of quarterly sales at stake); some outlets date it to the 31 Aug filing, while the 8-K dates the notice to 26 Aug; no contradiction

## F039 · confirmed
- reread: SRC05 Item 1A ¶257 (also ¶527): "$4.5 billion charge in the first quarter of fiscal year 2026 associated with H20". Matches.
- search: (SRC16) "5.5 billion" → ¶44: the April 2025 8-K expected "up to approximately $5.5 billion" of charges. That was the estimate; $4.5 bn is the amount recorded
- search: (web) "Nvidia H20 $4.5 billion charge first quarter fiscal 2026 actual versus $5.5 billion expected" → Nvidia Q1 FY2026 release and TechCrunch confirm $4.5 bn recorded vs $5.5 bn expected; no contradiction
- note: N0012 (minor). Keep the two figures apart.

## F040 · confirmed
- reread: SRC05 ¶258: August 2025 licences; "approximately $60 million in H20 revenue under those licenses"; officials expected 15 % or more, "but the USG did not publish a regulation codifying such requirement". Matches.
- search: (web) "Nvidia H20 licenses August 2025 15% revenue share US government no regulation H20 revenue $60 million" → NPR, Fortune, Al Jazeera confirm the 15 % arrangement; no press source gives a different H20 revenue figure (the 10-K is the only source for $60 m)

## F041 · confirmed
- reread: SRC05 ¶269 (also ¶550): "The Chinese government has encouraged customers to purchase from our China-based competitors and discouraged customers from purchasing … our data center products". Matches, attributed to Nvidia's report.
- search: (web) "China discourages companies buying Nvidia H20 chips regulators 2025" → Bloomberg (Sept 2024 and Aug 2025, "window guidance"), Al Jazeera, Tom's Hardware corroborate. Reuters-sourced reports add that firms were not ordered to stop; no contradiction of Nvidia's statement

## F050 · confirmed
- reread: inputs F048 = SRC05 segment table "Data Center $ 193,737" (found at ¶3382 of the copy; the locator says ¶3380) and F045 = SRC02 XBRL us-gaap:Revenues FY2026 215,938,000,000 (accession 0001045810-26-000021), equal to SRC05 ¶738 "215,938". 193,737 / 215,938 = 89.72 % → 89.7.
- search: (web) "Nvidia fiscal 2026 10-K customer concentration … data center share of revenue" → secondary sources give 89.7 % and 92 % (the 92 % is not from the 10-K's segment table); the 10-K is primary, so no contradiction

## F052 · confirmed
- reread: inputs F045 (above) and F024 = SRC02 XBRL Revenues FY2009 3,424,859,000 in two filings (0001045810-10-000006, -11-000015), equal to SRC04 ¶838 "3,424,859" (original 10-K, no restatement). 215,938 / 3,424.859 = 63.05 → 63.
- search: (SRC04) "3,424,859" → same figure in the original fiscal 2009 10-K; no contradiction

## F053 · confirmed
- reread: SRC05 ¶487 and ¶933: "one direct customer represented 22% … another direct customer represented 14%". Matches. ¶932 defines direct customers as AIBs, distributors, ODMs, OEMs, CSPs, AI model makers and system integrators: the 22 % buyer is not necessarily an end user.
- search: (web) "Nvidia fiscal 2026 10-K customer concentration 22% 14% direct customers" → TradingView, Daloopa and Motley Fool repeat 22 %/14 % from the 10-K; no contradiction
- note: N0005 (minor). Do not name or guess the customer.

## F082 · confirmed
- reread: split out of F053 in session 08 (stage 08, PI1: the 14 % bar of B12.04 needs its own fact). Same sentence, SRC05 ¶487 and ¶933, already reread under F053 above: "another direct customer represented 14%".
- search: (web, under F053) "Nvidia fiscal 2026 10-K customer concentration 22% 14% direct customers" → TradingView, Daloopa and Motley Fool repeat 14 % from the 10-K; no contradiction (not searched again)
- note: N0005 applies (do not name or guess the customer).

## F058 · confirmed
- reread: SRC08 (AP via ABC7) ¶6/¶8: "Nvidia has become the first $5 trillion company, just three months after … $4 trillion". Matches. The copy's page date is Thursday 30 Oct 2025; the claim dates the event 29 Oct.
- search: (web) "Nvidia first company $5 trillion market value October 29 2025 close" → Fortune, Boston Globe, OPB, Semafor (all 29 Oct 2025): closed at $207.04, ≈ $5.03 tn. The date is right; no contradiction
- note: N0013 (minor).

## F059 · contested
- reread: SRC10 (Reuters via Khaleej Times) ¶90: "evaporating $593 billion … a record one-day loss for any company on Wall Street". Matches the copy.
- search: (web) "Nvidia January 27 2025 DeepSeek market value loss $589 billion $593 billion record" → Bloomberg: $589 bn, ≈ 17 %, largest in market history; Reuters-sourced Investing.com: $589 bn, −16.86 %. Washington Times ≈ $560 bn; Fortune and TechCrunch ≈ $600 bn. Serious sources disagree on the amount; all agree it was a record
- note: N0003 (major).

## F060 · contested
- reread: SRC09 (Tom's Hardware) ¶535: "wiped out over $589 billion"; "nearly 17% drop from its opening price of $142.02". Matches the copy. "From its opening price" is a doubtful basis: the ≈ 17 % fall is usually measured from the previous close.
- search: (web) same query as F059 → Bloomberg confirms $589 bn; the Reuters/LSEG copy says $593 bn
- note: N0003 (major).

## F061 · confirmed
- reread: (added by A1 in facts v2, from N0002) SRC21 ¶1846: "On February 20, 2025, the Ninth Circuit's judgment … took effect, and the case was remanded to the district court"; "On March 25, 2026, the district court granted plaintiffs' motion for class certification". Matches. The SRC21 sha256 (4357708b…) is the copy the checker read during the F032 search.
- search: (web) the F032 query → Kessler Topaz and a Reuters column (Apr 2026) confirm the certification and Nvidia's appeal of it; a settlement filed on 24 Nov 2026 is reported by one aggregator only (see N0002)

# Facts v3 additions (F064–F081) · session 03b · 2026-12-05
> checker: wd-factcheck pass run in the same session as A1 (session 03b), re-reading only `facts.json` v3 and the hashed source copies; **independence by discipline, not by separation** (limit logged in STATE). dossier.md not opened. Copies: SRC22–SRC32 fetched 2026-12-05 by `wd-research source`, `verify` R6 clean. Verdicts: 16 confirmed · 1 corrected (F069) · 1 contested (F081). Notes N0023–N0028.

## F064 · confirmed
- reread: SRC22 ¶23: "In 1993, three friends — Huang, Chris Malachowsky and Curtis Priem — met at Denny’s to discuss creating a chip…". Nvidia's account; wording attributes it.
- search: (web) "Nvidia founded Denny's booth Huang Malachowsky Priem 1993 meeting" → Fortune 2023, CNBC/NBC, ABC (AP) carry the same story; Fortune adds they could not meet at their Sun Microsystems office; no contradiction

## F065 · confirmed
- reread: SRC06 ¶16: "having swapped his signature black leather jacket for a black graduation robe". Nvidia's own description.
- search: (SRC28) "Huang" → GTC 2024 wrap-up shows him on stage; no source contradicts the jacket as his usual attribute

## F066 · confirmed
- reread: SRC23 (bio): "Prior to founding NVIDIA, Huang worked at LSI Logic and Advanced Micro Devices." No dates on that page.
- search: (web) "Jensen Huang AMD microprocessor designer LSI Logic before Nvidia career" → Nvidia board page, Stanford, Britannica agree (AMD first, then LSI Logic); dates vary by source, so no dates are used

## F067 · confirmed
- reread: SRC30 ¶250 (Oneida Baptist Institute, eastern Kentucky), ¶255 ("assigned to clean the bathrooms"). Matches the claim.
- search: (SRC25) "toilet" → Fortune (Dec 2025, Rogan podcast): rural Kentucky boarding school, youngest student at 9, assigned to clean the toilets; consistent. The year differs (NPR context "early 1970s", Fortune "mid-1970s")
- note: N0028 (minor) — no year on screen.

## F068 · confirmed
- reread: SRC30 ¶251: "They all had pocket knives — and when they get in fights, it's not pretty." Inside quotation marks, introduced by "Huang says" (¶251). Huang's own words.
- search: (web) "Jensen Huang Oneida roommate … bullied" → other outlets quote the same NPR line; **no account of bullying in Huang's own words found** (D-48: bullying stays out)

## F069 · corrected
- reread: SRC24 ¶29: "Sega’s president, Shoichiro Irimajiri, saw potential in Nvidia and agreed to invest $5 million". ¶34: Sega's official post (15 Jul 2026) also says former president Irimajiri decided support of about $5 million.
- search: (web) "Sega invested $5 million Nvidia 1996 Irimajiri six months to live" → $5 million confirmed (TNW, BGR, Windows Central, Tom's Hardware); **his title differs**: Tom's Hardware and TechSpot call him the head of Sega of America at the time; **the year differs** (1995 in TNW, 1996 elsewhere). as_of "1996" is not in SRC24
- note: N0023 (major).

## F070 · confirmed
- reread: SRC24 ¶31: inside quotation marks, "Huang said last year". Huang's own words as quoted by VGC; the original 2025 interview is not named.
- search: (web) "\"if they invested that money in us, it was likely to be lost\" Huang Sega" → no other copy found. The 2023 NTU speech transcripts (Digitimes, per N0001) carry the same substance ("I needed Sega to pay us or Nvidia would be out of business")
- note: N0024 (minor).

## F071 · confirmed
- reread: SRC24 ¶21 (15th Jul 2026), ¶23 ("reunited with Sega’s former president in a Tokyo arcade this week"). Before the cut-off (2026-07-26).
- search: (SRC24) "Irimajiri" → ¶24 names the arcade (Sega Akihabara, now GiGO Akihabara 3) and ¶33 "Huang appeared on stage with former Sega president Irimajiri"; no contradiction

## F072 · confirmed
- reread: SRC29 ¶30: "“You know the phrase ’30 days from going out of business,’ I’ve used for 33 years,” Huang said on an episode of The Joe Rogan Experience." Huang's words.
- search: (web) "Jensen Huang \"30 days from going out of business\" employees" → Entrepreneur, AOL/Benzinga and Fortune 2023 report the same phrase; Inc. and others say it was his opener for internal presentations (press, not Huang's words)

## F073 · confirmed
- reread: SRC26 ¶245 (December 2, 2021), ¶253–254: the FTC "sued to block", "would … allow the combined firm to unfairly undermine Nvidia’s rivals". Type allegation is right.
- search: (web) "FTC dismisses Nvidia Arm administrative complaint 2022 after deal abandoned" → FTC case page: Nvidia terminated the deal in February 2022 and the Commission dismissed the complaint; nothing was ruled on the merits, consistent with the wording

## F074 · confirmed
- reread: SRC26 ¶265: "The Commission vote to issue the administrative complaint was 4-0."
- search: (web) "ftc.gov press release FTC Sues to Block $40 Billion Semiconductor Chip Merger Commission vote" → same 4-0 vote in press summaries; no contradiction

## F075 · confirmed
- reread: SRC27 ¶29–30: Google, Microsoft and Qualcomm "asking antitrust officials to intervene, said people familiar with the process who asked not to be identified". Anonymous sources in reference press = bible §4 colour level B.
- search: (web) "Qualcomm publicly opposed Nvidia Arm acquisition Amon statement regulators 2021" → CNBC (12 Feb 2021) reports Qualcomm's objection to the FTC, EC, CMA and SAMR, also from unnamed people; Qualcomm declined to comment. Two outlets, both anonymous: no on-record CEO statement found
- note: N0025 (minor).

## F076 · confirmed
- reread: SRC28 ¶5 (March 18, 2024), ¶15: "introduced that technology — the company’s new Blackwell computing platform".
- search: (web) "Nvidia GTC 2024 keynote Blackwell Huang" → TechCrunch, Fortune, TechRepublic (18–19 Mar 2024) agree

## F077 · confirmed
- reread: SRC28 ¶34: "Huang held up a board with the system. “This computer is the first of its kind where this much computing fits into this small of a space,” Huang said." Inside quotation marks.
- search: (web) same query as F076 → press quotes other lines of the same keynote ("one giant GPU"); none contradicts this one

## F078 · confirmed
- reread: SRC32 ¶16–17: released 25 years before the post; "introduced as the world’s first GPU". Wording keeps it as Nvidia's term.
- search: (web) "GeForce 256 1999 \"world's first GPU\" press release" → announced 31 Aug 1999, shipped 11 Oct 1999 (TweakTown, PC Gamer); PC Gamer notes Sony used "GPU" earlier for the PS1
- note: N0026 (minor).

## F079 · confirmed
- reread: SRC31 ¶51: "developed in 2012 by then University of Toronto graduate students Alex Krizhevsky and Ilya Sutskever and their faculty advisor Geoffrey Hinton."
- search: (SRC18) "University of Toronto" → the 2012 paper lists all three authors at the University of Toronto; consistent

## F080 · confirmed
- reread: SRC31 ¶70: "The training was done on a computer with two NVIDIA cards in Krizhevsky’s bedroom at his parents’ house."
- search: (SRC18) "GTX 580" → the paper: "five to six days on two NVIDIA GTX 580 3GB GPUs" (F029); consistent. The scene is a bedroom, not a university lab

## F081 · contested
- reread: SRC32 ¶38: "Huang donated the first NVIDIA DGX-1 AI supercomputer … to OpenAI".
- search: (SRC25) "nonprofit" → Fortune (Rogan, Dec 2025): Huang said "A nonprofit is not buying a $300,000 computer", "But Musk … insisted", then he delivered it himself: bought or donated is unclear between the two accounts
- note: N0027 (minor).


## Files read
- CLAUDE.md
- docs/archive/briefs/session_02_factcheck.md
- docs/system/stages/02-factcheck.md
- docs/DECISIONS.md (lines D-28, D-34, D-38, D-42, D-44, D-45, via grep)
- docs/system/formats.md
- docs/system/bible.en.md (§4, §8)
- system/skills/wd-factcheck/SKILL.md
- system/skills/wd-research/SKILL.md (searched for the Tools section only)
- system/schemas/notes.schema.json
- system/schemas/facts.schema.json (top level)
- system/wdlib/checks.py
- system/wdlib/criteria.py
- system/wdlib/research.py
- system/bin/wd-research
- system/bin/wd-ci
- system/tests/helpers.py
- system/tests/test_video.py
- system/tests/test_research.py (first 40 lines)
- .gitignore
- videos/001-nvidia/01_research/facts.json
- videos/001-nvidia/01_research/calc/F050.py
- videos/001-nvidia/01_research/calc/F052.py
- .cache/sources/001-nvidia/sources/SRC01, SRC02, SRC03, SRC04, SRC05, SRC06, SRC07, SRC08, SRC09, SRC10, SRC11, SRC14, SRC15, SRC16, SRC17, SRC18, SRC20 (via wd-research text extraction)
- EDGAR (scratchpad copies): 10-Q nvda-20260726, NT 10-Q q3fy27nt10-q, 8-K nvda-20261111, nvda-20261117, nvda-20261122
- (session 03b, 2026-12-05) videos/001-nvidia/01_research/facts.json v3 (F064–F081 only)
- .cache/sources/001-nvidia/sources/SRC06, SRC18, SRC22, SRC23, SRC24, SRC25, SRC26, SRC27, SRC28, SRC29, SRC30, SRC31, SRC32 (via wd-research find / wd-factcheck reread)
