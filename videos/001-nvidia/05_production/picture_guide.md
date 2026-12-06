# Image verrouillée — 001-nvidia (guide de visionnage V3a pour Franco)

Session 08, 2026-12-06. Image en 1080p30 sur la voix verrouillée (script v6, 686,9 s, D-66). Décors codés et rig v2 (D-64), sans fonds Gemini, sans bruitages ni musique (ils viennent à l'étape 09, avec vous, D-63).

- **Regarder** : la vidéo envoyée dans la conversation, aussi sur Drive `WhoseDime/videos/001-nvidia/renders/picture_lock.mp4` (parties dans `renders/blocks/`).
- **Votre note (PI6)** : de 1 à 5, qualité et cohérence de l'image : style, personnages fidèles, chiffres et documents lisibles du premier coup. Seuil : 4/5.

## Ce qui a changé depuis le story reel v2
| # | Minutage | Plan | Changement |
|---|---|---|---|
| 1 | **0:06** et 2:30–3:00 | SH01.01.03, SH04.02.03-04 | Le prospectus de 1999 montre **sa vraie phrase** (« The Company incurred losses… »), avec titre, éditeur (SEC EDGAR) et paragraphe ; le surligneur suit la voix. Avant : des lignes grises simulées. |
| 2 | **5:35–6:10** | SH07.03.01-02 | Même chose pour le 8-K de juillet 2008 (la provision de 150 à 200 M$). |
| 3 | **6:25** | SH08.02.04 | L'article d'AlexNet (NeurIPS 2012) : « five to six days on two NVIDIA GTX 580 ». |
| 4 | **7:02–7:20** | SH09.02.02-04 | Le communiqué de la SEC (crypto-minage) et le 10-Q (le procès des investisseurs). |
| 5 | **9:07** | SH11.03.01 | **« Neuf mois avant »** : la courbe revient en arrière ; ce qui suit janvier 2025 s'efface en pointillés, un repère « January 2025 » se pose sur l'exercice 2025. Lumière froide. |
| 6 | **9:12–9:26** | SH11.03.02, SH12.01.01-02 | Les compteurs (593 et 589 milliards) sont placés dans le coin vide, ils ne cachent plus les étiquettes de la courbe. |
| 7 | **9:26–9:50** | SH12.02.01-02 | Le 8-K de 2022 (licence d'export) et le 10-K 2026 (charge H20) en vraies phrases. |
| 8 | **10:00–10:19** | SH12.04.01-02 | La phrase du 10-K (« 22 % … 14 % ») puis les trois barres ; les valeurs viennent des faits (F053, **F082** nouveau pour le 14 %, F011) ; la source est écrite sous les barres. |
| 9 | **1:45** et **4:37** | SH03.02.02, SH06.03.03 | Cadrage remonté de 15 px : les hanches de CH03 ne sont plus coupées par le bas de l'image. |

## Mesures (automatiques)
| | Résultat | Seuil |
|---|---|---|
| PI1 chiffres liés à un fait | 100 % (aussi dans les compteurs, barres et courbes des scènes) | 100 % |
| PI2 intention de caméra | 137 plans sur 137 avec une raison ; 22 chiffres forts, tenue la plus courte 0,86 s | 100 % ; ≥ 0,8 s |
| PI3 documents montrés avec leur source | 8 plans | ≥ 3 |
| FR1 cadrage | 0 échec sur 1 366 contrôles | 0 |
| MO1 vitesse des gestes | 20 petits dépassements, tous ≤ 1,35 × la limite (mains et têtes, liste dans `reports/motion.json`) | non bloquant tant que vous n'avez pas calibré |
| PI5 temps de rendu | **10 min 51 s** (651 s pour 686,9 s, 4 CPU, mesuré) | ≤ 1 h |

## À regarder en particulier
1. **Les pages de documents** (0:06, 5:35, 6:25, 7:02, 9:26, 10:00) : lisibles en 1080p ? La police est Inter (déjà sous licence) ; une police à empattements, plus « document officiel », demanderait un nouveau paquet.
2. **Le retour en arrière de la courbe** (9:07) : se comprend-il sans explication ?
3. **Les 20 gestes un peu rapides** : par exemple CH11 à 2:19 (main, 1,35 ×) et les commissaires à 7:45 : faut-il les ralentir ?

## Ce qui reste provisoire
Décors codés (pas de fonds Gemini, D-64), pas de bruitages ni de musique (étape 09), bras levés un peu fins dans la salle d'audience.
