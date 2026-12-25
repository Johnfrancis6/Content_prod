# Animation style review with Franco (2026-12-25)

Asked by Franco (2026-12-25, coordination session): « je  veux que tu ouvre une scene pour  qu'on fasse une revue sur  le  style d'animations et si  possible modifier certains style de  design . Il peut me proposer un  plan d'audit .  de plus  les preview doivent prendre peut de ressources  et me permettre des trancher de la qualiter de  l'animation ». First user: 008-tesla-spacex (block C).

Status: plan approved (Franco, 2026-12-25: « OK pour le plan »). **Step 1: version C (D-125).** He also asked to save tokens: fewer versions, short texts. 006 and 007 are material only, not modified. Files on Drive: `MEDIA.md`.

## Findings (finals of 006 and 007)
Measured from `animatic.json` or the rendered finals; "seen" = read on frames.
1. **Objects and people slide like stickers** (seen): 006 9:16 the suitcase crosses the field alone, nobody carries it; 006 9:11 Nvidia glides in; 007 2:30 the BOB cards rise from the floor. Hands on objects (`reach`): 47 actors in 006, 5 in 007.
2. **Talks are line-ups** (seen): 007 10:31-10:37 four people in a row, facing us, arms down; the speaker is shown by a small hop. Scripted body lifts (≥ 10 px, all actors, repeats included): 264 in 006, 239 in 007.
3. **The framing hardly changes**: 007 261 of 283 shots are "wide", with a push-in on 280. 006: 133 wide, 120 medium, 14 close, 10 insert of 277.
4. **The sets he kept (D-113, D-114) were not used**: `src/v3/` loads no image; 006 and 007 have flat walls drawn in code. Sunburst with no place: 32 % of 007, 15 % of 006.
5. **Signs, dates and figures hang in the air** (seen): 007 10:32 PHILIPS, 006 9:14 SEPTEMBER 2025. `sign` + `day` elements: 64 in 006, 68 in 007.

Matches his words on 008 (N0016): scenes "trop mouvantes", the continuous movement should come from the camera, scenes as if filmed in a real studio, drawn; and N0017: moderate the dynamism, take time on talks and key scenes.
Conflict to tell him at the choice: D-112 (4) "faster, with gags", kept by D-114 on the agent's reading.

## Plan: four choices, then one test
| Step | Passage | One thing changes | He decides |
|---|---|---|---|
| 1 Movement | 006 9:11 (suitcase) | now / calm bodies + camera / same + object really carried | what moves |
| 2 Talks | 007 10:31 (Philips) | now / shot-reverse-shot, poses, hands | how characters act |
| 3 Sets | winner of step 1 or 2 | flat set / illustrated set (D1-D3 exist) | the set |
| 4 Text and figures | same | floating / inside the set | the text |
| 5 Test | 20-30 s, all choices together | | final OK, then cards and DECISIONS |
The drawing of the characters is not touched unless he asks.

## Preview method (measured 2026-12-25, 4 CPU)
One question = one passage of 5-10 s, 2-3 versions, 720p, 30 fps, one small file, plus one full-size still. `Final-006 --frames=16545-16784 --muted`: 8 s of video in 9.7 s at 540p and 10.7 s at 720p (`--scale=0.6666666666666666`; 0.66666 fails), bundling included, 0.8 MB. 720p is the default: hardly dearer than 540p. No paid service.

## Step 1, movement (shown 2026-12-25)
Code `system/remotion/src/review/Step1.tsx`, passage 006 9:11.5-9:19.1, three versions one after the other. A = final. B = no slide, hop or arm gesture; one continuous camera instead of a cut. C = B + Nvidia walks with the case, hands it over, Altman takes its weight.
Differences to know: in B and C the date sits 25 px higher; in C Altman stands 30 px further right, the case is smaller (260 × 160 instead of 300 × 200) so that it can be carried, and the source label is moved left. Render: about 12.5 s of computing per version at 720p (7.6 s of video; the first one 22.5 s). Recommended: C.

## Steps 2-4 together (Franco, 2026-12-25: « Tout regrouper »), kept 2026-12-25 (D-126: « je garde le dernier »)
Code `system/remotion/src/review/Step2.tsx` (`R2-A`, `R2-N`, frames 18936-19215), passage 007 10:31.2-10:40.5: final, then new version (D-125 movement, gestures, camera on who speaks; set D2; PHILIPS on the wall, bubbles near the speaker). D2 must be copied from Drive `channel/style/v2/D2.png` to `system/remotion/public/v3/review_D2.png` first. D2 is a modern lobby, a stand-in: not right for 1988.

## Result
Choices: D-125 (movement), D-126 (talks, sets, text); rules in `docs/v3/channel/animation.md`. Step 5 (20-30 s test) not made, to save tokens: proposed to Franco to use the first animated scene of 008 as the test.

## How objects appear (asked by Franco, 2026-12-25), version 1 kept (D-127: « 1 sort du sol »)
« une session pour l'apparition des objects . Souvent en narration les personnages peuvent  etre arreter et les immeubles apparaissent un a un .ON passe a cette etapes . S'il ya d'autre type de mouvement ou de details nesite pas a me faire signe »
Code `system/remotion/src/review/Step3.tsx` (`R3-1` rises from the ground, `R3-2` built floor by floor, `R3-3` drawn then coloured; frames 22062-22253), voice of 007 12:15.4: characters stopped, one building per word (Intel, TSMC, Samsung), camera pulls back, windows light up. The street is a stand-in. To tell him: D-122 (few pops) and D-125 (objects never travel alone) stay for the other scenes.

## Time passing (Franco, 2026-12-25: « Voir le temps qui passe »), version 2, the jump in years, kept (D-128: « le  2. »)
Code `system/remotion/src/review/Step4.tsx` (`R4`, frames 0-275): 0-4.6 s ellipsis (one day and one night in the same place, no voice), 4.6-9.2 s flash-forward 2010 to 2019 on the voice of 007 12:06.95 (year board, tree and seasons, building growing, phone advert rising). Stand-in street and dates; the growing building illustrates time, it is not a fact about ASML.

## Guests in front, main characters behind (Franco, 2026-12-25), kept (D-129: « Garder la scène de fête »)
« maintenant les secne  ou des  personnes parlent  ( les personnages lamda)  exple  lors  des fetes et d'autres personnes ( les personnages principaux en arriere plan) puis une leger  zoom et recadrage  sur les perso principaux »
Code `system/remotion/src/review/Step5.tsx` (`R5`, frames 24729-24998), voice of 007 13:44.3: two black-and-white guests gossip in front, ASML and Bob behind them, out of focus; on "And Bob" one zoom (x1.5) between the guests, the focus passes to the main characters. Set D2 dressed for the evening, a stand-in; the bubbles are the agent's lines.
