# 015, continuity between blocks (kept by central)
**Level to hold**: hook v1, Drive `05_production/hook/015_hook_v1.mp4`, scene `system/cinema/scenes/tap_hook.mjs`; waits for Franco at gate V3 (2027-01-02). Film: 1920x1080, 30 pictures a second, times from the first sample of `04_audio/voice.flac` (470.46 s).
Cut accepted by central (2027-01-02); its points for the blocks are on the board. The board gives the first word of each block; the limits here fall in the silence, about .7 s before it.

| Block | Scenes | From | To | First picture |
|---|---|---|---|---|
| hook | B01 | 0 | 40.90 | done; ends through the hole shaped like the missing corner, on b1 |
| b1 | B02, B03 | 40.90 | 137.60 | inside the box, postman with the question |
| b2 | B04, B05.01 | 137.60 | 236.60 | street of Fresno, postman with a card |
| b3 | B05.02, B05.03, B06 | 236.60 | 332.60 | the queue in full colour, one instant before the time stop |
| b4 | B07, B08, B09 | 332.60 | 470.46 | the shot of the tap again, sharp on Maya; the pigeon is on the sill |

**Where two blocks meet**: first pictures are `05_production/<block>/first.jpg`; their code is `OPEN[0]` to `OPEN[3]` in `system/cinema/scenes/tap_openings.mjs`. A block imports its own entry, keeps it still for 0.3 s, then moves. The block that ends arrives on the next `OPEN` (page turn of about 1.1 s, or the hole of the hook: `portal`). b4 keeps the last 8 s, 462.5 to 470.46, for the end screen: no voice, room for two films.
Starting stills of every shot: `system/cinema/scenes/tap_sheet.mjs`, second n = still n. They are blocking: finish the drawing, make angles finer.

**People, same in the whole film** (`characters/cinema_v6/cafe_people.mjs`; all invented)
- Theo: ginger hair in a knot, freckles, yellow striped shirt, dark apron. Behind his counter: `table: behindTable(COUNTER)`.
- Maya: purple ponytail with a yellow tie, earrings, red dress, blue trousers; phone with a yellow shell, Visa card inside.
- Walt: green cap, white hair, blue jacket, grey trousers; always coins in his palm, never a phone or a card.
- Detective and his forms: round glasses and strand always visible, one form per scene, as in the script. Brown hat with a red band, beige coat. Postman: blue cap, blue jacket, brown strap.
- The four with eyes: Apple Pay phone, Visa, Maya's bank, the box. **Visa and Apple are drawn at the same size.** Mastercard only in the hook, before 35 s. The bank wears its brown coat from B03.01; in B05.01 and after, no coat, except Paris (child's coat).

**Places and light**
| Place | Light | Kit |
|---|---|---|
| Theo's cafe, day | warm sun from the street window on the left wall, teal and orange | `sets/cafe.mjs` |
| inside the box | teal evening, one lamp, night road behind the door | `sets/inside_box.mjs` |
| Visa road | night, violet sky, yellow dashes, blue sign | b1 draws it, b3 may take it for the toll road |
| line-up wall | cold violet, hard light, coins are the only warm colour | b1 |
| Fresno 1958 | blue morning, pastel houses, one pink car | `sets/fresno.mjs`: `fresno`, `mailboxAt({flag, open, mail})`, `finCar` |
| the bank's hall | pale stone, green plants; same hall in B02.01 and B05.01 | b1 draws it, b2 takes the same colours |
| time stop, B05.02 | grey (`fade` .8) but the detective, the phone, the bank and the thread | `free: 1` |
| closed cafe, B07.02 | blue night, one lamp, chairs turned over | `cafe({mood: 'night'})` |
| Paris | clear day, terrace, warm stone | b4 |
| next morning, B09.02 | exactly the light of the hook | `sets/cafe.mjs` |

**Money, same in the whole film**: the sale is $100; Theo gets $97.64; the missing corner is $2.36, yellow, lower left of the bill (`sets/money.mjs`). First time and each new use: "US average, Visa and Mastercard credit cards, 2025". Visa about 14 cents, the box about 20 to 40 cents (our estimate), Maya's bank about $1.80, Apple 15 cents paid by the bank, not by Theo. Names, sources and answers of companies: same size of label for both sides.
**Periods**: a card of 1958 has no modern logo (`cardFace('')`); the name Visa appears in 1976 (`cardFace('visa76')`).
