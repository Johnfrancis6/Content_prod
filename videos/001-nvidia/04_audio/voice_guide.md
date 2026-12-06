# Voix finale — 001-nvidia, script v6 (guide d'écoute V2 pour Franco)

> **Mise à jour 2026-12-06 (D-65)** : note de Franco **3/5** ; oui aux deux reformulations. Script v6 : « So that's it. **No more** building what we like. » (3:50,8) et « Bet two, scored: **a win**. » (5:00,3), refaites et entendues justes (VO1 149/149). Durée 686,9 s. Le tableau ci-dessous reste celui de la première écoute.

Voix finale : clones Qwen3-TTS des 8 échantillons ElevenLabs du registre des licences, faits ici, sur le CPU du conteneur (session 07, 2026-12-06). Après votre verdict (V2), l'audio est **verrouillé**.

- **Écouter** : le MP3 envoyé dans la conversation (`voice_001-nvidia_v2.mp3`, 160 kbit/s). Aussi sur Drive : `WhoseDime/videos/001-nvidia/audio/voice.mp3` (et `voice.wav`, blocs dans `audio/blocks/`, répliques dans `audio/lines/`).
- **Durée mesurée : 11 min 27 s (687,1 s)**, contre 688,6 s pour la lecture à la table. Le story reel v2 reste calé : ses 137 plans ont été recalculés sur la nouvelle voix, sans nouveau rendu.
- **Ce qui a changé depuis la lecture à la table** : les chiffres sont dits en toutes lettres dans le texte envoyé à la voix (« two hundred fifteen point nine billion dollars », « a two hundred million dollar advance ») ; chaque réplique a eu 2 ou 3 prises (graines différentes) ; on garde celle que Whisper entend le mieux, puis celle dont la hauteur est la plus proche de l'échantillon ; chaque bloc est à −16 LUFS.

## Mesures (automatiques)
| | Résultat | Seuil |
|---|---|---|
| VO1 texte exact (Whisper) | 148 répliques sur 149 | ≤ 3 % d'erreur par réplique |
| VO2 volume par bloc | 38 blocs sur 38 entre −16,4 et −16,0 LUFS | −16 ± 1 |
| VO3 répliques refaites | 6 sur 149 (4 %) | ≤ 10 % |
| VO5 calcul | 3 h 06 de CPU pour 378 prises (≈ 7× le temps réel) | ≤ 4 h |
| Hauteur des voix (médiane / échantillon) | narrateur 1,01 · CH01 0,98 · **CH02 1,04** (1,29 avant) · CH03 1,01 · CH04 1,01 · CH05 0,98 · CH11 1,05 · **CH17 0,98** | ≈ 0,8–1,25 |

## À écouter d'abord (répliques signalées)
| # | Minutage | Réplique | Pourquoi |
|---|---|---|---|
| 1 | **3:50,8** (CH11) | « So that's it. We **stop** building what we like. » | Les 7 prises sont entendues « stop**ped** » par Whisper : le *p* de *stop* se colle au *b* de *building*. Si vous entendez aussi « stopped », je propose de réécrire : « So that's it. **No more** building what we like. » (votre accord est nécessaire, le script est verrouillé). |
| 2 | **5:00,6** (narrateur) | « Bet two, scored: **won**. » | N0061 : « won » s'entend « one » (Whisper écrit « Bet 2 scored 1 »). Aucune prise ne peut régler un homophone. Proposition : « Bet two, scored: **a win**. » (même construction que « Bet one, scored: lost. »). |
| 3 | **4:47,6** (CH02) | « I'll be back for the next one. » | Dite très vite (5,7 mots/s ; aucune des 3 prises n'est plus lente). Est-ce trop rapide ? |
| 4 | **0:48,9** (narrateur) | « Not the start you'd expect. » | Rapide (4,8 mots/s) ; une des prises coupait la fin du mot, celle retenue est entière. |
| 5 | **0:04,9** et **6:01,6** (narrateur) | « That company was Nvidia. » · « So who was this expensive feature for? » | Voix plus aiguë que d'habitude (1,37 et 1,26 × l'échantillon) : est-ce gênant ? |

## Points ouverts de la lecture à la table (réglés ou à confirmer)
| Point | Minutage | État |
|---|---|---|
| **L04.01.02** CH11 « Who's still **writing** for our chip? » | 2:17,2 | Réglé : Whisper entend bien « writing » (prise de la graine 1239, après 6 essais). |
| **L09.01.01** CH02 « All the same **model**. » | 6:50,7 | Réglé : Whisper entend « model ». |
| **CH02 et CH17 trop aiguës** | 4:40 – 4:49, 5:23 – 5:34, 6:50 – 6:59 | Mesuré : CH02 passe de 1,29 à 1,04 × son échantillon, CH17 de 1,02 (une prise à 1,38) à 0,98 (0,94 – 1,05). Les nouvelles graines ont suffi, sans changer d'échantillon de référence (essai avec des morceaux plus graves de l'échantillon : plus irrégulier, non retenu). À juger à l'oreille. |
| Chiffres et noms | 0:15,4 ($215.9 billion), 5:40 – 5:58 (les 4 montants de S07), noms du lexique | Tous entendus correctement par Whisper. |

## Repères par section
S01 0:00 · S02 0:36,6 · S03 1:23,5 · S04 2:15,7 · S05 3:11,2 · S06 4:07,0 · S07 5:06,9 · S08 6:04,2 · S09 6:50,7 · S10 7:25,7 · S11 8:26,3 · S12 9:17,3 · S13 10:19,2 → fin 11:27,1.

## Ce que j'attends de vous (V2)
1. Une note de 1 à 5 et une phrase (VO4 : ton juste, pas d'artefact audible ; ≤ 5 répliques signalées).
2. Oui ou non aux deux reformulations (#1 et #2). Si oui : je refais ces 2 répliques (≈ 2 min) et je mets le script à jour (v6).
3. Les répliques à refaire, s'il y en a (minutage suffit).

Comment c'est fait : `system/sound/qwen_takes.py --spoken-numbers` (prises), `final_voice.py check` (Whisper, hauteur), `final_voice.py assemble` (choix, blocs, mots-clés), enregistrés dans `04_audio/lines.json` et `blocks.json`.
