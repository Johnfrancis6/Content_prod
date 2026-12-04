# Phase 2 — Incohérences entre les briefs (2026-12-04)

Abréviations : **M** = brief de mission (session d'architecture), **R** = recherche, **Sc** = script, **So** = son, **P** = production, **Inv** = inventaire de l'ancien dépôt.
Niveaux : 🔴 bloquant (empêche de construire ou de publier) · 🟠 important (casse un passage de relais ou crée un risque réel) · 🟡 mineur.
Les solutions viennent en phase 3. Ce document se limite à constater.

---

## 0. Vérifications faites dans l'environnement et sur le web

| Élément | Ce que disent les briefs | Constaté le 2026-12-04 | Méthode |
|---|---|---|---|
| Images Gemini par API (`gemini-3.1-flash-image`, `gemini-2.5-flash-image`) | M : « accessibles via l'API Gemini déjà connectée » | Les modèles sont listés, mais chaque appel renvoie **429 RESOURCE_EXHAUSTED** (quota gratuit à 0). P le disait déjà. | Un appel `generateContent` par modèle |
| Musique Lyria (`lyria-3-clip-preview`, `lyria-3.5`) | M : « la musique Lyria » | **429 RESOURCE_EXHAUSTED** : inutilisable avec la clé actuelle | Un appel par modèle |
| Voix de synthèse Gemini (`gemini-3.8-flash-tts`) | M | **Fonctionne** (200, renvoie un WAV) | Un appel |
| SEC EDGAR : XBRL `companyfacts`, recherche plein texte | R : non vérifié | **Accessible** (200, avec un User-Agent déclaré) | curl |
| FRED | R : non vérifié | Le CSV public est **accessible** ; l'API demande une clé (400 sans clé) | curl |
| Taux de change BCE, CourtListener | R | **Accessibles** (200) | curl |
| archive.org | R | La consultation fonctionne (200) ; l'archivage d'une page (Save Page Now) **ne répond pas** depuis le conteneur | curl |
| Qwen3-TTS 1.7B Base | Sc, So | Le modèle est publié sur Hugging Face. Le clonage ICL (audio de référence + `ref_text`) est documenté. La direction du jeu par instructions n'existe que pour CustomVoice et VoiceDesign. Le circuit « VoiceDesign puis clonage par Base » est documenté. | README GitHub, fiches de modèles, recherche web |
| Alignement forcé | P : « WhisperX non vérifié » ; So : Whisper medium | **Qwen3-ForcedAligner-0.6B** existe : minutage au mot, anglais, segments de 5 min au plus. Pas encore testé. | Fiche Hugging Face, rapport technique Qwen3-ASR |
| ElevenLabs v4 | Sc, So : « ElevenLabs v4 » | Le modèle existe (sorti le 28/09/2026). Selon des sources secondaires concordantes, l'**offre gratuite interdit l'usage commercial**, exige une attribution, et aucune licence n'est rétroactive. Les conditions officielles restent à lire. | Recherche web |
| Licence Remotion | P : non vérifié | **Gratuite** pour un particulier ou une structure de 3 personnes au plus, usage commercial compris | LICENSE.md et FAQ officielle |
| Images de l'application Gemini, offre gratuite | — | L'invisible SynthID est toujours présent. Le filigrane visible (l'étincelle) est présent par défaut ; une option pour le masquer est signalée depuis août 2026 mais n'est **pas confirmée** par Google. | Recherche web |
| Politique YouTube | tous | Lecture de la page officielle 1311392 (détail au §F) | Page d'aide officielle |
| PyTorch dans le conteneur | — | Absent (pas de GPU) : tout ce qui demande un GPU passe par Colab | test `import torch` |
| **Non testés** | | Connecteur Drive pour de gros fichiers binaires, Qwen 1.7B sur un T4 gratuit, Seed-VC, prédicteur MOS, Rhubarb, OCR, rendu d'une vidéo de 12 min | |

---

## A. Passages de relais (formats, champs, identifiants, syntaxe, unités)

### 🔴 A1 — Trois documents se disent « source unique » de la description des scènes
- Sc : « **One source-of-truth file per script**, split into segments » + scènes avec intention dramatique.
- So : « **Section sheet (single source for every stage)** » avec les blocs Scene, Characters, Events, Sounds, Music, Sources ; « The sheet must be precise enough to generate images and animations without guessing. »
- P : « who owns the scene file (writer or production) » ; découpage et caméra « decided at breakdown ».
- R : `chronologie.json`, `flux-argent.json`.

Trois agents écrivent chacun la description d'une même scène, sous trois découpages différents : segment `S03.04`, section, scène. Personne ne sait quel fichier fait foi quand ils divergent.

### 🔴 A2 — La syntaxe des annotations n'est pas la même partout
- P attend des balises dans le texte : `[FLOW: fund → target, $3B]`, `[DOC: 10-K p.47 highlighted]`.
- M cite `[FLUX: …]`, `[SFX: …]`, `[PAUSE]`.
- Sc n'utilise aucune balise dans le texte : « a one-line visual intent » par segment, et souligne que `[EMPHASIS]` ou `[PAUSE]` « will not be read by the model ».
- So : un champ « pauses » dans les répliques, et des événements « anchored to a word or an animation ».
- Inv : l'ancien système n'avait que `[^Fnn]`.

De plus, `[FLOW: …, $3B]` écrit un montant en dur, alors que R exige que les flux « reference fact IDs instead of hard-coded numbers ».

### 🟠 A3 — Le format des identifiants de faits et de rumeurs n'est pas fixé
- R : `faits.json` avec quatre types (fact/estimate/allegation/opinion) ; `couleur.json` avec des niveaux A à D ; « every script claim cites a fact/color ID ». Le format de l'identifiant d'une rumeur n'est pas défini.
- Sc : `[F12]` ; fiche attendue avec « exact quote, source, date, unit or currency, confidence level, and a "disputed" flag ».
- Inv : `[^F07]`.
- So : « impact on facts: none / reworded / to check ».

Les champs que Sc attend (niveau de confiance, indicateur « disputed ») ne correspondent pas à ceux que R produit (types, « contested », niveaux de couleur). Et une rumeur n'a pas d'identifiant citable.

### 🟠 A4 — Personne ne fixe l'unité du minutage
- So : « word-level timestamps ».
- P : « word timings » et « phoneme timings from sound ».
- Inv : secondes, mot par mot.
- Remotion compte en images (frames).

Aucun brief ne précise l'unité (secondes ou images), la cadence (30 i/s ?), ni si le minutage est relatif au segment ou à la vidéo entière. Les phonèmes demandés par P ne figurent pas dans les livrables de So.

### 🟡 A5 — Les noms de tons ne sont pas identiques
- Sc : « calm, tension, irony, **revelation**, hook, question ».
- So : « calm, tension, irony, **reveal**, hook, question ».

C'est le type d'écart qui casse un script de sélection de clips de référence.

### 🟡 A6 — Les noms de fichiers sont en français
- R : `faits.json`, `couleur.json`, `01_recherche/`, `a-valider.md`.
- P : « Write files in English ».
- Les contenus de la chaîne sont en anglais.

---

## B. Trous et doublons

### 🟠 B1 — Deux agents préparent le texte pour la voix
- Sc : « The writer never spells numbers out… A deterministic script, not an LLM, produces the voice version (numbers in words, pronunciation lexicon). »
- So : « numbers written in words ("four point two billion") » ; « acronyms listed in a pronunciation dictionary » ; le son possède le « pronunciation dictionary » dans sa skill.

Il y a deux lexiques de prononciation, et deux endroits où les nombres sont écrits en lettres.

### 🟠 B2 — Les faits sont vérifiés plusieurs fois, sans que l'ordre soit fixé
- R : contrôle final « After the script and after editing ».
- Sc : « Then Franco validates, then facts are re-checked. »
- So : 4. approbation humaine → « 5. Fact check ».
- P : « 6. Second fact-check, QC, publishing ».
- M : « une seconde vérification des faits en fin de chaîne ».

Problème d'ordre : Franco validerait le script **avant** la vérification des faits. Une erreur trouvée ensuite rouvrirait un script déjà validé et déjà mis en voix.

### 🟠 B3 — Deux prévisualisations font le même travail
- Sc : « Visual preview before script validation… boardomatic… The script stage owns producing this preview », avec la distribution, les visuels prévus, le minutage estimé et des **échantillons audio**.
- P : « animatic on the real VO (cheap, low-res)… No final asset before the animatic is approved. »

Le boardomatic de Sc a besoin de pièces visuelles qui appartiennent à P (bibliothèque, charte) et de voix qui appartiennent à So. L'animatique de P refait le même travail sur la vraie voix. On a donc deux aperçus, construits par deux agents, avec deux validations.

### 🟠 B4 — Personne n'est chargé des Shorts
- Sc : le plan liste « the planned Shorts ».
- So : « Who cuts Shorts and owns their audio rules » (question ouverte).
- P : livre du 9:16 ; « Shorts strategy (recompose vs crop; muted viewing) » (question ouverte).
- M : « Qui découpe les Shorts ? »

### 🟠 B5 — Personne n'est chargé des sous-titres
- P donne des règles (« ≤ 17 characters/s… about 42 characters/line ») et sépare « bubbles » et « subtitles ».
- So : les répliques sont lues par « Voice, subtitles ».

Aucun agent ne produit le `.srt` pour YouTube ni les sous-titres incrustés des Shorts.

### 🟠 B6 — Il n'y a pas d'agent de publication, et l'ancienne pratique de caricature persiste
- M : publication et miniature « pas encore attribuées ».
- R : `description-sources.txt`.
- Sc : « The hook… matches the title and thumbnail ».
- Inv (`04_publication.md` de l'ancienne vidéo 1) : « a cartoon caricature of Uber's former chief executive cutting a giant price tag » ; la décision D12 autorisait la caricature nommée sur les miniatures.
- Sc et So : « no imitation or caricature of real people ».

Personne ne reprend cette tâche, et l'ancienne règle de miniature contredit la nouvelle.

### 🟠 B7 — La revue juridique ne couvre que la diffamation
- R, étape 6 : « allegations about real (especially living) people ».
- So : un registre des licences pour les sons et la musique.

Personne ne couvre :
- les logos et marques ;
- les captures d'articles de presse protégés (P : « real source documents highlighted on screen ») ;
- les conditions d'usage des images générées avec Gemini ;
- les droits sur les voix (voir F2).

### 🟠 B8 — Deux agents conçoivent les personnages
- So : « Identity card per character… a sound motif… **a visual cue** ».
- Sc : marionnettes vectorielles articulées (« articulated body, gaze, eyebrows and mouth, inverse kinematics »).
- P : « same characters » ; « lip-sync from sounds with 6–9 mouth shapes ».
- Franco (phase 0) : « personnages en sticker ».

Le son, le script et la production définissent chacun une partie du personnage, avec trois styles visuels différents.

### 🟡 B9 — Le guide du narrateur a deux auteurs
- Sc : « Narrator guide built by ear… a "never says" list ».
- So : « narration guide » dans la skill son.

---

## C. Ordre des étapes

### 🟠 C1 — On ne sait pas quand se font les bruitages et le mixage
- P : « 3. Sound pass 1 → voice-over… 4. Production… 5. Sound pass 2 → effects, music, mix **on the locked picture** ».
- So : « Voice generation… Then, **in parallel**: images and animations / effects and mix » ; « sounds are triggered in Remotion… **Remotion exports the stems** » ; question ouverte n° 3 : « Who builds the audio layer in Remotion ».

Pour P, le son vient après l'image verrouillée. Pour So, il avance en parallèle et se déclenche à l'intérieur du rendu Remotion. Le passage de relais n'est pas le même dans les deux cas.

### 🟠 C2 — La voix est générée avant la validation du script, puis à nouveau après
- Sc : la validation du script se fait « by ear on a quick render of the key sections », avec des « audio samples » dans la prévisualisation.
- So : la génération complète vient après le contrôle des faits.

Une première voix est donc générée sur Colab, que Franco lance à la main, avant la validation du script, puis une seconde après. Le coût en temps n'est prévu nulle part.

### 🟡 C3 — Les langues
- M, R et P prévoient l'anglais et le français.
- Franco a décidé l'anglais seul au lancement.
- So exclut déjà le français.

Seule question qui reste : quels champs doivent dès maintenant pouvoir être traduits plus tard ? Ce sont les textes à l'écran et les bulles, pour lesquels P mentionne déjà « French overflow checks ».

---

## D. Hypothèses contradictoires

### 🔴 D1 — Le narrateur : la voix de Franco ou une voix générée ?
- M : « Voix : **la voix clonée de l'utilisateur** ».
- R : « Voice: **the owner's cloned voice** ».
- P : « narrated with **Franco's cloned voice** ».
- Sc : « Voices: **fully generated**. One fixed narrator ».
- So : « Narrator: one fixed **generated voice** ».

Ce choix commande toute la chaîne voix (références, droits, politique YouTube : voir F1 et F2).

### 🟠 D2 — Une structure narrative fixe s'oppose au principe de variété
- So, fiche de section : « Role (**hook, context, rise, turning point, fall, conclusion**) » ; accroche « four beats in 20–40 s: everyday situation, twist, promise, stakes ».
- Sc : « **Variety without a template catalogue.** The structure comes from the story's own tension ».
- Inv : « Plan en 6 temps ».
- Franco (phase 0) : « script monotone, des styles de hook fixes ».

Le son fige une structure en 6 temps et une accroche en 4 temps, ce que Sc et Franco veulent précisément éviter.

### 🟠 D3 — La part de dialogue n'est pas tranchée
- Sc : « 70 % narration and 30 % dialogue… The brainstorm suggested 15 to 25 % of running time instead… Not decided. »
- So, grille de notation : « the balance is roughly 70% narration, 30% dialogue ».

Ce choix fixe le nombre de voix à créer.

### 🟠 D4 — Trois styles visuels sont en concurrence
- P : « engraving ink on cream paper, navy ink… red reserved for money ».
- Sc : marionnettes vectorielles articulées, avec un prototype privé.
- Franco : nouvelle charte, personnages en sticker.
- M : le prototype crème et marine vient de l'ancienne palette D28.

### 🟠 D5 — Le verrouillage des éléments suppose une génération par API
- P : « Generated assets are created once, approved, then locked (**file, prompt, model, seed**, references, hash) ».
- Franco : les images sont générées **à la main** dans l'application Gemini.

L'application ne donne pas la graine (seed), et peut apposer le filigrane visible de l'offre gratuite. Il faut un autre mode de verrouillage, et une étape de dépôt et de rangement.

### 🟠 D6 — La musique n'a pas de source
- M : « la musique Lyria ». Constaté : 429, inutilisable.
- So : « Music style: not chosen yet » ; « All other tools must cost nothing ».
- Budget : 0 €.

Il n'y a aucune source de musique gratuite et autorisée pour un usage commercial.

### 🟡 D7 — Des réglages repris de Zehon
- Sc : « Sentence length: 8 to 18 words… Measured on the French channel Zehon » ; « Cap on numbers: around 40… taken from Zehon ».

Ces valeurs viennent d'une autre chaîne, d'une autre langue et d'une autre voix.

### 🟡 D8 — Où vivent les données d'une vidéo ?
- R : « **Storage: Google Drive** for all files and information of each video ».
- P : « Pipeline state lives in files **in the repository** (and Drive for heavy renders) ».
- So : l'audio lourd dans `Whose Dime/sound/` sur Drive, le code dans `sound/`.
- Inv : la signature par hash cassée par l'éditeur Drive.

Le classement est 🟡 sur le principe, mais il devient 🟠 si le connecteur Drive ne sait pas transférer de gros binaires (voir E1).

### 🟠 D9 — Nombre et place des validations humaines
| Source | Validations demandées |
|---|---|
| Franco (phase 0) | script, audio, production |
| M | sujet et angle, script verrouillé, premier montage |
| R | 5 à 10 faits sensibles, avec l'extrait surligné |
| Sc | le plan ; le script après la boucle avec le son (à l'oreille et à l'œil) |
| So | le script final ; **les voix choisies** |
| P | à définir (question ouverte) |

Mises bout à bout, cela fait jusqu'à 7 validations par vidéo. À raison de 2 vidéos par semaine, c'est le principal goulot du système.

---

## E. Outils annoncés mais non vérifiés, ou incompatibles avec l'environnement

### 🟠 E1 — Le connecteur Drive face aux gros fichiers
- Envoyer un fichier depuis le conteneur vers Drive semble possible : `create_file` accepte une référence à un fichier local.
- Lire un fichier Drive depuis le conteneur renvoie du **base64 dans la conversation**. C'est impraticable pour des WAV ou des images en nombre.
- Colab, lui, monte Drive directement.

C'est le maillon le moins prouvé entre Claude Code, Colab et Franco (qui dépose ses images). So le signale déjà.

### 🟠 E2 — Le moteur de voix n'est pas encore validé
- Qwen3-TTS 1.7B sur un T4 gratuit : non testé.
- Naturel sans réentraînement : non mesuré. L'ancienne vidéo 1 a été jugée « monotone ».
- Contrôle du ton dans Base : la doc confirme qu'il passe **seulement** par le choix du clip de référence (Sc avait raison).
- Seed-VC, prédicteur MOS : non testés.

### 🟠 E3 — Le temps de rendu d'une vidéo de 12 min
- Mesuré : 8 s de scène en 57 s, et 11 s en 26 s, sur 4 CPU.
- Une extrapolation grossière donne 0,5 à 1,5 h de rendu par vidéo de 12 min, dans un conteneur temporaire, à 2 vidéos par semaine.

Non mesuré sur une vidéo complète.

### 🟡 E4 — Les outils de minutage
- So : Whisper medium sur processeur, qui retranscrit.
- P : WhisperX (non vérifié).
- Le texte exact étant connu, un **alignement forcé** suffit. Qwen3-ForcedAligner existe ; il reste à le tester.

### 🟡 E5 — Points de détail sur les sources de R
- FRED en API demande une clé ; le CSV public suffit.
- L'archivage automatique sur archive.org ne répond pas depuis le conteneur.

### 🟡 E6 — Les outils propres à la production
Rhubarb (synchronisation des lèvres), OCR et juge artistique ne sont pas testés. Avec des personnages en sticker, Rhubarb n'est peut-être plus nécessaire.

---

## F. Risques liés à la politique YouTube et risques juridiques

Page officielle lue : support.google.com/youtube/answer/1311392 et 14328491.

### 🔴 F1 — Un narrateur IA qui parle de finance
La page officielle range parmi les contenus **non monétisables** : « AI-generated podcast hosts offering **financial guidance**, investment tips » (section « AI Personas Related to Sensitive Topics »). M l'interdit aussi : « pas de persona IA d'expert financier ».

Whose Dime raconte et ne conseille pas, mais un narrateur généré, qui ne serait pas la voix de Franco, sur un sujet financier, se rapproche de la zone visée. À l'inverse, la page « disclosure » classe « **Cloning one's own voice** to create voice overs » comme une retouche mineure, sans déclaration obligatoire.

Ce point est lié à D1.

### 🔴 F2 — Les droits sur les voix
- So : la création des voix se fait dans ElevenLabs v4.
- Budget : 0 €.
- Selon les sources consultées, l'offre gratuite interdit l'usage commercial et aucune licence n'est rétroactive.
- Inv : « La voix ElevenLabs a été faite sur le plan gratuit, dont l'usage est non commercial (risque D23) ».

Une voix dérivée d'échantillons sous licence non commerciale, sur une chaîne monétisée, constitue un risque juridique. Les conditions officielles d'ElevenLabs restent à lire.

### 🟠 F3 — Une variété déclarée mais pas mesurée partout
La page officielle refuse ce qui « looks like it's made with a template » et les chaînes dont le contenu « feels interchangeable from video to video ». Elle précise que l'évaluation porte sur la **chaîne entière** (thème, vidéos les plus vues et les plus récentes, titres, miniatures, description, page « À propos »).

Points concernés :
- Sc (fichier d'empreinte) et P (« Variety must be measured ») mesurent la variété.
- So fige une structure en 6 temps et une accroche en 4 temps (D2).
- Les miniatures, les titres et l'intro ne sont couverts par aucune mesure de variété (B6).

### 🟠 F4 — La diffamation est couverte, la propriété intellectuelle non
Voir B7. S'y ajoute la règle « Making it appear as if someone gave advice that they did not actually give » : les scènes reconstituées avec des archétypes doivent rester clairement fictives et signalées (Sc et So le prévoient).

### 🟡 F5 — Déclaration du contenu généré
La déclaration est obligatoire seulement pour un contenu réaliste, et pour une musique générée qui est au premier plan. Les personnages en sticker ne sont pas réalistes. Une voix clonée qui n'est pas celle du créateur n'est **pas traitée** par la page. Il faut fixer une règle dans la bible.

---

## Récapitulatif

| Niveau | Problèmes |
|---|---|
| 🔴 Bloquant (5) | A1 source unique des scènes · A2 syntaxe des annotations · D1 voix du narrateur · F1 narrateur IA sur la finance · F2 droits sur les voix ElevenLabs |
| 🟠 Important (23) | A3 identifiants · A4 unité de temps · B1 préparation du texte pour la voix · B2 ordre des vérifications · B3 deux prévisualisations · B4 Shorts · B5 sous-titres · B6 publication et caricature · B7 juridique hors diffamation · B8 personnages · C1 bruitages : en parallèle ou après l'image ? · C2 deux passages de voix · D2 structure figée · D3 part de dialogue · D4 trois styles visuels · D5 verrouillage des images · D6 musique · D9 validations · E1 Drive · E2 moteur de voix · E3 temps de rendu · F3 variété non mesurée partout · F4 propriété intellectuelle |
| 🟡 Mineur | A5 · A6 · B9 · C3 · D7 · D8 · E4 · E5 · E6 · F5 |
