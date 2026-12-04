# Phase 3 — Solutions recommandées (2026-12-04)

Références : `phase2_incoherences.md` pour les problèmes, `DECISIONS.md` pour les choix de Franco (D-01 à D-16 ; mise à jour après D-13 à D-16), `bible.md` pour l'identité de la chaîne.
Règle : une seule solution recommandée par problème. Une alternative n'apparaît que lorsque le choix revient à Franco (signalé par ⚖️).

---

## 1. L'architecture révisée

### 1.1 Cinq agents au lieu de quatre

| # | Agent | Changement par rapport aux briefs | Pourquoi |
|---|---|---|---|
| 1 | **Recherche** | La contre-enquête devient une **passe indépendante** (une session séparée) et non un agent de plus. La revue juridique passe à l'agent 5. | Garder un agent centré sur les faits. Le juridique demande la vidéo finie (images, logos, musique), pas seulement les faits. |
| 2 | **Script** | Possède le fichier maître de la vidéo (§2). Intègre les propositions validées du son. Ne prépare plus le texte pour la voix. | Une seule plume dans le fichier maître évite les réécritures silencieuses. |
| 3 | **Son** | Passe 1 : adaptation à l'oral (propositions), distribution des rôles, génération par répliques regroupées en blocs. Passe 2 : bruitages, ambiances, musique et mixage **après** l'image (D-08). Ne possède plus de « fiche de section » séparée. | La fiche de section dupliquait le fichier maître. |
| 4 | **Production** | Découpage et caméra, lots de prompts pour Franco, animations Remotion, rendu et verrouillage de l'image, **liste horodatée des événements** remise au son. Construit aussi l'outil de prévisualisation (§4). | Les pièces visuelles lui appartiennent : c'est donc elle qui fabrique l'aperçu. |
| 5 | **Contrôle et publication** (nouveau) | Contrôle final des faits à l'écran et dans la description ; revue juridique (diffamation, logos, documents, images, voix, musique) ; politique YouTube ; mesure de la variété ; titre, miniature, description et sources, chapitres, sous-titres `.srt`. | Ces tâches n'avaient aucun propriétaire (B5, B6, B7, F3). Elles demandent toutes la vidéo finie et la base de faits, et se jouent au même moment, juste avant la mise en ligne. |

### 1.2 Trois validations humaines (D-04)

| Validation | Ce que Franco voit | Ce qu'elle remplace |
|---|---|---|
| **V1 — Script** (en deux temps dans la même session) | (a) le **plan**, construit avec l'agent script : structure, accroche, intro ; (b) le **script complet** sous une forme lisible, avec les faits sensibles surlignés et leur extrait de source, et la **prévisualisation** (§4) | La validation du plan (Sc), celle des 5 à 10 faits sensibles (R), celle du script verrouillé (M) |
| **V2 — Audio** | La voix complète, bloc par bloc, avec l'écoute des répliques qui ont posé problème | — (le casting des voix est validé à V1, avec le plan : D-15) |
| **V3 — Production** | Le montage image avec la voix, puis le mixage final | La validation de l'animatique (P) et celle du premier montage (M) |

Le sujet et l'angle sont des **entrées** fournies par Franco, pas une validation supplémentaire.

### 1.3 La chaîne

```
Franco : sujet + angle
  │
  ▼
[1 RECHERCHE] facts.json, sources, captures ── passe indépendante de contre-enquête
  │
  ▼
[2 SCRIPT] plan + casting (rôles → voix par le son, planches par la production) ⇄ Franco ── script.md ──► [3 SON passe 1] propositions d'oral + distribution
  │                         ◄── arbitrage par le script (2 tours au plus) ──┘
  │  contrôle automatique des faits (à chaque version)
  │  prévisualisation générée automatiquement (outil de la production)
  ▼
✋ V1 SCRIPT ── script verrouillé
  │
  ▼
[3 SON] génération par répliques → blocs horodatés (Colab, lancée par Franco)
  ▼
✋ V2 AUDIO
  │
  ▼
[4 PRODUCTION] découpage → lots de prompts → images de Franco → Remotion → rendu
  │                                  (pendant que Franco génère les images, la production anime les données)
  ▼
✋ V3 PRODUCTION (a) image verrouillée + events.json
  │
  ▼
[3 SON passe 2] bruitages, ambiances, musique, mixage final
  ▼
✋ V3 PRODUCTION (b) écoute du mixage final
  │
  ▼
[5 CONTRÔLE ET PUBLICATION] faits à l'écran, juridique, politique YouTube, variété, métadonnées, .srt
  ▼
Mise en ligne par Franco → corrections éventuelles → journal d'erreurs (enrichit les règles)
```

---

## 2. Les fichiers échangés (règle A1, A2, A3, A4)

### 2.1 Un fichier maître par vidéo, et un propriétaire par fichier

| Fichier | Propriétaire (seul à écrire) | Contenu |
|---|---|---|
| `facts.json` | Recherche | Faits `F001…`, couleur `C001…`, sources `SRC01…`, chronologie, flux d'argent (montants donnés par identifiant de fait) |
| `script.md` → `script.json` | Script | **Le fichier maître** : sections, blocs, répliques, intentions dramatiques, intentions visuelles et sonores, renvois aux faits |
| `ear_proposals.json` | Son | Propositions d'adaptation à l'oral, avec la décision du script |
| `cast.json` | Script (rôles), Son (voix), Production (look) — une section chacun | Le casting de la vidéo (D-15) : personnages, voix, planches |
| `audio/blocks.json` + WAV | Son | Début et fin de chaque bloc et de chaque réplique, en secondes ; heure des mots clés |
| `shots.json` | Production | Plans, caméra, éléments visuels par bloc |
| `assets.json` | Production | Registre des images (prompt, fichier, hash, validation) |
| `events.json` | Production | Événements de l'image verrouillée, horodatés, à l'usage du son |
| `mix.json` | Son | Bruitages, ambiances, musique, niveaux |
| `publish.json` | Contrôle et publication | Titre, miniature, description, sources, chapitres, déclaration IA |
| `fingerprint.json` | Contrôle et publication | L'empreinte de variété de la vidéo |

La « fiche de section » du brief son disparaît. Son contenu est réparti :
- l'histoire, la scène et les personnages vont dans `script.md` (le son les influence par ses propositions) ;
- les sons et la musique vont dans `mix.json`, après l'image ;
- les sources restent des renvois aux faits.

Aucun champ n'est écrit par deux agents.

### 2.2 Le script s'écrit en Markdown structuré, puis il est converti en JSON

Pourquoi ce choix :
- un modèle écrit une meilleure prose dans un format proche du scénario que dans du JSON ;
- Franco peut lire le fichier tel quel ;
- un convertisseur déterministe vérifie la structure et produit `script.json`, que tous les autres agents lisent.

Hiérarchie : **section** (unité narrative, `S02`) → **bloc** (un contexte précis, D-07 : `B02.03`, « discussion avec le maire ») → **réplique** (une voix et un ton : `L02.03.04`).

Syntaxe unique (règle A2) :

| Élément | Syntaxe | Exemple |
|---|---|---|
| Section | `## S02 · <titre libre>` | `## S02 · The cheap ride` |
| Bloc | `### B02.03 · <contexte>` suivi d'en-têtes `> ` | `### B02.03 · Driver meets the city council` |
| Intention dramatique (par bloc) | `> where:` `> who:` `> intent:` `> recon: yes/no` | `> intent: the viewer feels the driver is cornered` |
| Action | `> beat Lnn: <action physique>` | `> beat L04: Dana slides the pay slip across the table` |
| Intention visuelle | `> show: <quoi>, en faits` | `> show: money flow SoftBank → Uber, amount [F012]` |
| Intention sonore | `> sound: <intention>` | `> sound: the room goes quiet before the number` |
| Réplique | `NARRATOR (tension): texte` | `DRIVER (irony): Sure. Cheap for who?` |
| Pensée | `DRIVER (calm, thought): texte` | — |
| Renvoi à un fait | `[F012]` ; rumeur `[C003]` | `…$3.5 billion [F007] into Uber.` |
| Mot clé à viser | `{{mot}}` (quelques-uns par vidéo) | `…put {{$3.5 billion}} [F007]…` |

Ce qui est interdit dans le texte : `[PAUSE]`, `[SFX]`, `[EMPHASIS]`, les montants écrits en dur dans une intention visuelle, ainsi que les plans, les mouvements de caméra et les durées. Les pauses viennent de la coupe en blocs et en répliques, de la ponctuation et de l'assemblage.

### 2.3 La base de faits (règle A3)

Chaque fait porte :
- un identifiant `F` sur 3 chiffres ;
- un `type` : fact, estimate, allegation ou opinion ;
- l'énoncé ;
- la valeur, l'unité, la devise et la date de validité (« as of ») ;
- la citation exacte ;
- `source` → `SRC` ;
- un `status` : verified ou contested ;
- un `risk` : normal ou sensitive (dans ce cas, surligné à V1) ;
- `wording` : la formulation obligatoire si c'est une allégation.

Chaque élément de couleur porte : un identifiant `C`, un niveau A à D, une formulation tirée de la banque validée par Franco, et ses sources.

Les champs qu'attendait le script (citation, source, date, unité, confiance, contesté) sont tous couverts.

### 2.4 Le temps (règle A4, D-07)

| Règle | Choix |
|---|---|
| Unité de stockage | **Secondes**, en décimal à 3 chiffres, relatives au début de la vidéo |
| Conversion en images | Faite par Remotion à 30 i/s |
| Minutage d'une réplique | Exact et gratuit : chaque réplique est un WAV séparé, mis bout à bout dans son bloc |
| Minutage d'un mot clé `{{…}}` | Lu dans la transcription Whisper que le vérificateur audio fait de toute façon. **Aucun outil d'alignement forcé.** |
| Bouches des personnages en sticker | Ouvertes et fermées selon le volume de la voix (pas de phonèmes, pas de Rhubarb) |
| Bruitages | Calés sur `events.json` (l'image), pas sur les mots |

---

## 3. Solution par problème

| Problème | Solution recommandée |
|---|---|
| 🔴 **A1** Trois sources uniques | Un fichier maître `script.md`/`script.json` tenu par le script, et un propriétaire par fichier (§2.1). |
| 🔴 **A2** Syntaxe des annotations | La syntaxe unique du §2.2, contrôlée par le convertisseur : un fichier mal formé est refusé avant tout passage de relais. |
| 🟠 **A3** Identifiants | `F001` / `C001` / `SRC01`, et les champs du §2.3. |
| 🟠 **A4** Unité de temps | Le §2.4. |
| 🟡 **A5** Noms des tons | Une seule liste, dans la bible : `calm, tension, irony, reveal, hook, question`. Le convertisseur refuse tout autre ton. |
| 🟡 **A6** Noms en français | Fichiers et champs en anglais. Échanges avec Franco en français. |
| 🟠 **B1** Préparation du texte pour la voix | Le script écrit les chiffres (`$4.2B [F012]`). Le **son** possède le convertisseur déterministe vers le texte prononcé (nombres en lettres, lexique). Un seul lexique, `lexicon.tsv`, tenu par le son ; le script peut y proposer des entrées. |
| 🟠 **B2** Ordre des vérifications | (1) La contre-enquête indépendante se fait pendant la recherche, sur les faits clés. (2) Un **contrôle automatique** tourne sur chaque version de `script.json`, propositions du son comprises, **avant** V1. (3) Le contrôle final porte sur l'écran et la description, après l'image verrouillée. Personne ne revérifie à la main ce que le code a déjà vérifié. |
| 🟠 **B3** Deux prévisualisations | Un seul outil, construit par la production avec ses vrais composants en basse qualité, et lancé deux fois : à V1 avec un minutage estimé (mots ÷ débit mesuré), puis après la voix avec le vrai minutage. Pas de validation spécifique de l'animatique. |
| ~~B4~~ Shorts | Hors périmètre (D-09). Le plan ne prévoit plus de Shorts. |
| 🟠 **B5** Sous-titres | Le contrôle et publication produit le `.srt` à partir du texte exact des répliques et de leur minutage. Les répliques longues sont coupées en proportion. Pas de sous-titres incrustés : YouTube affiche le `.srt`. |
| 🟠 **B6** Publication et caricature | Tâche confiée à l'agent 5. La règle « pas de caricature de personnes réelles » **vaut aussi pour les miniatures** : on y met des archétypes, des objets, des documents ou des chiffres. Le texte de la miniature est posé par du code, jamais dans l'image générée. |
| 🟠 **B7** Juridique au-delà de la diffamation | Une liste de contrôle tenue par l'agent 5 : allégations formulées comme attribuées ; documents primaires publics plutôt que des captures de presse (presse : citation courte et source nommée) ; logos uniquement pour identifier une entreprise, jamais dans une image générée ni en gros plan décoratif ; registre des licences (voix, musique, polices, images). |
| 🟠 **B8** Personnages | **Casting par vidéo** (D-15), sans troupe fixe. Un fichier `cast.json` par vidéo, avec trois sections par personnage, chacune tenue par un seul agent : `story` (rôle, tempérament : script), `voice` (voix, tics, tons : son), `look` (planche et poses : production). Le casting est présenté à V1 avec le plan (planche + clip de voix). Une voix ou une planche réussie peut être réemployée plus tard, mais rien n'est imposé. |
| 🟡 **B9** Guide du narrateur | Un seul guide, dans la bible : partie écriture (tenue par le script) et partie interprétation (tenue par le son). |
| 🟠 **C1** Bruitages | Décidé (D-08) : après l'image verrouillée, assemblage final avec ffmpeg, calé sur `events.json`. Pas de module audio dans Remotion. |
| 🟠 **C2** Deux passages de voix | Le casting (D-15) produit, avant V1, un court **clip de référence** par voix (échantillon ElevenLabs). La prévisualisation de V1 le fait entendre. Aucune génération Qwen avant le verrouillage du script. Une seule génération ensuite, puis V2. |
| 🟡 **C3** Langues | Anglais seul. Les textes affichés à l'écran sont tous isolés dans `script.json` / `shots.json` pour une traduction ultérieure. Rien d'autre n'est préparé maintenant. |
| 🟠 **D2** Structure figée | Les 6 temps du son et l'accroche en 4 temps sont retirés. Les sections portent un titre libre. L'empreinte (bible §5) est tenue en journal, sans règle bloquante (D-13). |
| 🟠 **D3** Part de dialogue | **Décidé (D-19)** : 10 à 25 % du temps, ajustable selon l'histoire. Le dialogue ne porte aucun chiffre sourcé. |
| 🟠 **D4** Styles visuels | Style sticker (D-10) avec une identité propre, distincte de Crayon Capital (bible §6). **Système mixte image + code** (D-14). Une session de style fixe la grammaire du dessin, la palette et la typographie avant la vidéo pilote ; les personnages sont créés au casting de chaque vidéo (D-15). Les styles gravure et crème/marine sont abandonnés. |
| 🟠 **D5** Verrouillage des images | Circuit : lot de prompts → génération par Franco dans l'application Gemini → dépôt dans `inbox/`, avec l'identifiant de l'élément dans le nom de fichier → ingestion automatique (contrôle de la taille et du cadrage, détourage sur fond uni pour les stickers, hash) → validation par Franco dans une planche → verrouillage. Le registre note le prompt, le nom du modèle affiché dans l'application, la date et les images de référence. Pas de graine. Filigrane : utiliser l'option officielle de l'application si le compte la propose ; **ne jamais l'effacer à la main**. |
| 🟠 **D6** Musique | **Bibliothèque audio de YouTube**, filtrée sur « Attribution non requise » : gratuite, monétisable, sans revendication Content ID. Téléchargement par Franco, choix guidé par le son. Chaque morceau est inscrit au registre des licences. Lyria est écarté tant que l'API reste à quota 0. |
| 🟡 **D7** Réglages repris de Zehon | Remplacés par des valeurs de départ prudentes, recalibrées sur la vidéo pilote : débit mesuré sur Qwen en anglais, longueur des phrases, densité de chiffres. |
| 🟠 **D8** Stockage | **Décidé (D-17)** : **le texte (JSON, Markdown) dans le dépôt Git**, qui est versionné, comparable d'une version à l'autre et protégé par des contrôles automatiques ; **les fichiers lourds (WAV, images, vidéos) dans Drive**, sous la même arborescence. Un manifeste `media.json` dans Git relie chaque fichier lourd à son hash et à son identifiant Drive. Les vues lisibles pour Franco sont copiées dans Drive. |
| 🟠 **D9** Validations | Trois validations, V1 à V3 (§1.2). |
| 🟠 **E1** Drive et gros fichiers | Recommandation : **rclone**, avec un jeton OAuth Drive rangé dans les secrets de l'environnement, pour les transferts entre le conteneur et Drive. Colab monte Drive nativement. À tester dès la première session de construction, en même temps que le connecteur. |
| 🟠 **E2** Moteur de voix | Le premier test de construction porte sur ce point : narrateur ElevenLabs → bibliothèque de tons → Qwen 1.7B sur T4 → écoute à l'aveugle par Franco. En cas d'échec : modèle 0.6B, puis Seed-VC. |
| 🟠 **E3** Temps de rendu | Rendu bloc par bloc, chaque bloc pouvant être relancé seul, puis concaténation. Mesuré sur la vidéo pilote. |
| 🟡 **E4** Alignement | Abandonné (D-07). Whisper sert au vérificateur audio et donne les mots clés. |
| 🟡 **E5** Sources de R | CSV FRED sans clé ; copie locale et hash de chaque source dans Drive ; archive.org en option. |
| 🟡 **E6** Outils de P | Rhubarb devient inutile (bouches pilotées par le volume). OCR et juge artistique repoussés après la vidéo pilote. |
| 🔴 **F1** Narrateur IA et finance | Règles de la bible §3 : le narrateur raconte et ne conseille jamais ; il ne se présente jamais comme expert ; aucune promesse de rendement ; sources montrées à l'écran ; la page « À propos » dit qu'un humain conçoit, vérifie et signe chaque vidéo ; le contenu IA est déclaré dans YouTube Studio en cas de doute. |
| 🔴 **F2** Droits sur les voix | Offre ElevenLabs payante (D-05) : l'usage commercial des sorties est autorisé et Franco reste propriétaire des sorties (conditions d'utilisation, art. 1(c) et 4(c), mises à jour le 09/10/2026). **Décidé (D-18)** : Franco s'abonne ; zone grise acceptée et documentée (aucun réentraînement). |
| 🟠 **F3** Variété | Empreinte élargie (structure, accroche, point de vue, fin, palette, musique, miniature, titre) tenue comme **journal**, sans règle bloquante (D-13). L'agent script la consulte pour varier. |
| 🟠 **F4** Propriété intellectuelle | La liste B7. |
| 🟡 **F5** Déclaration IA | Règle de la bible §9. |

---

## 4. La prévisualisation (le « boardomatic » voulu par Franco)

- **Construite par** : la production, avec ses propres composants (personnages en sticker en pose neutre, flux d'argent, compteurs, documents, chronologies, cartes), en 540p et sans finition.
- **Lancée par** : l'orchestrateur, dès que `script.json` passe le contrôle automatique.
- **Elle montre** :
  - une vignette par bloc, issue des champs `where`, `who`, `intent` et `show` ;
  - la couleur et l'ambiance de chaque section, d'après le « colour script » de la bible ;
  - la distribution, avec le clip de référence de chaque voix ;
  - le minutage estimé, avec l'accroche et les relances repérées ;
  - les faits sensibles surlignés.
- **Format** : une vidéo muette de 2 à 3 min, accompagnée d'une page HTML de planches. Franco la regarde pendant V1.
- **Second lancement** : après V2, sur le vrai minutage. C'est le point de départ du travail de la production, sans validation spécifique.

---

## 5. Deux questions pour Franco (réglées : D-17, D-18)

**1. Le stockage.** Le brief recherche pose comme décision de Franco : « Storage: Google Drive for all files and information of each video ». Je recommande de garder **le texte dans Git** et **les fichiers lourds dans Drive**, avec une copie des vues lisibles dans Drive. Trois raisons :
- l'ancienne signature par hash s'est cassée parce que l'éditeur de Drive modifiait les `.md` ;
- Git conserve l'historique de chaque fait ;
- les contrôles automatiques s'y branchent.

Est-ce que tu l'acceptes ?

**2. ElevenLabs et Qwen.** La politique d'usage d'ElevenLabs (art. 12, mise à jour le 09/10/2026) interdit d'utiliser les sorties pour « develop, train, fine-tune, or improve any AI model or service ». Cloner une voix sans réentraînement (Qwen en mode ICL) n'est pas de l'entraînement au sens strict, mais aucune clause n'autorise explicitement ce cas.
- a) Tu acceptes cette zone grise. Je documente l'usage : aucun réentraînement, et les sorties restent dans le registre des licences.
- b) Avant de t'abonner, tu poses la question par écrit au support d'ElevenLabs. C'est ma recommandation : la réponse coûte un e-mail et protège la chaîne.

---

## 6. Principe ajouté : les pratiques des grands studios (D-16)
Franco veut que le système s'inspire des pratiques des meilleurs studios de production. La phase 4 rattachera chaque étape à une pratique reconnue, **sources citées** (pré-production avant fabrication, casting, planches de personnages, story reel/animatique, colour script, revues quotidiennes avec notes, verrouillage de l'image avant le son). Ces pratiques seront vérifiées dans des sources publiques avant d'être citées.

## 7. Coordination script ⇄ production (D-21)
L'agent production participe dès le plan (V1a) : il lit chaque version du plan et du script, propose la mise en images (ce qui se montre mieux en image, en code, ou en dialogue), signale ce qui sera coûteux ou faible à l'écran, et fixe avec le script la direction artistique de la vidéo (style, casting visuel, palette). Le script garde le dernier mot sur le texte, la production sur l'image ; les désaccords remontent à Franco à V1. Détail du protocole en phase 4.
