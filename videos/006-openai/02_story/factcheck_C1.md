# 006-openai · Independent fact-check C1 (2026-12-23)

Checked: `script.md` v1 (all spoken lines and on-screen labels), `facts.json` v4, the source copies, and web searches where a claim was likely to be disputed. Verdict: **0 blocking, 7 major, 12 minor**. Notes marked "new fact" need an entry in `facts.json` before the wording is used.

## New facts

- **F064 · confirmed.** Recalculated: 45e9 / 365 / 24 = $5.14 million an hour; / 3,600 = $1,427 a second. Input: SRC16, "OpenAI expects to burn $45bn in cash this year".
- **F065 · confirmed, verbatim.** SRC06, by Sarah Friar, 18 Jan 2026: "Compute is the scarcest resource in AI."
- **F066 · confirmed (arithmetic), one caveat.** SRC15: revenue 13.07, cost of revenue 7.5, R&D 19.18, sales and marketing 5.73, administration 1.57 → 0.57 / 1.47 / 0.56, total 2.60. Caveat: "cost of revenue" is an accounting line; whether it holds the cost of serving free users is not stated (note 12).
- **F067 · confirmed.** SRC02: "Any excess returns go to OpenAI Nonprofit."
- **F068 · confirmed, quote too short.** The stored quote only proves control of the non-profit. The next sentence of SRC10 proves the claim: "The non-profit owns and controls a for-profit company itself controlling a capped-profit company, OpenAI Global, LLC". SRC11 agrees: "a non-profit company whose board oversees a commercial subsidiary".
- **F069 · confirmed, with a date detail.** SRC10: "appointed Murati as interim CEO, and appointed former Twitch CEO Emmett Shear as CEO on November 19". Murati was appointed on Friday 17 ("immediately appointed", same source), not over the weekend (note 11).
- **F070 · confirmed as OpenAI's own account.** SRC03: "Early 2017: Our research progress led us to realize we would need billions of dollars for the compute to build AGI". The `wording` constraint is not respected in the script (note 8).
- **F071 · confirmed.** SRC08: "All equity holders in OpenAI Group now own the same type of traditional stock that participates proportionally". The end of the cap is an inference from this, but a sound one; SRC09 describes the plan to "remove its profit cap".
- **F072 · confirmed.** SRC24: "Between March 2000 and October 2002, the Nasdaq lost nearly 80% of its value".
- **F073 · confirmed as OpenAI's statement (not used in the script).** SRC16: "in Q3, our annualised revenue run rate grew more than 70 per cent, and our enterprise run rate doubled".
- **F074 · confirmed in the source, not corroborated.** SRC17: "Forecasts also put the company's cash burn in the upcoming year at $60 billion." Fortune does not say whose forecasts; two web searches found no second source. Keep it attributed to Fortune (note 17).
- **F060, extended quote · confirmed, verbatim.** SRC24: "Are we in a phase where investors as a whole are overexcited about AI? My opinion is yes. Is AI the most important thing to happen in a very long time? My opinion is also yes". SRC24 is CNBC relaying The Verge; the Verge original was not found, secondary reports agree.

## Major

**1. B03.02, lines "I would unequivocally have initial control…" and "Translation: mine."**
- Problem: the quote is cut in the middle of a sentence, and the part removed softens it. The joke then says the opposite of the missing half. Quote about a living person, in litigation with the publisher of the email.
- Evidence: SRC03, email of 13 Sep 2017: "I would unequivocally have initial control of the company, **but this will change quickly**." He goes on to describe a 12 to 16-person board where he would have "a 25% influence". (OpenAI's founders answered that they feared he would keep control; that is their side.)
- Severity: major.
- Proposed: `"I would unequivocally have initial control of the company, but this will change quickly [F005]."` / `Translation: mine. For now.` Extend the F005 quote.

**2. B08.01, line "Nine customers finish, say thank you, and walk out. Lovely people. Zero dollars."**
- Problem: false in December 2026. Free users do not pay, but they see ads, which bring in money.
- Evidence: SRC06: "a free ad- and commerce-supported tier"; SRC17: "OpenAI is seeking to monetize those users with advertising"; OpenAI, 31 Aug 2026 (openai.com/index/expanding-access-to-ai-with-chatgpt-ads, via search): ads at a $1 billion annualised run rate.
- Severity: major.
- Proposed: `Nine customers finish, say thank you, and walk out. Lovely people. At best, they look at an ad.` (new fact for the ads). The next line stays.

**3. B10.03, the lemonade stand and the definition of a bubble**
- Problem: the example does not show a bubble. A stand that earns $10 a day earns $3,650 a year: bought at $1,000 it pays for itself in 100 days, at $5,000 in 500 days. Both are bargains. Also, "the price grows faster than what the thing earns" is given as the definition, but price rising faster than earnings also describes any growing company.
- Evidence: arithmetic; SRC28: "There is no universally agreed-upon definition of a stock market bubble"; bubble fears are about valuations "driven by hype or unjustified expectations, rather than fundamentals such as cash flow and profits".
- Severity: major (it is the teaching scene of the video).
- Proposed: `Picture a lemonade stand. It earns a hundred dollars a year. Somebody buys it for a thousand.` / next line unchanged / `That's a bubble: the price floats away from what the thing can earn. The lemonade's real. The rest is air.` (10 years of earnings, then 50.)

**4. B12.02, shirt button; and the cash that is never mentioned (also B14.02 "OpenAI isn't broke")**
- Problem: the Investor "searches his pockets and gives him a shirt button", which shows a hat that is nearly empty. More than half of the round was already in. The script also hides that OpenAI reportedly holds more than two years of burn in cash, which is the direct answer to "what happens when they stop?".
- Evidence: SRC17: "closed $11 billion of that round in early November"; SRC30: CNBC reported "that the total had reached $15 billion"; "The sticking point is price, not cash: OpenAI reportedly ended the third quarter with more than $100 billion on hand". Search of 2026-12-23: the figure is repeated by other outlets citing The Information.
- Severity: major.
- Proposed, B12.02 visual: the hat is more than half full; the last investor looks at the price tag and keeps his wallet shut. Line: `So Altman passes the hat round. He wants up to twenty billion [F038]. In mid-December, the hat's filling, but it still isn't full [F038].`
- Proposed, B14.02: `And what happens when they stop? OpenAI isn't broke: it reportedly had over a hundred billion in cash this autumn. But it's living on other people's breath.` (new fact, SRC30.)

**5. B14.02, line "So who's paying? One customer in ten. Microsoft. And investors who believe in tomorrow."**
- Problem: this answers the question of the video, and it is wrong by omission. Business customers are missing. Microsoft is singled out although it was not among the lead investors of the 2026 round, while Amazon, Nvidia and SoftBank anchored it. The label "one customer in ten, Microsoft, the investors" has the same flaw.
- Evidence: SRC05: enterprise "now makes up more than 40% of our revenue" [F032]; "The round was anchored by our strategic partners Amazon, NVIDIA, and SoftBank, with continued participation from our long-term partner, Microsoft"; SRC09: Amazon $50 billion, SoftBank $30 billion, Nvidia $30 billion.
- Severity: major.
- Proposed: `So who's paying? One user in ten [F037]. A lot of companies [F032]. And investors who believe in tomorrow: Microsoft, Nvidia, Amazon, SoftBank.` (new fact for the investors.) Add these figures around the bubble.

**6. B13.01, line "OpenAI expects its revenue to triple next year, to a hundred and five billion dollars."**
- Problem: a leaked forecast stated as the company's public word. The same report says it still expects to burn $40 billion that year, which the "honest case" leaves out. "Triple next year" is right (35 → 105, 2026 → 2027).
- Evidence: SRC16: "The Information reported…", "TNW has not independently verified the figures", "OpenAI expects to burn another $40bn in 2027"; SRC30: "the company has not confirmed either report".
- Severity: major (forecast rule).
- Proposed: `OpenAI reportedly expects its revenue to triple next year, to a hundred and five billion dollars, and to burn another forty [F035].`

**7. B11.02, "a little man with a whistle… The non-profit."**
- Problem: the image shows an independent referee who can stop Altman. The legal right is correct, but the referee and the players are nearly the same people, and Altman sits on the board of the foundation.
- Evidence: SRC08: the Foundation board includes "CEO Sam Altman"; "all current OpenAI Foundation directors will also serve on OpenAI Group's board, other than Dr. Kolter".
- Severity: major.
- Proposed: `It still appoints the whole board, and can replace anyone on it at any time [F029]. Though it's mostly the same people. Altman included.` (new fact, SRC08.)

## Minor

**8. B03.01, "by 2017, OpenAI has done the maths on the groceries."** F070 must be given as OpenAI's account (it is a party to the lawsuit). Evidence: SRC03 is OpenAI's 2024 post. Proposed: `And by 2017, OpenAI says, it's done the maths on the groceries [F070].`

**9. B04.01, "Put in ten dollars, and you can take out a thousand."** The 100x cap was only for the first round. The next scene ("Microsoft likes the sound of that") suggests that it also applied to Microsoft. Evidence: SRC02: "Returns for our first round of investors are capped at 100x… we expect this multiple to be lower for future rounds". Proposed: `For the first investors, ten dollars in can mean a thousand out.` Label: "MAX 100x (first round)".

**10. B07.03, Sutskever's quote.** He mimes the words while signing the letter, so viewers will think that they come from the letter. They come from his own post. Evidence: SRC12: "Sutskever wrote on Monday, breaking his silence"; the letter is "a separate letter". The words are verbatim. Proposed: small label "Ilya Sutskever, post of 20 November 2023".

**11. B07.02, "So, over the weekend, somebody has to wear the cap. First, the technology chief."** Murati was appointed on Friday, at once. Evidence: SRC10, "immediately appointed". Proposed: `So somebody has to wear the cap. On Friday, the technology chief [F069]. By Sunday, the former boss of a video-streaming site [F069].`

**12. B09.01, "Fifty-seven cents went on serving the meals: running the machines that answer you."** The accounts only say "cost of revenue". Epoch AI (footnote 13 of "Can AI companies become profitable?") thinks that the cost of serving free users sat in the sales and marketing line in the first half of 2025; no source settles it. "About the same again" is fair for the amount (56 cents). Proposed: `Fifty-seven cents went on the direct cost of the meals: mostly, the machines that answer you [F066].` Keep "leaked accounts" on screen.

**13. B10.02, "And what does OpenAI run on? Nvidia chips."** Not only. Evidence: SRC05: "the majority of our inference stack continue to run on Nvidia GPUs", plus AMD, AWS Trainium, Cerebras. Proposed: `And what does OpenAI mostly run on? Nvidia chips.`

**14. B10.02, "The plan was later scaled back."** True but vague: Nvidia did put in money. Evidence: SRC09: Nvidia $30 billion in the February 2026 round; "first scaled back, and in August 2026 amended", with a $105 billion financial backstop. Huang said in March 2026 that $100 billion was "probably not in the cards" (Yahoo Finance, via search). Proposed: `The plan was later cut back, and Nvidia put in thirty billion instead.` (new fact; read the August 2026 change first.)

**15. B11.01, "For a company that loses money on lunch [F030]."** Contradicts B09.01: 57 cents of direct cost for each dollar is not a loss on lunch; the loss comes from the kitchen. F030 does not support it either; only the $200 plan, in January 2025, is documented as losing money (F058). Proposed: `For a company that spends more than it earns [F027].`

**16. B11.02, "It just can't pay the bill."** The foundation is not poor: it held 26%, "worth approximately $130B" at the October 2025 closing (SRC08). It is shares, not cash. The empty box of B14.02 has the same nuance. Proposed: `The box can still blow the whistle. But it holds shares, not cash.`

**17. B12.02, Anthropic.** 1.6 times and $60 billion are both from Fortune, unnamed on screen or in the voice, and F074 asks for attribution. The two companies do not count revenue the same way. Evidence: SRC30: "OpenAI records cloud-partner sales net while Anthropic books them gross". Proposed: `At the end of October, Fortune says, Anthropic was selling at about one point six times OpenAI's pace [F052].` Small label: "Fortune, 16 Dec 2026 · revenue counted differently".

**18. B12.01, the ten-thousand-dollar sentence.** Twenty words from "And" to "dollars" = 7.5 s at 160 words a minute = $10,700, so "about ten thousand" is fair. It only holds if the recorded line lasts 6.6 to 7.7 s ($9,400 to $11,000), and the script asks for a slow delivery. Proposed: no change to the words; measure the take in block D, and above 7.7 s say "over eleven thousand".

**19. B13.01, the railway.** "Then the trains fill up" is told as what happens. It did not for many railways: the 1840s railway mania is a classic bubble. And rails last for decades, while B09.02 says that the kitchen is rebuilt all the time. General knowledge, no source in the file. Proposed: `Think of a railway. Laying the track is ruinous. But if the trains fill up, every ticket helps pay for the rails.`

## Specific checks, no change needed

- **Nvidia (B12.03):** three causes named, no private life, the recovery is said. $239.24 → $119.22 = −50.2%; $140.81 on 23 December (SRC25, SRC29). Fair.
- **No crash prediction:** B12.03 ends on a question and B13.01 answers "Not so fast". Fair.
- **"One customer in ten":** 90% do not pay (SRC17); "nearly 100mn paying users" out of 1.2 billion (SRC16) is about 8%. Fair.
- **"Almost the whole company":** 745 of 770 = 97% (SRC10). Fair.
- **"Six months later":** October 2024 → 31 March / April 2025. Fair.
- **"Almost a fifth behind OpenAI's own forecasts":** SRC17, "close to a fifth short of its earlier forecasts". Fair.
- **"The bubble doubles" (B06.02):** SRC09, $29 billion valuation, "double OpenAI's 2021 valuation". Fair.
- **Musk's appeal (B03.03):** announced (SRC14); the search did not confirm a filed notice. "Says it will appeal" stays the safe wording.
- **The bubble and the internet (B14.01), the price of a pizza (B11.01), the cost of an extra user (B08.02), how AI learns (B03.01):** fair simplifications.

## Blocks with no problem

B01.01, B01.02, B01.03, B01.04, B02.01, B02.02, B02.03, B03.03, B04.02, B04.03, B05.01, B06.01, B06.02, B07.01, B07.04, B08.02, B08.03, B09.02, B09.03, B09.04, B10.01, B10.04, B12.03, B13.02, B14.01, B14.03.

## Second pass (v3)

Checked: F075 to F079 and the changed lines and labels of the 19 blocks listed by the coordinator (`script.md` v3, `facts.json` v6). Verdict: **0 blocking, 1 major, 2 minor**. All 7 major notes of the first pass are resolved.

**Facts**
- **F075 · confirmed.** SRC17, verbatim; the same article calls advertising "a newer line" of revenue.
- **F076 · confirmed as reported.** SRC30, verbatim. The figure comes from The Information, relayed by Investing.com, then TechTimes: keep "reportedly".
- **F077 · confirmed.** SRC05, verbatim.
- **F078 · corrected (claim, not quote).** The quote is verbatim, but "except one" may be out of date: see note 21.
- **F079 · confirmed.** Recalculated: 100 / 45 = 2.2. It holds only if the burn stays at 45, so only if customers keep paying: see note 20.

**20. B14.02, line "And when they stop? At first, nothing."**
- Problem: "they" refers to everybody just listed: users, companies and investors. The two years are only true if the investors stop and the customers go on paying. If the customers stop too, the revenue goes and the cash runs out much sooner. "At first, nothing" is also a flat prediction.
- Evidence: the $45 billion burn (F034) is what is left after revenue of about $35 billion for 2026 (F035, SRC16).
- Severity: major (it is the answer to the hook).
- Proposed: `And when the investors stop? At first, maybe nothing. In autumn 2026, OpenAI reportedly had over a hundred billion in cash [F076].` The next two sentences stay.

**21. F078, claim "except one who is a non-voting observer"**
- Problem: true at the closing of October 2025, not certain in December 2026.
- Evidence: SRC08: "Within one year of the recapitalization, a second Foundation director will also transition to serving exclusively on the Foundation Board and as a non-voting observer to the Group board."
- Severity: minor. The spoken line of B11.02 ("mostly the same people") is right as it is.
- Proposed claim: `…also sit on the company board, except one non-voting observer (a second was due to follow by October 2026)`.

**22. B11.01, "For a company that loses money on lunch [F027]." (note 15, still open)**
- Problem: only the fact id changed. F027 shows a loss overall, not on the meals; B09.01 gives 57 cents of meals for each dollar earned.
- Severity: minor.
- Proposed: `For a company that spends more than it earns [F027].`

Checked, no problem: B03.02, B04.01, B04.03, B07.01, B07.02, B07.04, B08.01, B08.02, B09.01, B09.03, B10.01, B10.02, B10.03, B11.02, B12.01, B12.02, B12.03 (6 October to 15 December is exactly ten weeks), B13.01.
