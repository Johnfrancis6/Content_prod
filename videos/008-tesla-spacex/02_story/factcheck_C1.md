# 008 fact-check C1 (independent, 2026-12-25)

**Verdict: PASS AFTER FIXES. 0 blocking, 5 major, 9 minor.** Fix majors before recording. All stored fact quotes were found word for word in the source copies (F063 is a calculation). No forbidden claim is stated. SEC filings were read through Global Signal, not sec.gov.

## Major

1. **B03.01, who paid.** "The other directors paid $60 million to settle" is wrong. F046 says they *agreed to* a settlement; `tc_solar2021.html` says it was "paid for by insurance".
   → "The other directors settled for $60 million, covered by insurance. Musk went to trial."
2. **B14.02, quote out of context.** The Financial Times quote is verbatim, but in `yahoo_five.html` the source is talking about who would settle leadership posts *after* a price was agreed ("Musk would make those decisions swiftly, adding that…"). It is not about the committees.
   → "And how independent is that door? Talking about who would pick the bosses after a merger, one anonymous source told the Financial Times: 'No one is under any illusions: this is his company.'"
   Replace "Maybe. But look at the result." with "But look at the result."
3. **B09.01, press claim stated as fact.** F037 is an allegation (Quartz, citing Bloomberg).
   → "Outside, Bloomberg reports, investors bet on the deal. So they buy Tesla." And: "The more people believe in the deal, the more Tesla costs. And that, according to the report, complicated the talks."
4. **B09.01, half the cause missing.** The ratio went from 2.53 to 3.11 because Tesla rose 9.9% *and* SpaceX fell 10.7% (F036). The script credits only Tesla buyers.
   → "By early December, it's worth more than three. Tesla went up, and SpaceX went down."
5. **B11.01, stronger than source.** William Blair wrote "it is **possible** that" a combination of factors, China among them, played a central role (F066). "Some analysts think so" drops both points.
   → "Did it matter? Analysts at one bank think it's possible, as one factor among several. Nobody has proved it."

## Minor

6. **B10.02, wrong referent.** "Even Musk called that vote a high hurdle" points to the 2025 vote. He meant the merger vote (F023).
   → "Even Musk called the merger vote a high hurdle."
7. **B03.01, date.** The trial opened in July 2021; April 2022 is the ruling.
   → "It's 2022, and a judge is ruling on that handshake."
8. **B08.02, attribution.** F034: unnamed sources, "the potential for a premium".
   → "CNBC, citing unnamed sources, reports the talks included a possible premium for Tesla holders: ten to thirty percent above the market price. It's the little extra that gets people to say yes."
9. **B08.02, premium logic.** $327 billion is the headline premium (F064), not the amount transferred: Tesla holders would also own part of the combined company. On F063's model, about $155 billion shifts.
   → "In a deal paid in shares, a bigger slice for Tesla means a smaller slice for the other side."
10. **B05.01, attribution.** The $250 billion comes from "a person familiar with the matter" (F050).
    → "The price, a source tells Reuters: $250 billion. Reuters calls it the biggest takeover ever."
11. **B14.01, cause too narrow.** Filings say "including among other things… valuation" and "price and other terms".
    → "And behind that door, nobody agreed on the terms. Starting with the price."
12. **B14.03, timing.** The 14 hours is Musk's reply, not the user's post (F058).
    → "Somebody on X has an idea. Put the CEOs of both companies in the same room to hash this out. More than fourteen hours after the news, Musk answers."
13. **B14.02, scope.** F003 covers only the filings, not everything public.
    → "The filings don't say that he did."
14. **B01.03 and B13.01, staging.** Folders closing one after the other could suggest who walked first. Keep them unlabelled, or close them together.

## New facts, second reading

| Fact | Quote verbatim | Claim follows | Note |
|---|---|---|---|
| F069 | yes | yes | The Register, on X and xAI |
| F070 | yes | yes | Recusal was from the shareholder *vote* only; script says so |
| F071 | yes | yes | Same Reuters text as F051 |
| F072 | yes | yes | Allegation; "They said" is enough |
| F074 | yes | yes | Quartz does not say who issues; Fortune supports SpaceX shares |

## Derived statements

| Statement | Result |
|---|---|
| Forty-eight days | correct (20 Oct to 7 Dec 2026) |
| Ten years | correct (2016 to 2026) |
| A year later | acceptable (April 2022 to June 2023, 14 months) |
| About two and a half / more than three | correct (2.53 / 3.11 on 4 Dec) |
| Half of everything | correct with "more than half" just before |
| $30-40 billion from Musk | holds: 40.1 at F063's inputs; 29 to 43 when his SpaceX stake is set at 40-48% and Tesla at 17.7-19.8% |
| Monday, before the market opens, two filings | correct (accepted 6:45 a.m. ET for Tesla, 7:28 for SpaceX); no fact id, add one |

Denholm's line matches TechCrunch; Quartz and Reuters print "reached agreement".

## News to 25 December 2026

Four searches (result summaries only, pages not opened) found no restart of talks and nothing that makes a line false. Results were nearly all from 7-8 December; recheck before publishing.
- https://futurism.com/advanced-transport/spacex-tesla-merger-fall-apart (talks over; a new round not excluded)
- https://axios.com/2026/12/07/tesla-spacex-musk-merger
