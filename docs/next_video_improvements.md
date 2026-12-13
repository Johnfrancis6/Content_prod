# Improvements for video 002 not yet in the system

Franco's request, 2026-12-08 (D-83). Source: audit session 11 (`docs/audit/L1`–`L5`, `L3b`, `L3c`).
**Reduced 2026-12-08 (session 12, lot U7):** every other item of the D-83 list is now in the system (stage cards, bible, validators, Remotion, channel kit) after lots U1–U6; the trace is in `docs/upgrade/U7.md` item 3. Every session of video 002 reads this file after its stage card and says, in its summary to Franco, which items it applied. These are **working defaults for 002 (assumed)**, to be checked against the result; none touches an earlier Franco decision.

## Stage 03 Plan (block B)
- [ ] **Real map outlines** when a map is shown (no invented coastline or border). (L3c)

## Stage 06 Animatic and stage 08 Picture (blocks C–D)
- [ ] **No empty set longer than 1.5 s**: each shot has a moving subject or a changing figure. Not computed yet (would need a per-shot motion measure on the render). (L3 F2.3)

## Stage 09 Sound and mix (block D)
- [x] **Music cut just before a shock**; reuse the build → hard stop device (001 S11, 9:07). (L3b SD5; L3c) — applied on 002 (2026-12-13): M5 hard stop 0.2 s before the tickers turn red, M3 before the walk-out, M7 at the answer (`06_sound/mix_rules.json`).
- [ ] **A mix that breathes**: beds dip and swell around silence beats; target loudness range LRA ≈ 4–6 LU (assumed, to validate on 002; measure with `ffmpeg -af ebur128`). (L3 F5.1) — measured on 002 (2026-12-13): mix 2.4 LU = the locked voice stem alone (2.4 LU), so the 4–6 LU target is out of reach for the mix with this voice; music now ducks 8 dB under speech and rises in pauses. Open: judge by ear at G3.

## Stage 10 Packaging (block E)
- [ ] **Test & compare**: Franco checks whether « Advanced features » is enabled on the channel (Studio > Settings > Channel > Feature eligibility); if yes, test 2 thumbnails (card 10 already records `test_compare.available`). (L4 F1.6)

## Keep (what worked on 001)
Drawing line and cast consistency; lip-sync; the **Bet ledger** and its stamp; amber figures; Lamp ↔ Daylight act switch; facts traced to documents (our difference from competitors, L3c); clearance at publish.

## Résumé pour Franco (FR)
Presque toute la liste D-83 est maintenant dans le système (cartes, bible, outils, kit sonore). Il reste cinq réglages à essayer sur la vidéo 002 : de vraies cartes géographiques, pas de décor vide plus d'1,5 s, la musique coupée juste avant un choc, un mix qui respire autour des silences, et — de ton côté — vérifier si « Test & compare » est disponible dans Studio.
