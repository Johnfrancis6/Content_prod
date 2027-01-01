# B01-everyday
Subject and everyday moment: three things people did this week: ask for a ride, follow a map, tap a card. Each time: who takes a share?
Videos (numbers and order [A]; folder of 014 created): 014-uber-price (reach) · 015-tap-to-pay (curious) · 016-google-maps (regulars, The Bill)
**One video at a time [F]** (D-166). Order [A]: Uber, tap to pay, Google Maps.
**Current video: 014-uber-price.** Nothing starts for 015 and 016 before it is finished.
Now: step 3 for 014, session 2 Script. Franco's go-ahead: « F, lance le script » (2027-01-01).

| Step | Session link | Status | Commit | Real duration |
|---|---|---|---|---|
| 1 Subjects | set-up session | accepted: Franco chose 2, 3, 7 | D-157 | |
| Characters | set-up session | approved by Franco | D-158 to D-165 | |
| 2 Facts, packaging (014) | https://claude.ai/code/session_01Cw13LenwusYxNZMMvB74ec | accepted; **P approved by Franco** (D-170): title How Uber Decides What You Pay, thumbnail F; 11 facts on Uber's beginnings added (F062 to F072) | fd91f8c | |
| 3 Script (014) | https://claude.ai/code/session_01Cw13Lf2L4zNQdpGYN33H5E | running; facts checked by central: `counter_check.md`, facts v2, 74 facts | | |

Franco's choices (exact words, date):
- 2026-12-31, subjects: « je choisi le 2 , 3, 7. » (D-157)
- 2027-01-01, mascot: « Mascotte validée » (D-158); « Démo validée, chapeau A » (D-164); people and spirits: « Validés, avec esprits » (D-165)
- 2027-01-01, 014 title and thumbnail: « F, lance le script » (D-170)
- 2027-01-01, order of work: « on fini une video  avant  de passer a une autre » (D-166)
- 2027-01-01, packaging of 014: « JE prend F  et le titre. » (D-170)

## Characters (fixed, drawn in code: no Gemini sheet needed for them)
| Who | Video | Code |
|---|---|---|
| The mascot, detective with the felt hat | all | `docs/v4/mascot.md` |
| The cunning spirit and the fair spirit | all | `docs/v4/mascot.md` § 5 |
| Sam, driver | Uber | `SAM` in `system/characters/mascot_v5/extras.mjs` |
| Theo, barista | tap to pay | `THEO` |
| Rosa, restaurant owner | Google Maps | `ROSA` |

## Story card, 014
In one sentence: two neighbours ask for the same Uber ride, see two prices, and the detective goes back to what makes them.
The question: why does your neighbour pay a different price than you for the same ride?
The answer, in one sentence: there is no fixed price to start from; the moment, random price tests and discounts move it, and the screen does not say which one did.
What the viewer gains: reads an Uber price, no longer takes a discount for a good deal, knows where to turn off personal offers.
Who we follow from start to end: the two neighbours (invented) and their two phones; Sam the driver arrives at the end with his share.

## Principle cards, 014 (one merchant carries all the images)
| | Idea | Familiar image | Do it in your head | Where the image stops being true | Facts |
|---|---|---|---|---|---|
| P1 | The price is made for each request, not read from a list | A merchant with no price tags | Same apple, asked twice, two answers | A merchant sees your face; Uber says the base price ignores who you are | F017, F018, F015 |
| P2 | Many riders, few drivers: the price goes up | The merchant sells umbrellas when it rains | 10 people, 5 umbrellas: 5 leave | A higher price is also meant to bring more drivers | F037 to F039 |
| P3 | Some prices are tests, drawn at random | The merchant rolls a die: a bit more, a bit less, and notes who buys | 100 customers, half at $10, half at $11: who walks away? | Reported as 10 percent at most, on a small part of trips | F023 to F026 |
| P4 | A discount goes to the one who may leave | The merchant gives a coupon to the customer near the door | $40 less 10 percent is $36; less 25 percent, $30 | Internal documents, one outlet; Uber says discounts only lower prices | F021, F022, F027 to F029 |
| P5 | Uber keeps what lies between two prices | Two envelopes: one from the rider, one for the driver | Rider $20, driver $12: $8 between | Insurance, taxes and fees come out of the $8; true in many markets, not all | F045 to F051 |
Numbers in "Do it in your head" are examples, not facts.

## Word list, 014
| Word we use | Means only | Never say | Image |
|---|---|---|---|
| base price | the price before any discount | real price, normal price | the merchant's first answer |
| surge | higher price when riders outnumber drivers | dynamic pricing | umbrellas |
| price test | a price moved up or down at random | experiment on you, wiggle (once at most, as the reported nickname) | the die |
| discount | what is taken off the base price | promo, promotion, offer | the coupon |
| Uber's share | rider's price minus driver's pay, and say if insurance is in or out | take rate, commission, profit | between the envelopes |
| same ride | same start, same end, a few minutes apart | identical ride | the two phones |

## Central check, step 2 of 014 (2027-01-01)
- Four sources opened again by central, quotes read in context: F002, F003, F013, F022, F023, F024, F026, F031, F058, F059 are right; F060 recomputed (89.05 - 65.95 = 23.10).
- F023 rests on one outlet (The Capitol Forum) that quotes Uber's spokesperson; one web search found no second source. Say "Uber told The Capitol Forum" in the source list, not "everyone knows".
- Accepted: pairs A, C, D. **Refused: the thumbnail of pair B.** One phone with the old price crossed out and "10% OFF. $23 MORE." reads as "the discount raised the price", which our facts deny (F022) and packaging_fr.md forbids. Expected: both prices visible, two phones, so that "$23 more" is clearly "than the other rider". **Corrected and accepted** (0cb3f31).
- Asked next: one sketch per thumbnail, 1280x720, from the code rig, so that Franco chooses on pictures. Sketches, not final thumbnails.
- **Independent check done by central (facts v2):** 61 facts with a verdict in `counter_check.md`. Nothing false. Added: F073, Uber's own page says it tests price changes on randomly selected riders and drivers (F023 no longer rests on one outlet); F074, the end of the Sandy story (never F040 alone).

## For the script, from central (2027-01-01)
- Title and thumbnail: F shows Kalanick, the city, a map. So: both prices in the first seconds, and the title's question answered at the end.
- Kalanick appears before 2:00, in a short history part: 2010, a black car, dearer than a taxi (F066, F067); in 2011 a price you could work out yourself, $8 then $4.90 a mile (F069); Halloween 2011, up to double (F070); 2016, one price on the screen, no reasons (F041). He left in 2017 and 2019 (F071, F072): never beside a 2026 price, test or accusation. He does not speak.
- This history is the turn of the film: from a price with a rule to a price without a visible rule.

## Last hand-off (overwrite)
From / to: 1 Subject / 0 Central
Done: `videos/014-uber-price/01_research/facts.json`, 61 facts, 29 saved pages of which 15 cited, commit fd91f8c; every quote found by machine in the saved page (`wd-research verify`: clean). `07_publish/packaging_fr.md`: story card, 4 pairs, proof and limit of each. `07_publish/reader_pack_packaging.md`: the pairs alone, for the reader.
Not done or uncertain: independent check of the facts (`counter_check` empty everywhere, so `wd-validate` K1 fails until central does it). Sources read by search and by useful passages, not in full. Uber's March 2026 Medium post and ftc.gov refused automated reading: replaced by Uber's pricing page and law firms. No thumbnail drawn. `03_cast/cast.json` and the prompts come after Franco's choice.
The next session must know:
1. New and central: Uber confirmed in November 2026 that it tests higher and lower prices on trips picked at random (F023).
2. 42.4 percent is right, for Uber and Lyft together, discounts included; 49.8 or "about 50" is the old figure, before correction (F003).
3. Base price: Uber denies any personal data. Discounts: Uber says it may use it. Never mix the two. Pegasus comes from documents seen by one outlet: always attributed, with Uber's answer (F029).
4. Uber's share: around 20 percent (Uber, insurance out) against 43 to 49.5 percent (Consumer Reports, insurance in, Portland test). Say what is counted.
5. Uber's new privacy notice starts on 2027-01-01; personal offers can be turned off (F033 to F036).
Choices that must not change: subjects, characters, hat A, one craft per session, no script before he chooses the packaging.
