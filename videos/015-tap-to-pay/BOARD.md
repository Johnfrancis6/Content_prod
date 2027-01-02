# 015-tap-to-pay: the board (only hand-off file)
Branch of all work: `claude/zealous-hopper-deag6z`. Rules: `docs/v4/overview.md`.

**Now**: step 2, script v2 accepted by central (F061 checked; "isn't published" became "we found no exact figure", the only thing we can prove). **Waiting for Franco: approval of the script (V2)**, `02_story/script_fr.md`. Then step 3, voice.

**Central session**: `session_01Cw13LcsJo6DR2vAujn9iye`. When a step is finished, pushed and written in "Last hand-off", send it one message (`send_message`): result, files, commit, what is open. Nothing else before that, except a real block. Franco authorises every session of this video to commit and push to the branch above, and only to it. No pull request, nothing paid.

| Step | Session | Status | Cost target [A], $ | Real cost | Duration |
|---|---|---|---|---|---|
| Central | `session_01Cw13LcsJo6DR2vAujn9iye` | open | 12 | | started 2027-01-02 18:09 UTC |
| 1 Full research | 015 · 1 Research (`session_01Cw13LdKWt83Uj6KqGxTjog`) | **accepted** | 8 | not shown to central | about 8 min |
| 2 Script + reader | 015 · 2 Script (`session_01Cw13LdCsXB7rWB93vjSfy6`) | v1 accepted by the reader; v2 delivered by a correction session, to check | 10 | not shown to the session | |
| 3 Voice | | todo | 6 | | |
| 4 Sample 5 s, film sheet, hook, parts | | todo | 30 | | |
| 5 Blocks, about 4 | | todo | 64 | | |
| 6 Mix | | todo | 8 | | |
| 7 Film, publishing folder, cleanup | | todo | in central | | |
Sum 138; aim 130 to 160. 014 cost 282 (estimates shown by the sessions, not a bill).

## Franco's choices (exact words)
- Title **Who Takes a Cut When You Tap to Pay?**, thumbnail **E** (Drive `07_publish/gemini/E.png`: the detective between a Visa card and a Mastercard card, asking why): « Je prends E et ce titre » (2027-01-02)
- At least four peaks (D-181): « Les films concue dans le systeme  doivent veiller a augmenter le taux de dopamine  a certain moment au moins 4 fois dans le film »
- Shorter path, samples of 5 s (D-182): « ramene les essaies a 5 secondes . Pour les reste je valide . »

## Story card (from the packaging)
In one sentence: someone pays $100 with one gesture; the shop receives about $97.64; we follow the missing money.
The question: who takes a cut when you tap to pay?
The answer: the shop pays the fee; the customer's bank takes the largest part, Visa a small part of a huge number of payments, and Apple is paid by the bank.
The viewer gains: knows who pays, who takes, and why the gesture feels free.
Who we follow: a $100 bill (example), a customer and a shopkeeper (invented: Theo, barista). The detective leads.
Length [A]: 8 to 10 min, the story decides.

## Limits the film must respect
- $97.64 = US **average** 2025, Visa or Mastercard **credit** card (F001, F012). The fee exists without Apple Pay too: Apple adds nothing to the shop's bill.
- The split: say "about" and "on average". Bank $1.80 to $1.90, network about 14 cents, the shop's payment company the rest (F004, F014, F016). Never subtract to the cent: the sources and years differ.
- Apple: "according to the US Justice Department"; the bank pays, not the customer (F005, F006). The banks' lawsuit is open, nothing is judged (F010). Never say that only Apple Pay can tap on an iPhone today: changed with iOS 18.1 (F026).
- US figures, except Visa's totals (world) and the EU cap. Study on who pays = estimate (F036, F037). Never "every price is 2.36% higher" (F039).
- $45.9 billion = Visa, whole world, all payments (F007).
- The thumbnail shows no money and is not a "Visa against Mastercard" match: show $100 and $97.64 in the first seconds.

## Answers of the full research (2027-01-02)
1. **Answers of the companies.** Apple: free for the customer (F023); in court, Apple Pay has many competitors (F021) and rival wallets earn in other ways (F022, disputed); security (F025). **No public statement by Apple on the 0.15% itself was found**: say "Apple did not comment on the fee" only as Payments Dive reports it. Visa: F009, F028, F029. Banks: their lobby, F030.
2. **The 2.36% holds, but rests on one publisher.** The shops' lobby quotes the Nilson Report; Nilson's own page refuses us. Checks: Nilson's press release gives 2.30% for all credit cards in 2024 (F019, our calculation); the banks' lobby says 2.35% (F013), most likely from Nilson too. Read in full: SRC01, SRC02, SRC07, SRC08, SRC10. Read in part: the complaint against Apple, Visa's annual report, the NBER paper, the Fed note, the laws (`read_in_full` in `facts.json`).
3. **Settlement**: no decision found on 2027-01-02. The hearing was on **16 November**, not the 18th (F011). If refused, trial in 2027. Terms F045 to F047.
4. **History**: F048 to F054. The first tap is not settled: say "one of the early ones".
5. **Who pays**: F036 to F041.
6. **Peaks**, candidates in the order of the story (the script chooses at least four):
   - **The biggest slice goes to your own bank**, not to Visa or Apple (F003, F014).
   - **Your bank gives most of it back to you**: $1.40 to $1.57 as rewards; 33 to 50 cents stay, before its costs, and Apple's 15 cents come out of that (F017, F059, F005).
   - **So who pays your points?** Partly the person behind you who pays cash, same price: about $30 billion a year moves, an estimate (F036 to F038).
   - **The smallest slice, the giant business**: 14 cents, but 281 billion transactions; 51% of Visa's net revenue stays as net income (F004, F031, F034).
   - **Same gesture in Europe**: the bank's part is at most 30 cents on 100 (F042).
   - **1958**: 60,000 cards nobody asked for, the shop already pays 6%; a year later, after more than 2 million cards, $20 million lost (F048 to F050).
   - **The $5 coffee**: 28 cents, 5.6%, at one provider (F058). Fits Theo.
   - **The end is open**: a judge may let shops refuse your rewards card (F046).

## Kit
Ready: detective, spirits, extras, shop with its bell, notebook, rooms, street, phones, tags (`system/cinema/README.md`).
To make: **Theo** exists only in the old flat code (`system/characters/mascot_v5/extras.mjs`, approved by Franco): bring him into `cinema_v6`. Café counter, payment terminal, cards, the $100 bill.
Least certain link, so the subject of the 5 s sample: a card or phone touching a terminal, hand and contact readable, with Theo behind the counter.

## Already made on YouTube (views read 2027-01-02; titles only, none watched)
Large: Vox ySH5SudRwak 1.91 M and CNBC bkYx9R2k5pk 1.52 M (who pays for rewards); WSJ ugjhVHcYbMU 1.83 M (Apple against banks); WSJ Z1dgvwpxud8 1.13 M (cards more expensive); FINAiUS YpZiTrWGmL4 1.05 M, CNBC 0lpOMNC2Elo 1.05 M (Visa). Closest and recent: Mogulnomics nzZ8nwy2xSY 594 k in one month, small channel. Our exact angle (banks, Visa and Apple in one payment): only small ones found, Slightly Off fhmZk-uEjFM 2.3 k.
For the script: look at Mogulnomics and Vox for what is already said; copy the pattern, never the content (D-103).

## Word list
| Word we use | Means only | Never say | Image |
|---|---|---|---|
| the fee | all the shop pays on one card payment | tax, commission, swipe fee | the piece missing from the $100 bill |
| your bank | the bank that gave the customer the card | issuer | the biggest slice |
| the network | Visa or Mastercard, which carry the message | the card company, the bank | the road with a small toll |
| the shop's payment company | the one behind the terminal | acquirer, processor | the box on the counter |
| the bank's part | what goes to your bank | interchange | the biggest slice |
| rewards | points or cash given back by your bank | free money | coins coming back to the customer |
| credit card | a card you pay later | card alone, when a figure is credit only | |

## Principle cards
**1. One payment, several hands.** Idea: one fee leaves the shop, then is shared; nobody at the counter sees it. Familiar image: a pizza delivered with slices missing. In your head: $100 leaves, $97.64 arrives; share $2.36: about 1.85 for the bank, 0.14 for the network, the rest for the payment company. Image stops being true: the parts are not fixed and come from different sources. Facts: F001 to F004, F012, F014, F016.
**2. The small toll.** Idea: a tiny part of each payment becomes huge through the number of payments. Image: a toll of a few cents on the busiest road in the world. In your head: 16 cents, 281 billion times. Stops being true: Visa also sells other services; 16 cents is our average, not a price. Facts: F004, F007, F031 to F034.
**3. The reward that goes round.** Idea: the shop's fee pays your points, and the shop's prices may pay the fee. Image: a round of drinks where everyone pays the same and only some get change. In your head: same $5 coffee, one customer gets cents back, the cash customer gets none. Stops being true: shops do not always pass on the fee; the size is an estimate. Facts: F017, F036 to F039.
**4. The bank pays Apple.** Idea: Apple is paid by the bank, out of the bank's part. Image: the landlord of the door, paid by the bank for each customer who comes through. In your head: 15 cents on $100, taken from the bank's slice, not added to the bill. Stops being true: other doors exist since iOS 18.1, also paid to Apple. Facts: F005, F006, F020, F026.

## Central's verdict on step 1 (2027-01-02): accepted
Sources reopened by central, outside the research: the 29 facts marked in `counter_check`, among them every fact the title depends on (F001, F003 to F005, F012 to F014, F016). 28 confirmed, 1 corrected: **F050**, the $20 million is not Fresno alone. The others were traced to their quote, not reopened: if the script uses one, name it in the hand-off.
For the script:
- "33 to 50 cents stay" mixes averages: always "about", and "before its own costs" in the same breath. For large banks the payment itself earned slightly less than nothing (F041): never say the bank gets rich on the tap.
- F001 and F013 most likely share one publisher: never "two studies agree".
- Leave out the debit cap (F043, F044) and the $1,200 per family (F039).
- F011: on 2027-01-02 central found no final decision either (only the preliminary approval of June 2026).
- `03_cast/cast.json` does not exist yet and the converter needs it: the script session makes it (model: 010; detective, Theo, the customer).
- Length 8 to 10 min: 1,200 to 1,500 words. 014 was weaker after minute 3: put the work there.

## Corrections to script v1 (central and reader, 2027-01-02): one round, change only these passages
Reader: **accepted**, 8 peaks felt, weak zone 3:50 to 4:50 (`02_story/reading_fr.md`, five remarks). Every fact in the voice was reopened on its source by central.
1. **B05.01**, most likely place to leave: "keeps thirty to fifty cents" then "even lost a little money" contradict each other by ear. Say one idea: after points, little is left, and its costs can eat it (F041); the real profit is lending (F040). One figure at most.
2. **B03.01, B05.03, B09.01**: the box is the only suspect without a figure. Give an order of size and say why it is vague: the sources leave about 20 to 40 cents (2.25 - 1.90 - 0.14 = 0.21, F016; 2.36 - 1.80 - 0.14 = 0.42, F001, F014, F004) and the exact split is not published. Add it as an estimate in `facts.json`, with its calculation.
3. **B05.03, B09.01**: Apple (15 cents) must not sound smaller than Visa (14). Same words for both: about the same size; the difference is who pays them.
4. **B06.01**: 14 cents (on $100) then 16 cents (per operation, all its business) sounds like a mistake. Keep only one of the two in this scene, or drop the 16 from the voice.
5. **B07.02**: the two spirits arrive unknown. One short gesture or half a sentence to place them; no explanation.
6. **B04.01**: "credit cards to strangers" is wrong, F048's source says "basically every Bank of America customer in Fresno". Keep the joke, drop "strangers".
7. **B01.02**: the thumbnail shows Visa **and** Mastercard: name both among the suspects, then say we follow Visa.
8. **B02.01**: source added, F060.
9. 4:30, legal passage and recap: shorten if you can without losing Apple's answer (F021) and "No court has settled it".
Keep the length (about 1,220 words), the peaks, and everything else. Then regenerate `script.json`, `reader_pack.md`, correct `script_fr.md` (the text Franco will read, clean, no mention of the corrections) and write `script_changes_fr.md`.

## Last hand-off
From the correction session (step 4 of card 2) to central, 2027-01-02.
Done, all 9 corrections, none refused: `02_story/script.md` v2, `script.json`, `reader_pack.md`, `script_fr.md` (clean, for Franco), `script_changes_fr.md`; `01_research/facts.json` + `calc/F061.py`.
How the choices left open were made: (1) no figure in the voice at B05.01, F059 is no longer used; (4) the 16 cents are gone, F032 is no longer used; (5) half a sentence by the narrator; (9) B05.02: the sentence on other apps (F026) moved from the voice to a small label, Apple's answer and "No court has settled it" kept. Recap B05.03 is not shorter: it now has to place the box and make Visa and Apple equal. There, "one of them is a giant" became "Visa is a giant", because Apple is one too.
Show lines changed to match: B01.02 (Mastercard beside Visa, then only Visa lit), B03.01 (label of the box), B05.02 (label F026), B05.03 and B09.01 (Visa and Apple drawn the same size).
Checked: converter OK; `wd-reading` passes (1,238 words, 9 questions); R1 re-runs F061 = 0.42. Length about 8:30 with silences (estimate). Peaks: 1:37, 2:29, 3:40, 5:11, 5:56, 6:59; largest gap after minute 3: 1:31.
To check by central: **F061** (box, about 20 to 40 cents, estimate, `counter_check` empty) and its voice line "Its exact share isn't published": it rests on the board, no source states it. v2 has not been read again by a reader.
`wd-validate video` still fails K1 (F020, F022, F025 without verdict, none in the voice), S2, S4 (146 s, was 140), S7, T2r: same criteria as v1, all v3.

### Still valid from the script session (v1)
Facts used in the voice that central has traced but **not reopened**: F002, F009, F021, F029, F030, F038, F039, F042, F045, F051, F052, F054; our calculations on accepted sources: F058. On screen only: F026, F055. Most exposed: F042 (peak 6), F038 (peak 5), F029.
Not done or uncertain: films of Mogulnomics and Vox not seen (YouTube refuses this machine); so what they already say was not compared. `wd-validate video` still shows four old v3 criteria below target, none of them in the v4 card: dialogue share 7 % (S2), 140 s without a line marked "relaunch" after 5:35 (S4; peaks 5 and 6 are in it), hook not approved yet (S7), length under 10 min (T2r). K1: F020, F021, F022, F025 have no verdict; F021 is now confirmed.
The next session must know: Walt must be visible behind Maya from the first shot (peak 5). Maya and Walt never speak (no female voice needed). They are new, to design with the film sheet; Theo to bring into `cinema_v6`.
Retest on the day of approval and before publishing: F010, F011, F045, F046 (the label of B08.01 carries the date).
Must not change: title, thumbnail E, $100 and $97.64 in the first seconds, last 8 s without voice.
Also open, from the central session of 014: reader test of the packaging not done. Lessons: `docs/v4/revue_014_fr.md`.
