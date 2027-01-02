# Central hand-over, video 014 (2027-01-02, 08:40 UTC)
Franco asked for a fresh central session (« ouvre une  autre  session  plus freche avec les  elements necessaire  qui vas te remplacer. »). Read this after your card `docs/v4/sessions/0_central.md` and the top of `BOARD.md` ("Now" and the session table). Nothing else is needed to go on.

## Where 014 stands (film 601.86 s, 1920x1080, 30 pictures a second)
| Part | Times | State | Film on Drive |
|---|---|---|---|
| hook | 0 to 39.20 | approved (« Les deux sont validés »); v3b = new stall in the last 1.3 s, Franco told | `1TWW-pU5XZe9SW2z6m3A6i2KlJPqduJrL`, with its final sound |
| b02 merchant | to 91.49 | approved (« Marchand validé »); v4 = last page on b03's corrected picture | `14EQTRHZMy5tnaQCBbus31SJWmtXCW-EV` |
| b03 napkin, storm | to 199.26 | approved (« Je valide . »); v2 | `videos/014-uber-price/05_production/b03/014_b03_v2.mp4` |
| b04 one price, die | to 343.84 | approved (« Partie 4 validée »); v2; v3 = last page at the right size, accepted by Franco (« Prends les corrections »), in the film | `videos/014-uber-price/05_production/b04/014_b04_v3.mp4` |
| b06 coupon, switch | to 454.71 | approved by Franco (D-180), v2; last page rendered again on `b07/first.jpg` = v3 | `videos/014-uber-price/05_production/b06/` |
| b07 Sam, envelopes | to 521.45 | v1 accepted by central, goes into the film | `videos/014-uber-price/05_production/b07/014_b07_v1.mp4` |
| b08 the answer | to 601.86 | v2 in the film, chosen by Franco (« Prends les corrections ») | `videos/014-uber-price/05_production/b08/014_b08_v2.mp4` |

## Sessions (send_message, session_id)
b04 `session_01Cw13LfRScjAXxhd13b9UFa` · b06 `session_01Cw13LdJ4Kf4jEZtECdvdPe` · kit `session_01Cw13LfzvGjdaASEASVKTXm` (the only one that changes `system/cinema/*.mjs` outside the blocks' scenes, and `system/characters`) · sound `session_01Cw13Lf2BPrNFehKUh1B3GU` (waits for pass 2) · b02 `session_01Cw13LfB3wAz7UWJ8u4AJwg` and b03 `session_01Cw13LfrocWVwdhFrYEnDEb` (finished, only for a correction) · new central `session_01Cw13LcmiBge4wvWjer2JvX` · former central `session_01Cw13LeWzy6FZw3PFbHasDF` (closed, passes on what still reaches it).

## To do, in order
1. **b04 arrives**: look for these corrections: behind the wall we stand among the ten people, no row on a stage; the map is a living city at night; neighbours spread over steps and windows; labels at least 4 % of the height, two labels of 266.9 same size and together; no ladder of ten boxes for the 10 %; no price on the coloured route. Its last page (342.4) waits for `05_production/b06/first.jpg`. Then Franco.
2. **b06 blocking sheet**, then film. Points given: the 18 s with the two papers is a scene, not a document; the merchant's run gets its time; the rest 399.55 to 400.8 locked; both halves of the 2016 interview equal; "Uber says" on each line of the page.
3. **Open b07, then b08** (two blocks at a time, his choice): copy the prompt of b06 from its first message, with the script of the scenes. Parts are ready: `scenes/car_papers_sheet.mjs`. b07: time stop: freeze 470.07, "Stop." 470.87, speech ends 477.32, restart before 478.27; the eight notes fall in a bunch, insurance tray clearly fuller, **never countable** (the $20 and $12 are invented, no source gives the split); Sam warm, calculators in close view (`calcView`, `sideLabel`); his arm is short, objects stand close. b08: same street and frame as the opening; nine folders, only UBER named, stamp "A STUDY", "it accuses nobody"; end screen readable 1.2 s after the last word; last page or end as in the script.
4. **Sound pass 2**: delivered and mounted (`05_production/film/014_film_v1.mp4`), V4 approved (N0017); session `session_01Cw13LfQT6p61KPRbAsgHTV`: each block has an `actions.md`; hook mix is final; rules D-98 (recorded sounds only), D-176.
5. (Done 2027-01-02: assembly, V4, `00_PUBLISH/`, tokens measured in `docs/v4/revue_014_fr.md`, which replaces the report to the old session: waking it reloads its whole memory. Left: cleanup.) **Assembly, V4 (Franco), `00_PUBLISH/`, cleanup D-171**, then measure the tokens against D-177, then one short report to the session that opened the project, `session_01Cw13LgpC8SF1xeFpzDbfg2` (not `@parent`). Then stop: Franco runs a full review of the process (costs, system) before 015 tap to pay and 016 Google Maps (D-178). Their packaging is prepared meanwhile by a session he opens himself (`brief_packaging_015_016.md`); central does not touch it.
6. Franco, when he wants: channel name (he changes it himself), profile picture, banner, description. He has not answered on the YouTube thumbnail test F, A, C: agent's advice only.

## How central checks a film (about 5 min)
Fetch: `rclone backend copyid wddrive: <id> <file>` or `rclone copyto wddrive:<path> <file>`. Contact sheets at 2 pictures a second with the film's time written on them (ffmpeg `fps=2,scale=480:-1,drawtext,tile=5x8`), then 8 to 12 large pictures of doubtful moments. Found so far, look for them first: hands crossing a face or hair, hand without its arm, somebody cut by the edge, a row of people seen from the front, pale empty sets, labels too small, **money that moves against the facts**, a figure that no source gives, colours that change without a cause. Compare labels with the `wording` of `01_research/facts.json`. Sessions cannot hear or see motion, nor can central: say it, and ask Franco.

## With Franco
- French, simple, short. Waiting time in every message that leaves work running, marked as an estimate. One question at a time. Video sent with `SendUserFile`, from the scratchpad, 50 MB at most (re-encode above).
- D-177: write to him for something to watch, a decision, a delay that slips.
- His exact words go in `notes.json` (last one N0017), `BOARD.md`, `continuity.md`; never an approval he did not give.
- Nothing paid, no deletion of a film, voice or folder, no upload, no renaming of the channel without his explicit yes. No pull request. No subagents or scheduled tasks unless he asks. His email address and any key stay out of files and services.
