# Fact-check C1 · 004-buffett · script v4 (script.json) · facts v3
> checker: subagent · date: 2026-12-20

Scope: every NARRATOR / CH07 line and every `> show:` text of `02_story/script.md` (header still reads "Script v1"; its 101 spoken lines were matched one by one against `script.json` version 4 and are identical). Sources read as local text copies (pdftotext / HTML stripped).

## New facts

### F029 · confirmed
- reread: SRC13 (Novel Investor transcript), Goodman's narrator intro, para 2: "recently he got a lot of it when he emerged as the key figure in the takeover of ABC by Capital Cities. Warren will be the largest shareholder of the new company". The quote in facts.json is verbatim (cut at "…of the new company" before "and his own net worth…"). Context to keep in mind: the same intro says "when I spoke with him last fall in his office in Omaha", so the interview was recorded in autumn 1984. The ABC sentence is the host's 1985 broadcast narration. It is not the reason the interview took place (see note 2).
- search: "Capital Cities ABC acquisition announced March 1985 Buffett largest shareholder" → deal announced 19 March 1985 (Harvard Crimson 1985-03-19, CS Monitor 1985-03-20). Berkshire financed about $500 M for about 18 % of Capital Cities/ABC. Time (1995) calls Berkshire the largest stockholder. This is consistent with the host's line.

### F030 · confirmed
- reread: SRC13, Goodman's intro, para 1: "He learned his trade with Ben Graham the original dean of security analysis at Columbia University." The facts.json quote is verbatim. The script paraphrases it without quote marks and drops "at Columbia University", which is acceptable.
- search: not needed (verbatim primary transcript). The Graham/Columbia link is common knowledge and matches.

### F031 · confirmed
- reread: SRC11 (1989 letter), "Mistakes of the First Twenty-five Years", first bullet: "My first mistake, of course, was in buying control of Berkshire. Though I knew its business - textile manufacturing - to be unpromising, I was enticed to buy because the price looked cheap." The wording is verbatim. The only difference is typography: the source uses " - " where facts.json has "—". Note that the sentence refers to buying control (1965). B04.01 uses it for the share buying of the early 1960s, and that is still fair.
- search: not needed (primary letter). SRC04 (2014 letter) independently confirms that the first BPL purchase was in December 1962, "like picking up a discarded cigar butt".

### F032 · confirmed
- reread: SRC11, same section, para 2: "I call this the "cigar butt" approach to investing. A cigar butt found on the street that has only one puff left in it may not offer much of a smoke, but the "bargain purchase" will make that puff all profit." The facts.json quote is verbatim. The script's "one last free puff" also matches SRC04 ("the puff would be free").
- search: not needed (primary letter).

## Notes

1. **B08.02, line "On September 5th, he testifies before Congress [F028]"**: the day is contested. F028 rests on an AP photo caption in SRC16 (Fortune 1997) dated "Sept. 5, 1991". The hearing record of the House Energy and Commerce Subcommittee on Telecommunications and Finance (Villanova law library record, Treasury/Fed statements of the same day) and most accounts give **4 September 1991**. Severity: **major** (unsupported/likely wrong date stated as true). Fix: drop the day: "That September, he testifies before Congress [F028]." The card "Washington · September 1991" can stay. Also mark F028's day as contested in facts.json (or change it to 4 September and cite the hearing record).

2. **B02.01, line "Why now? Because that year, this quiet man from Omaha is the key figure in the takeover of ABC by Capital Cities…" [F029]**: the line states a causal link that the source contradicts. SRC13 says the interview was recorded "last fall" (autumn 1984). The Capital Cities/ABC deal was announced on 19 March 1985, so the interview was not made because of ABC. The host only mentions ABC in his 1985 introduction as recent publicity. Severity: **major** (misleading). Fix: "That year, this quiet man from Omaha had just become the key figure in the takeover of ABC by Capital Cities. He'll be the largest shareholder of the new company [F029]." Remove "Why now? Because".

3. **B05.03, line "By his own estimate, … the company would be worth about two hundred billion dollars more [F010]" and show `"≈ $200 billion" "his own estimate"`**: in SRC15, Buffett's own estimate is that the company would be worth "twice" its market value. The "$200 billion" figure is the press's arithmetic (twice $205.6 bn, so about $200 bn more), which CNBC's headline also used. This is close, but the number is not literally his. Severity: **minor**. Fix (narration): "By his own estimate, … the company would be worth about twice as much: some two hundred billion dollars more [F010]." Fix (label): "his estimate: twice the value".

4. **B08.03 / B08.04, "He repeated that memo to his managers for more than 25 years [F019]" + "It's the 1985 rule, with a new line written underneath"**: the block's staging (Buffett writes the note right after Salomon 1991) suggests the line was born from Salomon. SRC07 (memo dated 26 July 2010) says "As I've said in these memos for more than 25 years", so the line dates from about 1985 or earlier, before Salomon. Also, the memo is biennial and it is the line that is repeated. Severity: **minor**. Fix: "By 2010, he had been repeating that line in his memos to managers for more than 25 years [F019]." Optionally stage the note as an old memo he re-sends rather than one he writes in 1991.

5. **B12.02, line "No excuse, no long speech. Four words."**: SRC19 shows that he explained at some length at the meeting ("The world changed for airlines…", "I think it's changed in a very major way… The future is much less clear to me"). "No long speech" is therefore not supported. "No excuse" is supported (he declined to blame the CEOs). Severity: **minor**. Fix: "No excuse. He didn't blame anyone else. Four words."

6. **B01.03 / B14.04, "A textile mill… lost money" with show tag "Berkshire mill" [F011]**: F011 only covers losses from *before* Buffett (the $10 M over the nine years before 1965) and the July 1985 closure. The mill's losses under him are in SRC10 ("the business thereafter consumed major amounts of cash… avoided significant future losses"), but no fact carries them. The $200 bn figure (F010) is an opportunity cost, not money lost. Severity: **minor**. Fix: add a fact from SRC10 ("Though 1979 was moderately profitable, the business thereafter consumed major amounts of cash", 1985 letter, "Shutdown of Textile Business") and cite it in B01.03 and B14.04. Wording can stay.

7. **B01.04, line "And he still became the greatest investor of his time [F023]"**: this is opinion. F023 supports an extraordinary record but not "greatest". The only source using the word is Greg Abel's tribute (SRC01: "History will record Warren as the greatest investor of all time"), which is not in facts.json. As a common judgement it is fair, but it is stated as fact. Severity: **minor**. Fix: either add an SRC01 fact for Abel's line and keep the sentence, or soften it to "And he still became, for many, the greatest investor of his time [F023]."

8. **B04.01, line "Twenty years later, Buffett is a young investor buying shares of an old textile company"**: the date is not in facts. Cities Service (the boy's purchase) has no year in F003, and the first Berkshire purchase (December 1962, SRC04 "In the Beginning") is not a fact. The arithmetic does work (Cities Service around 1942 → 1962). Severity: **minor**. Fix: add a fact "BPL first bought Berkshire shares in December 1962 at $7.50" (SRC04, 2014 letter, "In the Beginning") and write "Twenty years later, in 1962, Buffett…" citing it. Or write "Two decades later" and cite the new fact.

9. **B02.02, line "Then he says Buffett makes investing "seem so perfectly simple"."**: this is a real quote fragment with no fact id. It is verbatim in SRC13 ("he very characteristically made his investment style seem so perfectly simple"), but it is not in facts.json. Severity: **minor**. Fix: add the fragment to F007's or F029's quote field (same intro) and tag the line [F007].

10. **B14.04, CH07 "The first rule of an investment is: Don't lose… if you buy things for far below…" [F005][F006]**: the cut is marked, but joining the two sentences into one reads as "Don't lose if you buy…", a conditional he did not say. Severity: **minor**. Fix: "The first rule of an investment is: Don't lose. … If you buy things for far below what they're worth, and you buy a group of them, you basically don't lose money." (full stop and capital "If").

11. **B01.04, line "It's the other half of the sentence. The half nobody kept."**: the explanation is a separate sentence in the same answer ("I mean, if you buy things…"), not the second half of the rule sentence. Severity: **minor** (wording). Fix: "It's the other half of his answer. The half nobody kept."

12. **B09.03, line "Because the price he paid kept rising long after the shoes stopped selling [F015]" (and "the one thing he knew would keep growing")**: SRC05 says the competitive advantage "vanished within a few years" and calls it "a worthless business". It does not say the shoes stopped selling or that he knew at the time that the stock would grow. Severity: **minor**. Fix: "…long after the shoe business had lost its edge [F015]." For the other line: "He paid with the one thing that would keep growing: his own stock."

## Checked OK
- **Hook S01 (B01.01–B01.04):** nothing false. The short form "Rule No. 1: Never lose money" is presented as the popular line on mugs, attributed to Buffett as "his rule" (fair: SRC13 "The first rule of an investment is: Don't lose"), and the hook itself announces that the mug version is incomplete. "Billions, by his own count" is supported by F015 ($3.5 bn, SRC05) and F020 ("several billion dollars", SRC06). The airlines loss is in F022 ("he lost money"). Counter +5,502,284 % with label 1964–2024 matches the SRC03 table ("Overall Gain – 1964-2024"). Only the opinion and mill points remain (notes 6, 7, 11).
- **F005 handling:** fair. B06.04 calls the short form "the popular short version" and says its origin is unclear, in line with F005 "contested". B02.03 and B06.02 quote the real words verbatim from SRC13.
- **B02.01:** 1985, Adam Smith's Money World, "It's thought to be Buffett's first national TV interview" (SRC13 "I don't think Warren has ever been on television until this interview"; SRC14 "thought to be Buffett's first-ever national TV interview"). Largest shareholder of the new company (F029).
- **B02.02:** host has known him a long time (SRC13); Graham (F030); $10,000 in 1965 → $1,000,000; "far in excess of five hundred million dollars" verbatim; show "$10,000 → $1,000,000", "> $500 million" (F007).
- **B02.03, B06.02:** CH07 quotes verbatim (SRC13), including "I mean, if you buy things for far below what they're worth, and you buy a group of them, you basically don't lose money."
- **B03.01–B03.02:** born Omaha 1930; three shares of Cities Service, sold too soon (SRC01, Abel tribute). "Lesson" framing is consistent with "a lesson in patience he never forgot".
- **B04.01:** textiles unpromising, bought because cheap (F031). Name Berkshire Hathaway (F008).
- **B04.02–B04.03:** Stanton asked his selling price; $11.50; "Fine, we have a deal." verbatim; letter offering $11.375 = "an eighth of a point less" (SRC04). Arithmetic: 11.50 − 11.375 = 0.125 = an eighth of a dollar = 12.5 cents. Correct.
- **B04.04–B04.05:** irritated, bought more, control at the early-May 1965 board meeting; "I became the dog who caught the car." verbatim; more than 25 % of BPL's capital; "a terrible business about which I knew very little" verbatim (SRC04). "The bill takes twenty years": 1965 → 1985 closure = 20 years. Correct.
- **B05.01:** nine years before 1965, $530 M sales, $10 M aggregate loss (SRC10). Card is correct.
- **B05.02:** July 1985 closure (SRC10). "The same year he told America" refers to the 1985 broadcast (F004). The words themselves were recorded in autumn 1984, which is acceptable since the line refers to the broadcast.
- **B05.03:** 2010 CNBC; "the dumbest stock" is a verbatim Buffett phrase per SRC15. 1985 + 25 = 2010, correct. CH07 "Berkshire Hathaway." matches the source (it was Berkshire). "Over an eighth of a dollar" matches SRC15 ("A $200 billion blunder for want of an eighth of a dollar").
- **B05.04:** cigar butts (F032, SRC04 "free puff"); "It's far better to buy a wonderful company at a fair price than a fair company at a wonderful price." verbatim; "I was a slow learner." verbatim fragment, same letter (SRC11).
- **B07.01–B07.02:** 1967, National Indemnity with sister company, $8.6 M (show $8,600,000); "the engine that has propelled our expansion" verbatim, cut before "since 1967" (SRC04).
- **B07.03–B07.04:** float mechanism "money-up-front, loss-payments-later" (SRC03); $46 bn → $171 bn "over the past two decades" (SRC03, 2024 letter).
- **B08.01:** Salomon scandal; interim chairman (SRC16).
- **B08.02:** "almost caused the demise of a firm with 8,000 employees" verbatim, after "a reluctance to face up immediately to bad news" (SRC07). Label "8,000 employees" is correct.
- **B08.03:** memo quote verbatim with dashes (SRC07).
- **B09.01–B09.03:** 1993 Dexter, $433 M in Berkshire stock, advantage vanished within a few years, cost to shareholders $3.5 bn (2007 letter); "To date, Dexter is the worst deal that I've made." verbatim (SRC05).
- **B10.01–B10.02:** 1999 book value per share +0.5 %; "the worst absolute performance of my tenure" verbatim; capital allocation grade "a D" (SRC12).
- **B10.03:** Barron's "What's Wrong, Warren?", December 1999, aged 69, internet economy (SRC17).
- **B10.04:** +36 % vs −37 % in the three years after (SRC17, Maggiulli). "Well over 99 %" of net worth in Berkshire; he and his wife never sold a share (SRC12).
- **B11.01–B11.02:** 2008 ConocoPhillips near the peak; CH07 quote verbatim fragment; $244 M in two Irish banks, "89% loss" (written down to market at year-end; SRC06).
- **B11.03:** $14.5 bn of fixed-income securities issued by Wrigley, Goldman Sachs, GE with high current yields (SRC06).
- **B12.01–B12.02:** 2 May 2020 annual meeting; all stakes in American, Delta, Southwest, United sold; business changed; he lost money; "That was my mistake." verbatim, which is four words (SRC19). 2024 letter section title "Mistakes – Yes, We Make Them at Berkshire" verbatim (SRC03).
- **B13.01:** S&P 500 with dividends +39,054 %; Berkshire market value per share +5,502,284 % (1964–2024); 19.9 % vs 10.4 % compounded annual (1965–2024) (SRC03 table).
- **B13.02:** 2024, four payments to the IRS totalling $26.8 bn, more than the U.S. government had ever received from any company (SRC03).
- **B14.01–B14.03:** modest Omaha house bought as a young man, never left; 90 in 2020, Cherry Cokes and Dairy Queen treats (SRC01; it was celebrated in the Omaha office). Died 1 December 2026 aged 96; card 1930–2026 (SRC01).
- **B14.04 closing lines:** framing consistent with F006 and F023.
- **No "sixty years" claim** in the script (that figure appears only in the facts.json central_question answer).

## Files read
- /home/user/Content_prod/videos/004-buffett/02_story/script.md
- /home/user/Content_prod/videos/004-buffett/02_story/script.json (version field and spoken lines, compared to script.md)
- /home/user/Content_prod/videos/004-buffett/01_research/facts.json
- /home/user/Content_prod/videos/004-buffett/03_cast/cast.json (character ids)
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC01_berkshire_hathaway_announces_the_passing.pdf
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC03_berkshire_hathaway_shareholder_letter_20.pdf (2024)
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC04_berkshire_hathaway_shareholder_letter_20.pdf (2014)
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC05_berkshire_hathaway_shareholder_letter_20.pdf (2007)
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC06_berkshire_hathaway_shareholder_letter_20.pdf (2008)
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC07_berkshire_hathaway_shareholder_letter_20.pdf (2010)
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC10_berkshire_hathaway_shareholder_letter_19.html (1985)
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC11_berkshire_hathaway_shareholder_letter_19.html (1989)
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC12_berkshire_hathaway_shareholder_letter_19.html (1999)
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC13_warren_buffett_on_adam_smith_s_money_wor.html
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC14_warren_buffett_shared_timeless_investmen.html
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC15_buffett_s_biggest_investment_mistake_cnb.html
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC16_the_wall_street_journal_style_account_bu.html
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC17_has_warren_buffett_lost_his_touch.html
- /tmp/claude-0/s/419435748776/scratchpad/src/SRC19_warren_buffett_berkshire_sold_its_entire.html
- (all converted to text in /tmp/claude-0/s/419435748776/scratchpad/txt/; SRC02, SRC08, SRC09, SRC18 converted but not cited by the script lines checked)
- Web searches: "Buffett CNBC 2010 dumbest stock $200 billion" (cnbc.com 2010-10-18, fool.com, bloomberg.com); "Buffett testimony House subcommittee Salomon September 4 1991" (Villanova law library hearing record, fraser.stlouisfed.org, Yahoo/Fortune); "Capital Cities ABC acquisition announced March 1985" (thecrimson.com 1985-03-19, csmonitor.com 1985-03-20, time.com).
