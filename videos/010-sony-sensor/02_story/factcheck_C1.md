# 010 Sony sensor: independent fact-check C1 (2026-12-27)

**Verdict: NOT READY AS WRITTEN. Fixable with wording and picture changes only; the story and its answer stand.** 2 blocking, 15 major, 20 minor.
Facts F072-F084: 9 confirmed, 4 to correct (F072, F073, F083, F084), 0 wrong claims. F084 cites the wrong source.
Scope read: script.md v1 (narration and `show:` lines), facts.json, local source copies; three useful web searches (marked "web": result summaries, pages not opened). The Japanese interview (SRC09) was read in the original.

## Part 1: facts F072 to F084

| Fact | Verdict | Note, or exact correction |
|---|---|---|
| F072 | **correct it** | Quote found. The source does not say "first": 8-pixel chips came before. Write: "In 1972, Sony's 64-pixel CCD imaged the character S, the initial of Sony". |
| F073 | **correct it** | Quote found (note on goodwill). The write-down reflects "a revision in the strategy" (fewer mid-range models, selected markets), itself due to competition "primarily resulting from rapid growth by Chinese smartphone competitors". Write: "Sony linked the phone write-down to a change of strategy, forced by tougher competition, mainly the rapid growth of Chinese smartphone makers". |
| F074 | confirmed | SRC25, year to March 2016: sales down 20.0 %, "due to a strategic decision not to pursue scale in order to improve profitability". |
| F075 | confirmed | "passed electric charges ... from one pixel to the next like the water bucket relay game". |
| F076 | confirmed | Add the second quote, for power: "it works on lower voltage and consumes less power". |
| F077 | confirmed | |
| F078 | confirmed | The word is ジリ貧: a slow decline, getting steadily weaker. "Slowly go under" is at the strong end. The speaker, Matsui, is deputy head of the image sensor division, not presented as an engineer (note 6). |
| F079 | confirmed | "We take care that no scratches, which become a source of noise, get in while thinning". |
| F080 | confirmed | Add the quote for the second half: 量産できずに特殊用途にしか提供できない状態だった ("could not be mass-produced, only for special uses"). The interview gives noise as the reason for cooling (note 8). |
| F081 | confirmed | |
| F082 | confirmed | The sensor was launched as a product in August 2012, shipments from October. |
| F083 | **correct it** | The figure is right, but the fact has no quote although its locator says "text search on the quote". Add: table "Smartphones", "39.1 / 24.9 / 14.6" (years to March 2015, 2016, 2017), million units. |
| F084 | **correct it** | Wrong source. In SRC22 the "48 MP" is the periscope camera (IMX973) of the iPhone **17** Pro Max, neither the main camera nor the phone in the film. Use SRC12: "The iPhone 18 Pro Max's rear main camera uses Sony's IMX905, a 48 MP, 1/2.8-inch-format stacked back-illuminated CMOS image sensor". as_of 2026. The line in B02.02 is then correct. |

## Part 2: the script

### Blocking

**1. B09.02, last line: "That leaves the others about three years to learn the trick."**
Problem: wrong on the point that answers the third question. The "trick" shown in the film is stacking, and rivals already know it. The chief rival, Samsung, has sold three-layer sensors. Sony also keeps making and improving its sensors until 2029: there is no three-year gap. And from late 2026 to an "expected" 2029 is two to three years.
Evidence: SRC18, "only Sony and Samsung have made sensors like this commercially"; F056, competitors needed "two years to produce their versions of stacking technology"; web, Samsung press release, ISOCELL Fast 2L3, 2018, three layers, "in mass production".
Replace with: "But those chips aren't expected before 2029 [F063]. And Samsung already knows how to stack an eye." Add a fact with the SRC18 quote. `> show:` drop "a calendar with three empty years"; show "2029, expected".

**2. B05.03, picture: "behind a glass door somebody slides an envelope along the table".**
Problem: an envelope slid behind a door reads as a bribe or secret money, inside a real company, in the scene that names a real person (Hirayama). The source says the opposite: open company funding.
Evidence: SRC09, "there are people who expect something from new technology, and they properly put up the money".
Replace the picture with: "at the end of the table, in full light, one person stamps a budget sheet: APPROVED".

### Major

**3. B02.03: "One after another, the other companies give up [F029]", and the picture where one door only stays lit.**
Problem: it says Sony was the last one standing. "Withdrew one after another" is Sony's own account, and the same page says other companies were mass-producing CCDs in 1987.
Evidence: SRC05, "Other companies had similar problems, and the mass production of CCDs was stagnant throughout the industry"; web, NEC had a CCD camera in 1982.
Replace with: "But it costs a fortune. Sony says other companies drop out, one after another [F029]." `> show:` several doors close, two or three stay lit.

**4. B02.02: "In 1970, Sony starts work on something odd: a chip that can see".**
Problem: with "the crazy idea" and "that's where the eye learned to see" (B10.02), the viewer believes Sony invented it. The CCD came from Bell Laboratories, in the United States. Nothing says "odd".
Evidence: SRC26, "'CCD', a new semiconductor device developed by Bell Telephone Laboratories".
Replace with: "In 1970, Sony starts work on a brand-new American invention: a chip that could learn to see [F027]." Add the SRC26 quote as a fact.

**5. B04.01 and B10.02: "And Sony stops", the lights of the hall going out, "The one Sony walked away from in 2004".**
Problem: in 2004 Sony stopped *expanding* production. It did not stop making or selling CCDs. The line "Not one more yen for new bucket lines" is right; the picture and B10.02 are not.
Evidence: SRC05, "stop investing in increasing production of CCDs in 2004"; web (Framos, Imperx), Sony CCD wafer production ended in March 2017.
Replace B10.02 with: "It's the old kind. The one Sony stopped betting on in 2004 [F034] [F036]." B04.01: "And Sony says no. Not one more yen for new bucket lines." `> show:` the old hall keeps working; the lights go on in a new hall next door. B10.01: "Then you stop betting on the version that made you rich."

**6. B04.01: "One of its engineers said it later: if we'd only done that, we'd have slowly gone under [F078]."**
Problem: wrong description of the speaker, and an unnamed paraphrase a little stronger than ジリ貧 (slow decline).
Evidence: SRC09, Matsui, 半導体事業本部イメージセンサ事業部副事業部長 (deputy head of the image sensor division).
Replace with: "One of its sensor bosses, Matsui, said it later: with the old eye alone, we'd have slowly faded away [F078]." Small label: "Matsui, Sony, 2009 interview, translated".

**7. B02.03: "In the end, that eye becomes Sony's biggest source of profit [F035]."**
Problem: a very big claim about the whole of Sony, from one museum page, with no date and no figure. facts.json itself asks for "the museum's account". It also needs the date: the deficit was cleared in 1989 only.
Evidence: SRC08, "finally eliminated in 1989, and CCDs went on to become Sony's biggest source of profit".
Replace with: "It pays off in 1989. And then, says Japan's chip museum, that eye becomes Sony's biggest source of profit [F035]. And then Sony stops betting on it."

**8. B05.02: "Because when you flip a chip, you find the ground it was built on."**
Problem: one cause becomes the cause. Hirayama names two obstacles, and noise comes first: flipping creates a second noisy surface, harder to calm than the first. That is why telescopes cooled their sensors. They had thin chips; they could not make them cheaply at room temperature.
Evidence: SRC09, "back-illumination has the drawback of more noise ... so they were used cooled, or could not be mass-produced"; "both in characteristics and in processing there were problems".
Replace with: "Two problems. Flip a chip, and you get more noise. And you find the ground it was built on. Solid silicon, right in the way." Add a fact for the noise.

**9. B04.01 "an eye that can't see in the dark" and B05.03 "And now, it can see in the dark."**
Problem: stronger than the fact, twice. The gain is two times (Sony's published figure, small pixels). Neither eye was blind, neither sees in the dark.
Evidence: SRC05, "noisy in dark places"; SRC09, "sensitivity doubled, by the published figure".
Replace with: "But now Sony's stuck with an eye that's bad in the dark." and "And now, it sees twice as well in low light, says Sony [F045]."

**10. B05.03: "Some of the strongest resistance comes from inside Sony [F041]".**
Problem: invented comparison. Matsui says the opposition inside was enormous. He compares it with nothing, and the source mentions no opposition from outside.
Evidence: SRC09, 社内でものすごい反対がありました ("inside the company there was tremendous opposition").
Replace with: "There's huge resistance inside Sony itself, a colleague says, from people set in the old way of thinking [F041]."

**11. B06.01: "And in a phone, a roof like that costs a fortune."**
Problem: no fact id, and false taken literally: a phone sensor had to be cheap. The source's point is that a smaller chip means more chips per wafer, so a lower unit cost.
Evidence: SRC07, "reducing the surface area of one chip would lead to more chips being formed on a wafer and lower the unit cost".
Replace with: "And the bigger the roof, the more every chip costs." Add the quote as a fact.

**12. B07.01: "Chinese brands are growing fast right behind it. Sony says so itself [F073]."**
Problem: "right behind it" is contradicted by our own source: in the ranking used one line earlier, Huawei was already **ahead** of Sony. Sony did not say "behind". "It isn't moving because" also makes one cause the only one.
Evidence: SRC16, fourth place, "ahead of ZTE, but behind Huawei"; SRC01, "rapid growth by Chinese smartphone competitors".
Replace with: "It's running flat out, and it isn't moving. And all around it, Chinese brands are growing fast. Sony says so itself [F073]." `> show:` the small bright phones come from both sides, one is already in front.

**13. B01.02: "Sony's in there too, behind the zoom [F024]"; B09.01 "with a Sony eye in its own zoom".**
Problem: the phone has two zoom cameras. The 3x one has a Samsung sensor, and so do the main, wide and front cameras. The sentence takes the whole zoom.
Evidence: SRC13, "Telephoto 1: 10MP Samsung ISOCELL 3LD"; "Telephoto 2: 50MP Sony IMX 854 ... 5x zoom".
Replace with: "Sony's in there too, behind the long zoom [F024]." and "Samsung. The one with a Sony eye behind its own long zoom [F024]."

**14. B09.02: "So what does Sony do? ... In August 2026, it signs with TSMC".**
Problem: two faults. (a) Order: the film presents the agreement as the answer to the November question, but it was signed three months **before**, and announced as preliminary in May. (b) It is presented as done; approvals are still needed.
Evidence: SRC04, 11 August 2026; "issued on May 8, 2026"; "subject to the receipt of required regulatory approvals".
Replace with: "So what's Sony doing about it? It had already made a move. In August, it signed with TSMC, the giant chipmaker, to build the next eyes together, in Japan [F063]. If regulators agree, Sony stays in control [F065]."

**15. B09.02: "It plans to put in about four hundred and sixty-five billion yen [F064]. That's more than the sensors earned in their best year ever [F015]."**
Problem: the sum is true (465 > 357.3) but the comparison misleads. The 465 billion is not all new cash: it includes assets, a factory Sony has already built, and it comes in phases, depending on demand.
Evidence: SRC04, "a combination of cash contributions and the transfer of its assets"; "Sony's newly constructed fab ... in which Sony has already invested".
Replace with: "It plans to put in about four hundred and sixty-five billion yen, in cash and in buildings, step by step [F064]. The sensors' best year ever brought in less than that [F015]."

**16. B09.01: "Nobody says a name. But look at Texas."**
Problem: the cut names Apple as the customer without saying so. No source has a confirmation from Sony, Apple or Samsung. The rest of the passage is careful; this hinge is not. The words are also "the only supplier": the source is one news site's account of the call (SRC18; SRC21 confirms only the several-suppliers part).
Evidence: SRC18, "which Sony didn't name"; "though Sony didn't confirm anything".
Replace with: "Nobody says a name, and we don't know it. But there's something going on in Texas." Add "The analyst's words, reported by Tech-ish" to the label "Sony, 5 November 2026".

**17. Real persons in pictures: B06.02 (man seen from behind with his family, shaking hands, label "Umebayashi, Sony"), B06.01 (man with a box, desk plate), B08.01 (visitor seen from behind, then a figure miming Tim Cook's words).**
Problem: the script header and note N0006 say real people are never drawn. A figure seen from behind, with the name on it, is a drawing of that person. The dinner, the family at the table and the shaking hands are invented details about a living man's private life. He said only that he acted "as if everything was fine" at home.
Evidence: SRC07, quote F052; script.md header.
Replace the pictures with: B06.02, "an empty kitchen at night, a calendar on December 2009, one cup trembling on the table"; label on the quote only: "Umebayashi, Sony website". B06.01, a cardboard box and the desk plate, nobody. B08.01, a phone taking a photo, no person; the tweet as text with its label.

### Minor

18. **B01.01** "Open the big lens": three lenses look alike. "Open the main lens of an iPhone 18 Pro Max".
19. **B01.01** "It isn't Apple's. It's Sony's": right for the chip (F023), but Cook says "partnering ... to create". Fine here because B08.01 gives his words; keep both.
20. **B02.03** "So when the eye finally goes into mass production": the first CCD was already mass-produced before January 1980 (SRC05). "So the next year, his team goes to tell him: we're making them in quantity. One chip. And some glue [F034]."
21. **B02.03** "And his project's still in the red [F035]": deduced from 1989, correct.
22. **B02.01 / B10.02** a real grave: no readable name, no family crest, not the real stone. The evening scene in the present tense suggests the chip is still there: unknown. "And that chip on the grave? It was the old kind." Move the subscribe joke off the cemetery picture.
23. **B03.02** "the best bucket line in the world": the source says the largest share. "the best-selling bucket line in the world". `> show:` "all read at once" is an exaggeration (CMOS reads row by row): "all measured on the spot".
24. **B04.01** "number one in the world with the old eye": correct (largest share of CCD). Do not shorten to "number one in sensors". Sony also says it was "one of the last" to start on CMOS (SRC06): nothing in the film should suggest it was first.
25. **B05.01** "So where did everybody put the wires?": "almost everybody", since telescopes did otherwise. "Almost silly" (B04.01) is an opinion, acceptable after note 9; the real reason is that chips are built upwards.
26. **B05.01** "A hundred. Twice the light [F045]": Sony's figure, for small pixels. "A hundred. Twice the light, by Sony's own count [F045]." Keep the "example" label.
27. **B05.02** `> show:` "750 → 3 micrometres": add "about".
28. **B05.03** "It takes seven years of trial and error [F046]": Sony's website (from 2002); Hirayama says 2003. "Seven years of trial and error, by Sony's count". Label "Hirayama, Sony engineer" is fine; add "translated".
29. **B05.03** "the eye everybody wants": rhetoric, no source. "So Sony has a better eye."
30. **B06.01** "He's never worked on an eye in his life": true, but he was a "seasoned engineer" in chip production. Add "He knows how to make chips, though", also useful for the story.
31. **B06.02** "They have until the end of 2009": the deadline came later, from management. "They start with five people. Then the bosses want it by the end of 2009. And they miss it [F051]."
32. **B07.01** "In 2011, Sony pays": agreed in October 2011, completed in February 2012 (SRC02). "In 2011, Sony agrees to pay about a billion and a half dollars".
33. **B07.01** "By early 2013, it's fourth in the world": last quarter of 2012, smartphones, IDC. "At the end of 2012, it's fourth in the world in smartphones".
34. **B07.02** "there's one left [F068]": the figure stops in March 2021. "For every thirteen phones Sony used to sell, by 2021 there's one left."
35. **B07.02** "Well, somebody rings the bell": Apple had rung in 2011, before the fall. "Well, somebody had already rung the bell."
36. **B08.01** "Until December 2022": the source does not say it was the first time Apple named Sony. "And in December 2022, Apple's boss, Tim Cook, visits the factory in Japan, and tweets it to everyone [F020]." One phone was examined in 2011: keep "an iPhone 4S".
37. **B08.02** "about half goes to Sony [F018]", "about seventeen stay in the box [F071]": an estimate by Yole for 2025, and a profit before tax and interest. Labels: "Yole Group estimate, 2025" and "operating profit". On the scale, write the two years; most of the phone loss is a write-down (already said in B07.02).

### Checked and right
F001/F002 fall 39 to 3 (years to March 2015 and 2021); 39.1 million two years in a row (SRC01 table); 2.0 and 2.4 billion dollars; "most of that's on paper" (176.0 of 220.4 = 80 %); 39.1 / 2.9 = 13.5; 357.3 / 2,151.5 = 16.6 %; earthquake institute; 64 dots and the S "for Sony" (SRC26); 20 billion yen "this century"; jumbo jets 1980; death in 1982, chip in 1983; 750 to about 3 micrometres (a 4 cm door at that ratio is 0.16 mm, close to paper); the baseball grounds; black-and-white picture in March 2010 and the electrical link between the two layers; tablet not named; Cook's words exact; Sony's words "a standard business practice that we need to anticipate" exact; Apple and Samsung in Texas, with the "not confirmed" label; "Sony stays in control"; Sony's own warning about rivals (a standard risk factor, said as such in its annual report); "Nothing we've read says that".

### Rights and fairness
Real persons: Iwama, Hirayama, Matsui, Umebayashi, Cook are named for documented, not defamatory words; the pictures need notes 2, 17 and 22. Invented lines (B02.03 "Who's ever going to buy this?", B04.01 "We'll take everything you've got!") must stay unlabelled and never next to a real name. Unnamed customer: note 16; the empty name plate is right. Apple and Samsung: fair once 13 and 16 are applied; the red-eyed second Eye in Texas must carry the label "The Elec, not confirmed" for as long as it is on screen. Title and "NOT APPLE'S" thumbnail: supported for the main camera's sensor (F023).
