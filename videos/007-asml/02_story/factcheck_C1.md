# 007-asml: independent fact-check of script v1 (C1)

Date: 2026-12-24. Checked: `script.md` (47 blocks, spoken lines and `> show:` labels) against `facts.json` v5, the source copies and a web search. Notes, HANDOVER and git log were not read.

**Verdict: usable after corrections. 0 blocking, 6 major, 14 minor. 30 blocks have no problem.**

- Quotes: every `quote` in facts.json was found word for word in its source copy by script (F065 is a calculation and has none). All real quotes in the script (F033, F040, F048, F055, F072, F081, F090, F097) are verbatim, and no trim changes the meaning. F033 was also found in the ASML 2025 annual report itself.
- F065 recomputed: 0.70^10 = 2.82 %, 0.65^10 = 1.35 %, ratio 0.477. "Almost three", "barely more than one" and "less than half" are correct.
- Other derived figures: 193 / 13.5 = 14.3 ("about fourteen times": correct). 24.9 % = "a small quarter": correct. 1997 to 2026 = 29 years ("nearly thirty": correct). 2010 to 2019 = nine: correct. 2006 to 2019 = thirteen: correct.

## News check, 24 December 2026

- **MATCH Act (S.6088, Export Controls Modernization Act): no signature or veto found.** Stock Analysis, 23 Dec: "He has not said whether he will sign or veto it"; deadline 1 January; Bloomberg reads him as leaning toward a veto. Semafor, 22 Dec: he can also let it become law without signing. B14.01 is true today and will probably be out of date at publication (note 16).
- **Chinese EUV wafer or chip: no credible report.** Tom's Hardware (Aug 2026): "hasn't yet exposed a wafer". Fortune (18 Dec 2026): "still not ready for commercial application". One aggregator (WireUnwired, 29 Jan 2026) says Reuters reported wafers exposed at 5-7 nm on 25 January 2026. No Reuters text was found, and The Diplomat (July), Tom's Hardware (August) and Fortune (December) contradict it. Do not use it. "No working chip has been reported" stands.
- **DUV report: unchanged.** Tech Wire Asia says Reuters confirmed production a day later and named the maker (Shanghai Aishengna). About 5 in 2026 and 20 in 2027 remain targets. No confirmed delivery was found.

## New facts F084 to F097

| Fact | Result |
|---|---|
| F084 | Confirmed. ASML's own page (SRC28) says it too: "more than 14 times shorter than DUV light". Prefer SRC28 (primary) to Asia Daily. |
| F085 | Confirmed. |
| F086 | Confirmed (anonymous source: attribution required). |
| F087 | Confirmed. |
| F088 | Confirmed. |
| F089 | Confirmed. |
| F090 | Confirmed, verbatim. |
| F091 | Confirmed. |
| F092 | **Correct the scope.** Fouquet supports export controls on EUV; his warning is about extending them to older DUV machines. Source: "Fouquet does not reject export controls. He supports protecting the most advanced technology and named EUV as a clear example. His disagreement is with extending restrictions uniformly to older DUV systems". The quote is Asia Daily's paraphrase, not his words. See note 6. |
| F093 | True, but **claim wider than SRC12**, which gives 7 nm, overlay errors and yield. "Time" is in SRC15; "SMIC does this on ASML machines" is in SRC25 ("the same route SMIC already runs on its installed ASML fleet"). Add both sources. |
| F094 | Confirmed. |
| F095 | Confirmed (anonymous source). The source says "often". |
| F096 | Confirmed. |
| F097 | Confirmed, verbatim. |

Older facts, source only: the year 2017 in F076 is not in SRC21; it is in SRC02 (The Diplomat: "the 250 watts of output that ASML's light source achieved in 2017 to produce 125 wafers per hour"). For "Mirrors that only one company makes" (B15.01), F032 only says "sole supplier"; the same Fortune article supports the wider line: "currently the only company capable of mass-producing the mirrors used in ASML's lithography machines". Add that quote to F032.

## Major

**1. B03.03: "Down the hall, about a hundred young graduates take machine parts to pieces, and put them back together [F015]. A camera films each desk."**
Problem: anonymous-source claim stated as fact with no attribution in the block, and "down the hall" puts the team inside the secret EUV lab. Reuters does not say where it works, and it also works on DUV machines.
Evidence: SRC01, "A team of around 100 recent university graduates is focused on reverse-engineering components from both EUV and DUV lithography machines, according to the people."
Proposed: "Reuters also describes a team of about a hundred young graduates. They take machine parts to pieces, and put them back together [F015]. A camera films each desk. Get it right, and you win a bonus [F015]."

**2. B05.01: "Big customers stand up in public. They read out what ASML had promised, and what it has [F074]." (label "2006", customers on screen at the first switch-on)**
Problem: chronology. Benschop does not date the attacks and does not link them to the 2006 prototypes, which went to two research centres (imec and SUNY), not to chipmakers. Customers cite promises made "years ago". The delays documented at the time are from around 2012 (see note 3).
Evidence: SRC21, "Multiple customers would refer to our source roadmap and say, this is what you promised years ago, and the reality is nowhere near it."
Proposed: "And it drags on. Years later, big customers stand up in public. They read out what ASML had promised, and what it has [F074]. It's not a nice afternoon." Show: the 2006 label leaves before the customers come in.

**3. B05.02: "So in 2013, ASML buys the company that makes the lamp: Cymer, in San Diego [F075]. The first tests had looked promising." / "Maybe this isn't so hard."**
Problem: the order suggests ASML was still hopeful when it bought Cymer. The early success came before; by February 2012 Cymer had admitted that it was far behind. The purchase was a way out of the trouble. "The lamp" also suggests Cymer made the weak 2006 lamp, which used another technology (discharge plasma, "DPP").
Evidence: SRC21, partners since "the early 2000s", "later acquiring the company in 2013. But the R&D was much harder than anticipated"; SRC07, Cymer "was developing a better power source"; Semiconductor Engineering, 3 Feb 2012 (https://semiengineering.com/cymers-euv-power-source-roadmap-slips), Cymer's CEO: "We are significantly behind our roadmap".
Proposed (same beats): "ASML bets on a better lamp, from Cymer, in San Diego. The first tests look promising [F081]." / "Maybe this is not as hard as we expected [F081]." / "Years later, one of the engineers in charge sums it up." / "And boy, we were wrong [F081]." / "In 2013, ASML ends up buying the whole lamp shop [F075]."
The second line is then the real quote (source: "we thought maybe this is not as hard as we expected!"), instead of an invented one next to a label with Danny Brown's name.

**4. B14.01: "The bans do work. They're a big reason Bob is stuck with second-hand bricks."**
Problem: causal claim stated as true with no fact id, and "do work" is too wide: the prototype exists in spite of the bans.
Evidence: SRC01, "Export restrictions have slowed China's progress toward semiconductor self-sufficiency for years, and constrained advanced chip production at Huawei, the two people and a third person said."
Proposed: "The bans do slow things down, Reuters's sources say. That's why Bob shops for second-hand bricks." Add a fact for the quote above.

**5. B12.03: "That day, ASML's shares fall about eight percent [F052]."**
Problem: "that day" has no antecedent. The July 2026 report is a full block earlier; B12.02 (multipatterning) comes in between.
Evidence: SRC13, "Its shares fell around 8% on Monday after The Information's report".
Proposed: "The day the news breaks about Bob's marker, ASML's shares fall about eight percent [F052]."

**6. B14.01: "But ASML's boss warns they also give China a reason to pay for its own machines [F092]."**
Problem: "they" means the bans in general, EUV included. Fouquet supports the EUV ban; he warns against going too far on older machines.
Evidence: SRC15, see F092 above; SRC26, "ASML supports export controls to protect the most advanced technology, such as EUV".
Proposed: "But ASML's boss warns: ban the old machines too, and China gets a reason to pay for its own [F092]."

## Minor

**7. B01.03: "It has thousands of engineers on the job [F019]."** Anonymous sources; the attribution is in the previous line only. Proposed: "China has money. It reportedly has thousands of engineers on the job [F019]."

**8. B03.01: CH09 "My sources were not called Bob either."** Invented words in the first person for what the viewer will take as the real Reuters reporter. Proposed: "According to Reuters, recruits got ID cards under false names [F014]. No word on whether any of them said Bob."

**9. B03.03: "people sleep at work, and don't go home until the weekend [F095]."** The source says "often sleep on-site and are barred from returning home during the work week". Proposed: "people often sleep at work, and aren't allowed home until the weekend [F095]."

**10. B07.02: "And how do you check something that smooth? With no tool on Earth. So for its newest, biggest mirrors, Zeiss had to invent the measuring machines too [F077]."** Tools existed for the earlier EUV mirrors; the new machines are for the High NA ones (SRC06). Proposed: "And how do you check something that smooth? Not with anything from a shop. For its newest, biggest mirrors, Zeiss had to build the measuring machines too [F077]."

**11. B09.02: "So the only company that makes the most advanced machine on Earth was one meeting away from not existing."** "Most advanced machine on Earth" has no source. Proposed: "So the only company that makes this machine was one meeting away from not existing."

**12. B09.04: "Never heard of you."** The gag suggests ASML was unknown in 1999. It was third in the world, with about 20 % of the market (F042). Proposed: "Third place, right?" / "Perfect."

**13. B10.01: "There was no machine to copy."** The American club that ASML joined built a test machine (SRC07: "EUV-LLC had successfully built a test EUV lithography tool"). Proposed: "There was no finished machine to copy."

**14. B11.02: "Even for the light-sensitive liquid you spread on the most advanced chips, China buys about ninety percent from Japan [F069]."** The source says "high-end photoresist", and is not about EUV chips. "Even for", just after "export bans", also suggests that this liquid is banned. Proposed: "And the light-sensitive liquid you spread on high-end chips? China buys about ninety percent of it from Japan [F069]."

**15. B11.03: "And the rest isn't written anywhere."** Too absolute: ASML has trade secrets on file and won an $845 million judgment over stolen ones (SRC01). Proposed: "And some of it isn't written anywhere."

**16. B14.01: "As I record this, the president hasn't said if he'll sign [F061]."** True on 24 December. It is settled by about 1 January, and the bill can become law without a signature. Proposed: keep it and re-check on the day of recording and of publication. Safe version: "At Christmas, the president still hadn't said if he'd sign [F061]."

**17. B13.02: "Canon dropped the pen, and picked up a rubber stamp."** Canon never had the fine pen, and it did not leave light-based machines (Bits&Chips: it kept i-line and 248 nm). Proposed: "Canon never got the fine pen. So it picked up a rubber stamp."

**18. B13.03, sign "10 to 15 years" [F054].** Next to "2028" and "2030" it reads as a date for a first chip. It is a gap behind ASML (SRC15: "trails the leading edge"). Proposed label: "10 to 15 years behind".

**19. B15.02: "2028, 2030, or 2040 [F012] [F054]?"** Same point: no source gives 2040 for a first chip. Proposed: "2028, 2030 [F012], or much later? One date, in the comments."

**20. B15.01: "So why can't China copy ASML?"** Only true today, and only for EUV; "not yet" is in S01 and S12 but missing from the conclusion. Proposed: "So why can't China copy ASML? Not yet, anyway. Because it's not a machine."

## Checked, no change needed

- B02.04: US pressure from 2018, Dutch restriction in 2019, "for a year": correct.
- B08.01: "projected an image" (1985) told as "printed an image": acceptable. Kinoshita's talk was in 1986 according to SRC21; the script gives no date for the talk.
- B09.03: Canon blocked, Nikon disputed: correct (SRC06 and SRC07 disagree, and the script says so).
- B10.02: Christmas Eve 2010 is the first light of a pre-production machine at a Samsung research site; the script says "one of the machines": correct.
- B12.01: "most of the chips around you never needed the fine pen": correct. Mainstream car and appliance chips use older processes.
- B13.04: claim, lack of public evidence and denial are all given: fair.
- No accusation against a named person. Keep Lin Nan (named by Reuters as a recruit) out of the images and the description, so that "Bob" is never linked to a real person.

## Blocks with no problem (30)

B01.01, B01.02, B02.01, B02.02, B02.03, B02.04, B03.02, B03.04, B04.01, B04.02, B04.03, B04.04, B05.03, B06.01, B06.02, B07.01, B07.03, B07.04, B08.01, B08.02, B09.01, B09.03, B10.02, B10.03, B10.04, B11.01, B12.01, B12.02, B13.01, B13.04

## Second pass (v3)

Date: 2026-12-24. Scope: only what changed between HEAD and the working copy (script v3, facts.json v6), plus order and dates in S05, S10, S12, S13, S14, S15.

**Open: 0 blocking, 0 major. 6 minor remain (optional wording).** All 6 major notes of the first pass are fixed.

- **F098 to F101: confirmed**, verbatim in SRC01, SRC21, SRC02 and SRC25. No claim is wider in a way that matters (that SMIC is China's largest chipmaker is not in the F101 quote, but is true). F092 and F093 are correctly narrowed.
- **Accepted, no longer open:** "Never heard of you." / "Perfect." (gag) and "2028, 2030, or 2040?" (a question to viewers, not a claim).
- **Order and dates:** S10 (2010, 2012, 2019, then the bill), S12, S13, S14 and S15 are correct. The alternative line of B13.03 without S14 is fine. S05 is correct apart from note 21.

**21. Minor, B05.02: "ASML bets on a better lamp, from a company called Cymer, in San Diego."** Coming after "years later, big customers stand up in public", it suggests that the bet on Cymer came after the attacks. SRC21 has the two working together from "the early 2000s".
Replace with: "By then, ASML has already bet on a better lamp, from a company called Cymer, in San Diego. The first tests looked promising [F099]."

**22. Minor, B07.04: "First, they take important documents [F080]." / "Then they take the people."** The order is new and has no source. SRC09 puts both together: the troops relocated the employees and "took the company's engineering blueprints with them". The truck that comes back can stay as a visual gag.
Replace with: "They take important documents [F080]." / "And they take the people. Dozens of key employees, moved west [F080]."

**23. Minor, B03.03: "Huawei, the phone giant, helps run the whole effort, Reuters reports [F019]. On some of its chip teams, people often sleep at work"** Reuters says that the project "is run by the Chinese government" and that Huawei "plays a key role coordinating"; the second sentence has no attribution of its own, about a named company.
Replace with: "Huawei, the phone giant, helps coordinate the effort, Reuters reports [F019]. On some of its chip teams, people reportedly often sleep at work, and aren't allowed home until the weekend [F095]."

**24. Minor, B12.02: "So with the marker, you can do it."** This now contradicts B02.02 ("The best chips from Nvidia and Apple can't be made without it"). The marker reaches about 7 nm; SRC15: at 5 nm "production without EUV becomes extremely difficult".
Replace with: "So with the marker, you can get surprisingly far. With the fine pen, you can do it all day long, at a price that makes sense."

**25. Minor, B14.01: "At Christmas, the president still hadn't said if he'd sign [F061]."** Confirmed only up to 24 December. No new wording; re-check on 25 December, and again on recording and publication day (deadline 1 January).

**26. Minor, facts.json only, F032:** B06.02 and B15.01 say that only one company makes these mirrors; the F032 quote only says "sole supplier". Add the Fortune quote "currently the only company capable of mass-producing the mirrors used in ASML's lithography machines". The script lines do not change.
