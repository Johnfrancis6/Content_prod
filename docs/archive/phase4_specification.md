# Phase 4 — Spécification du système de production Whose Dime (2026-12-04)

Ce document est **la référence pour la construction**. Il remplace les quatre briefs d'origine (`inputs/`) partout où ils divergent.
Sources : les décisions de Franco (D-01 à D-24, `DECISIONS.md`), qui priment sur tout ; `phase3_solutions.md` (validée, D-23) ; `bible.md` v1 ; `research_studio_practices.md` (les pratiques P1 à P14).
Statut des affirmations : **[décidé]** par Franco · **[mesuré]** avec la date et la méthode · **[supposé]**, à mesurer sur la vidéo pilote.

---

## 0. Principes

1. **Franco est le showrunner** (P4). Il a le dernier mot sur toute décision de création. Les agents proposent, signalent les problèmes et fabriquent.
2. **L'orchestrateur joue le producteur** (P12). Il tient l'état de la vidéo, les versions, les remarques et les relances. Il ne crée rien.
3. **La pré-production est lourde, la fabrication est figée** (P1, P2). Tout ce qui coûte peu à changer (plan, script, casting, colour script, story reel) se fait en boucles courtes **avant** V1. Après V1, on ne fait que fabriquer.
4. **Des points de passage verrouillés** : V1 script, V2 audio, V3a image, V3b mixage. Une étape ne commence que sur une base verrouillée (P13).
5. **Un fichier, un propriétaire.** Aucun champ n'est écrit par deux agents. Les échanges se font par des fichiers dont le format est vérifié par du code.
6. **Des contrôles indépendants des auteurs** : la contre-enquête des faits, le Braintrust, la relecture juridique (P3, P11).
7. **Rigueur bloquante sur les faits et la technique, liberté sur la création** (bilan de la phase 0, n° 6). Les listes de la bible sont des points de départ, pas des modèles (D-20).
8. **Chaque vidéo a sa propre direction artistique** : son casting (D-15, D-22), son colour script et son dosage d'images et de code (D-14).

---

## 1. Les rôles et les agents

### 1.0 Vue d'ensemble

| Rôle | Qui | Pratique de studio |
|---|---|---|
| Showrunner | **Franco** | P4 |
| Producteur | **Orchestrateur** (skill `wd-producer`) | P12 |
| Recherche | Agent **A1 Recherche** | P10, P11 |
| Contre-enquête | **Passe indépendante** (session séparée, skill `wd-factcheck`) | P11 |
| Scénariste | Agent **A2 Script** | P4, P5, P10 |
| Réalisation et direction artistique | Agent **A3 Production** | P1, P2, P7, P8, P14 |
| Son | Agent **A4 Son** | P6, P9, P13 |
| Braintrust | **Session critique indépendante** (skill `wd-braintrust`) | P3 |
| Contrôle, juridique et publication | Agent **A5 Contrôle et publication** | P11 |

Chaque agent est une **skill Claude Code**, lancée dans une session du conteneur cloud. Les passes indépendantes (contre-enquête, Braintrust) tournent dans une **session distincte**, qui n'a jamais vu le raisonnement de l'auteur. Franco parle aux agents en français. Tous les fichiers de la vidéo sont en anglais.

### 1.1 Orchestrateur (producteur)

- **Rôle** :
  - tenir `state.json` ;
  - dire à Franco ce qui l'attend et ce qui est bloqué ;
  - lancer l'étape suivante ;
  - propager un changement de fait (§5.5) ;
  - tenir `notes.json` et `validations.json` ;
  - lancer les contrôles automatiques.
- **Entrées** : tous les fichiers de la vidéo, en lecture.
- **Sorties** : `state.json`, `notes.json` (création et clôture des remarques), `validations.json`, `media.json`.
- **Outils** : git, les validateurs de format (`wd-validate`), rclone vers Drive (à tester, §7).
- **Interdits** : modifier un fichier de contenu ; valider à la place de Franco ; sauter un point de passage ; relancer une génération coûteuse (Colab, rendu complet) sans le dire à Franco.
- **Terminé quand** : `state.json` décrit l'état réel, chaque remarque ouverte a un propriétaire, et Franco sait quoi faire ensuite.

### 1.2 A1 Recherche

- **Rôle** : construire la base de faits de l'histoire et le **dossier de l'histoire** : chronologie, acteurs, flux d'argent, la réponse documentée à « qui a payé ? », les points contestés.
- **Entrées** : `00_brief/brief.md` (sujet et angle de Franco), la bible (§8, règles de sources), `channel/errors.jsonl` (les pièges déjà rencontrés).
- **Sorties** : `01_research/facts.json`, `01_research/dossier.md`, et les copies des sources (PDF, HTML, CSV) dans Drive `sources/`, avec leur hash.
- **Outils** :
  - accès vérifiés le 2026-12-04 **[mesuré]** : EDGAR (dont la recherche plein texte, avec un User-Agent déclaré), XBRL companyfacts, les CSV de FRED, les taux de change de la BCE, CourtListener, l'API de disponibilité d'archive.org ;
  - la recherche web ;
  - le code pour tous les calculs (la formule est conservée dans le fait).
- **Interdits** :
  - écrire un fait de mémoire ;
  - citer une source payante non lue en entier ;
  - faire un calcul sans code ;
  - écrire de la prose de script ;
  - juger une allégation.
- **Terminé quand** :
  - `facts.json` passe le validateur ;
  - chaque fait sensible a sa citation exacte et sa copie de source ;
  - la question « qui a payé ? » a une réponse sourcée, ou « inconnu » assumé ;
  - la contre-enquête est close (aucune remarque `blocking` ouverte).

### 1.3 Contre-enquête (passe indépendante)

- **Rôle** : vérifier à nouveau, depuis les sources, les **faits clés**, c'est-à-dire tous les faits `risk: sensitive` et ceux qui répondent à « qui a payé ? ». Chercher la source qui contredit.
- **Entrées** : `facts.json` et les copies de sources, sans le dossier de l'agent A1.
- **Sorties** : des remarques dans `notes.json` (auteur `factcheck`), et `01_research/counter_check.md`.
- **Outils** : les mêmes que A1.
- **Interdits** : modifier `facts.json` (seul A1 le corrige, en réponse aux remarques).
- **Terminé quand** : chaque fait clé est marqué `confirmed`, `corrected` ou `contested` dans ses remarques.

### 1.4 A2 Script (scénariste)

- **Rôle** :
  - avec Franco et A3 : le **plan** (structure, accroche, point de vue, fin, rôles des personnages) ;
  - puis le script complet ;
  - puis l'intégration des propositions d'oral de A4, et des remarques du Braintrust et du juridique.
- **Entrées** : `facts.json`, `dossier.md`, la bible, `channel/fingerprints.jsonl` (pour varier, sans règle bloquante : D-13), les remarques de A3, A4, du Braintrust et de A5.
- **Sorties** :
  - `02_story/plan.md` ;
  - `02_story/script.md` (le fichier maître, en Markdown structuré, §4.2) ;
  - la section `story` de `03_cast/cast.json` ;
  - les décisions sur `ear_proposals.json` (champ `decision`).
- **Outils** : le convertisseur `script.md` → `script.json` et le contrôle automatique des faits (`wd-validate`).
- **Interdits** :
  - un chiffre, un nom ou une date sans `[Fnnn]` ;
  - du dialogue inventé pour une personne réelle ;
  - plus de 25 % de dialogue (D-19) ;
  - un plan, un mouvement de caméra ou une durée dans le script (c'est le domaine de A3) ;
  - un conseil financier ;
  - les balises `[PAUSE]`, `[SFX]`, `[EMPHASIS]`.
- **Terminé quand** :
  - `script.json` passe le validateur ;
  - toutes les remarques adressées au script sont fermées ;
  - la lecture à voix haute a été faite ;
  - le script est verrouillé à V1.

### 1.5 A3 Production (réalisation et direction artistique)

- **Rôle**, en trois temps :
  1. **En pré-production, avec le script (D-21)** :
     - proposer la mise en images de chaque bloc ;
     - signaler ce qui sera faible ou coûteux à l'écran ;
     - fixer la **direction artistique** de la vidéo : style, dosage image/code (D-14), **colour script** (P8), **planches des personnages** (P7, D-22) ;
     - construire le **story reel**.
  2. **En fabrication** :
     - le découpage en plans et la caméra ;
     - les lots de prompts pour Franco ;
     - l'ingestion des images ;
     - l'animation en Remotion ;
     - le rendu bloc par bloc ;
     - le verrouillage de l'image.
  3. **À la remise au son** : `events.json`, qui sert de feuille de repérage (P13).
- **Entrées** : `script.json`, `cast.json`, `facts.json` (les valeurs affichées), `audio/blocks.json` (après V2), la bible (§6), la bibliothèque `system/remotion/`.
- **Sorties** :
  - `02_story/colour_script.json` ;
  - la section `look` de `cast.json` ;
  - `05_production/shots.json`, `assets.json`, `prompts/batch_NN.md` ;
  - le story reel (`storyreel_vN.mp4`) et sa planche HTML ;
  - les rendus ;
  - `06_sound/events.json`.
- **Outils** :
  - Remotion 4.0.548 et Chromium sans interface **[mesuré le 2026-12-04 : 5 s en 1080p30 se rendent en 18 s ; scène de personnages codés : 4 s en 7 s]** ;
  - ffmpeg ;
  - le détourage des images sur fond uni.
- **Interdits** :
  - modifier le texte du script (A3 propose par `notes.json`) ;
  - écrire un chiffre en dur dans une scène (tout passe par `[Fnnn]` lu dans `facts.json`) ;
  - générer une image de personne réelle ;
  - mettre du texte ou un logo dans une image générée ;
  - effacer un filigrane ;
  - toucher au son.
- **Terminé quand** :
  - l'image est verrouillée à V3a ;
  - chaque élément visuel est inscrit dans `assets.json` avec son statut `locked` ;
  - chaque chiffre affiché renvoie à un fait ;
  - `events.json` passe le validateur.

### 1.6 A4 Son

- **Rôle** :
  - **avant V1** :
    - les propositions d'adaptation à l'oral ;
    - la **fiche de style de voix** de chaque personnage (D-24 : pas d'audition) ;
    - la lecture à voix haute avec des voix provisoires (P5) ;
  - **après V1** :
    - le texte prononcé (nombres en lettres, lexique) ;
    - les cahiers de génération Colab ;
    - le contrôle de la voix ;
    - l'assemblage par blocs (D-07) ;
  - **après V3a** :
    - les bruitages, ambiances et musique calés sur `events.json` ;
    - le mixage final (D-08).
- **Entrées** : `script.json`, `cast.json`, `events.json`, la bible (§3, §7), `channel/lexicon.tsv`, les échantillons ElevenLabs déposés par Franco.
- **Sorties** :
  - `02_story/ear_proposals.json` ;
  - la section `voice` de `cast.json` ;
  - `03_cast/voice_briefs.md` ;
  - `04_audio/lines.json`, `04_audio/blocks.json`, et les WAV dans Drive ;
  - `06_sound/mix.json` ;
  - le mixage final ;
  - `channel/lexicon.tsv`.
- **Outils** :
  - Qwen3-TTS Base en clonage par l'exemple (ICL, avec `ref_text`) sur Colab gratuit, **lancé par Franco** ;
  - Whisper, pour vérifier que le texte prononcé est exact et pour minuter les mots clés `{{…}}` ;
  - ffmpeg (loudnorm) pour mesurer les niveaux (LUFS) ;
  - la bibliothèque audio de YouTube pour la musique ;
  - Gemini TTS pour la lecture provisoire **[mesuré le 2026-12-04 : l'API répond, 200, WAV ; qualité et conditions d'usage à vérifier]**.
- **Interdits** :
  - modifier le texte du script (A4 propose par `ear_proposals.json`) ;
  - générer la voix finale avant V1 ;
  - utiliser une voix, un son ou une musique absents de `channel/licences.json` ;
  - de l'alignement forcé ou un minutage au mot, hors mots clés (D-07) ;
  - du son avant l'image verrouillée.
- **Terminé quand** :
  - V2 est validée ;
  - chaque réplique est conforme au texte selon Whisper (écart toléré à définir sur la vidéo pilote) ;
  - le mixage est à −14 LUFS intégré, avec des crêtes réelles sous −1 dBTP ;
  - V3b est validée.

### 1.7 Braintrust (session critique indépendante)

- **Rôle** : regarder le plan (tour 1), puis le story reel avec la lecture provisoire (tour 2), **comme un spectateur exigeant**, et dire ce qui ne marche pas et pourquoi :
  - l'accroche ;
  - la clarté du flux d'argent ;
  - le rythme ;
  - les relances ;
  - les moments creux ;
  - la tenue de la promesse du titre ;
  - le sentiment de déjà-vu.
- **Entrées** : `plan.md`, puis `script.md`, le story reel et la lecture provisoire, la bible. **Pas** les échanges entre les agents.
- **Sorties** : des remarques dans `notes.json` (auteur `braintrust`), chacune sous la forme « problème → effet sur le spectateur → cause supposée ». **Jamais de solution imposée** (P3).
- **Interdits** : réécrire le script ; donner un ordre ; vérifier les faits (c'est le rôle de la contre-enquête).
- **Terminé quand** : chaque tour a produit ses remarques. L'auteur concerné les ferme, et Franco tranche à V1 celles qu'il a refusées.

### 1.8 A5 Contrôle et publication

- **Rôle** :
  - **Relecture juridique précoce**, sur le story reel avant V1 (P11) : allégations attribuées, personnes réelles, logos, documents, droits.
  - **Contrôle final**, sur l'image verrouillée puis le mixage :
    - les faits à l'écran et dans la description ;
    - le rapport d'autorisation des droits (`clearance.json`) ;
    - la politique YouTube.
  - **Publication** :
    - les titres et la miniature (le texte posé par du code) ;
    - la description avec la feuille de sources ;
    - les chapitres ;
    - le fichier `.srt` ;
    - la déclaration IA ;
    - `fingerprint.json`.
- **Entrées** : tous les fichiers de la vidéo, les rendus, `channel/licences.json`, la bible (§9, §10).
- **Sorties** : `07_publish/clearance.json`, `publish.json`, `fingerprint.json`, `subtitles.srt`, et des remarques dans `notes.json` (auteur `legal`).
- **Interdits** :
  - publier (c'est Franco qui met en ligne) ;
  - modifier le contenu (A5 passe par des remarques) ;
  - caricaturer une personne réelle dans la miniature.
- **Terminé quand** : `clearance.json` ne contient aucun point `fail`, `publish.json` passe le validateur, et Franco a le paquet de mise en ligne.

---

## 2. La bible (finale)

La bible finale est **`docs/bible.md` v1**. Pendant la construction, elle sera traduite en anglais pour les agents, dans `system/bible.en.md`. La version française reste celle de Franco. Ses principes :
- elle fixe les **règles** : sources, interdits, politique YouTube, narrateur ;
- ses listes sont des **points de départ** (D-20) ;
- elle est réajustée en continu, et chaque réajustement est daté dans son journal.

Changements de la v1 par rapport à la v0.1 :
- le casting de chaque vidéo, avec une fiche de style de voix et un échantillon choisi par Franco (D-15, D-24) ;
- les pratiques de studio (D-23) ;
- le narrateur fixe, avec sa propre bibliothèque de tons.

---

## 3. Le dossier d'une vidéo

### 3.1 Où vivent les fichiers (D-17)

- **Git**, dans ce dépôt : tout le texte (JSON, Markdown, TSV) et le code.
- **Drive**, dossier `Whose Dime/` : tous les fichiers lourds (images, WAV, MP4, PDF de sources), sous **la même arborescence**. On y copie aussi les vues lisibles (le script en Markdown, les planches HTML).
- **Le lien entre les deux** : `media.json`, dans Git. Chaque fichier lourd y est décrit par son chemin, son hash sha256, son identifiant Drive et la date de son dépôt.

### 3.2 L'arborescence

```
Content_prod/                          (Git)
├── system/                            code and skills (built in phase 5)
│   ├── skills/wd-*/                   one skill per agent + producer + validators
│   ├── schemas/*.schema.json          JSON Schema of every exchanged file
│   ├── remotion/                      component library (characters, money flows, documents, counters…)
│   ├── colab/qwen_tts.ipynb           generation notebook launched by Franco
│   └── bible.en.md
├── channel/                           channel-level state
│   ├── narrator/narrator.json         narrator voice: sample ids, tone clips, ref_text
│   ├── lexicon.tsv                    pronunciations (owner: A4)
│   ├── licences.json                  register of every third-party asset (owner: A5)
│   ├── fingerprints.jsonl             one line per published video (owner: A5)
│   └── errors.jsonl                   published errors + lessons (owner: producer)
└── videos/
    └── 001-uber-who-paid/
        ├── state.json                 producer
        ├── notes.json                 producer (open/close) + authors (content)
        ├── validations.json           producer (records Franco's verdicts)
        ├── media.json                 producer
        ├── 00_brief/brief.md          Franco (subject + angle)
        ├── 01_research/
        │   ├── facts.json             A1
        │   ├── dossier.md             A1
        │   └── counter_check.md       fact-check pass
        ├── 02_story/
        │   ├── plan.md                A2
        │   ├── script.md              A2 (master)
        │   ├── script.json            generated by the converter, never edited
        │   ├── ear_proposals.json     A4 (proposals) / A2 (decision field)
        │   └── colour_script.json     A3
        ├── 03_cast/
        │   ├── cast.json              A2 story · A4 voice · A3 look
        │   └── voice_briefs.md        A4 (for Franco's ElevenLabs search)
        ├── 04_audio/
        │   ├── lines.json             A4 (spoken text, generation status)
        │   └── blocks.json            A4 (timing)
        ├── 05_production/
        │   ├── shots.json             A3
        │   ├── assets.json            A3
        │   └── prompts/batch_01.md    A3 (for Franco, Gemini app)
        ├── 06_sound/
        │   ├── events.json            A3 (spotting sheet)
        │   └── mix.json               A4
        └── 07_publish/
            ├── clearance.json         A5
            ├── publish.json           A5
            ├── fingerprint.json       A5
            └── subtitles.srt          A5

Drive: Whose Dime/videos/001-uber-who-paid/
        ├── inbox/                     Franco drops Gemini images and ElevenLabs samples here
        ├── sources/                   SRC01_sec_s1_2019.pdf …
        ├── cast/                      CH01_sample.mp3, CH01_sheet.png …
        ├── images/                    A0001_bg_boardroom_v2.png … (after ingestion)
        ├── audio/lines/               L02.03.04.wav …
        ├── audio/blocks/              B02.03.wav …
        ├── audio/table_read/          scratch voices (not published)
        ├── storyreel/                 storyreel_v1.mp4, storyreel_v2.mp4, boards.html
        ├── renders/blocks/            B02.03_v3.mp4 …
        ├── renders/picture_lock.mp4
        ├── sound/                     music + sfx used (copies)
        ├── final/whose_dime_001.mp4
        └── views/                     script.md, boards.html copies for reading
```

### 3.3 Conventions de nommage

| Objet | Identifiant | Exemple |
|---|---|---|
| Vidéo | `NNN-slug` | `001-uber-who-paid` |
| Fait / couleur / source | `F001`, `C001`, `SRC01` | `F012` |
| Section / bloc / réplique | `S02`, `B02.03`, `L02.03.04` | — |
| Personnage | `CH01` (`NARRATOR` réservé) | `CH02` |
| Plan | `SH02.03.01` (bloc + rang) | — |
| Élément visuel | `A0001` | `A0007` |
| Événement sonore | `E0001` | — |
| Remarque | `N0001` | — |
| Fichier déposé par Franco | `<id>_<free>.<ext>` | `A0007_whatever.png`, `CH02_sample.mp3` |
| Version | suffixe `_vN` | `B02.03_v3.mp4` |

Tous les temps sont en **secondes**, en décimal à 3 chiffres, comptés depuis le début de la vidéo, sauf indication contraire. Remotion les convertit en images à 30 i/s.

---

## 4. Les formats échangés (un exemple pour chacun)

Chaque format a son JSON Schema dans `system/schemas/`. Un fichier qui ne passe pas son schéma est **refusé avant tout passage de relais**. Les exemples ci-dessous sont **inventés** pour illustrer la forme : ce ne sont pas des faits.

### 4.1 `facts.json` (A1)

```json
{
  "video": "001-uber-who-paid",
  "version": 3,
  "sources": [
    {"id": "SRC01", "kind": "primary", "title": "Uber Technologies, Form S-1", "publisher": "SEC EDGAR",
     "url": "https://www.sec.gov/…", "accessed": "2026-12-05", "file": "sources/SRC01_s1.pdf",
     "sha256": "9f2c…", "read_in_full": true}
  ],
  "facts": [
    {"id": "F012", "type": "fact", "claim": "SoftBank-led consortium invested in Uber",
     "value": 9.3, "unit": "USD bn", "as_of": "2018-01-18",
     "quote": "…exact sentence copied from the source…", "source": "SRC01", "locator": "p. 142",
     "status": "verified", "risk": "sensitive", "wording": null, "calc": null,
     "counter_check": "confirmed"},
    {"id": "F020", "type": "allegation", "claim": "Regulator alleged misleading statements",
     "quote": "…", "source": "SRC04", "locator": "§12", "status": "contested", "risk": "sensitive",
     "wording": "the regulator alleged that…", "calc": null, "counter_check": "confirmed"},
    {"id": "F031", "type": "estimate", "claim": "Loss per ride, 2017",
     "value": 0.58, "unit": "USD", "as_of": "2017-12-31", "source": "SRC01", "locator": "p. 88",
     "status": "verified", "risk": "normal",
     "calc": {"formula": "operating_loss / trips", "inputs": ["F029", "F030"], "code": "calc/F031.py"}}
  ],
  "colour": [
    {"id": "C003", "level": "B", "claim": "Board members privately doubted the plan",
     "wording_example": "people close to the board told the Journal…", "sources": ["SRC07"]}
  ],
  "money_flows": [
    {"id": "M01", "from": "SoftBank consortium", "to": "Uber shareholders", "amount_fact": "F012"}
  ],
  "who_paid": {"answer": "…", "facts": ["F012", "F031"], "confidence": "documented"}
}
```

### 4.2 `script.md` (A2, le fichier maître) et `script.json` (généré)

```markdown
## S02 · The cheap ride
### B02.03 · Driver meets the city council
> where: council chamber, late evening
> who: NARRATOR, CH01 (driver), CH02 (council member)
> intent: the viewer feels the driver is cornered
> recon: yes
> show: money flow SoftBank → Uber, amount [F012]
> sound: the room goes quiet before the number
> beat L03: CH01 slides the pay slip across the table

NARRATOR (tension): In January 2018, a consortium led by SoftBank put {{$9.3 billion}} [F012] into Uber.
CH02 (calm): So every ride we subsidise… who exactly is paying for it?
CH01 (irony): Sure. Cheap for who?
```

Le convertisseur produit `script.json`. Il **refuse** le fichier si :
- un ton est inconnu ;
- un identifiant de fait n'existe pas dans `facts.json` ;
- un chiffre n'a pas de `[F…]` ;
- un personnage est absent de `cast.json` ;
- une balise est interdite ;
- un personnage réel a du dialogue.

```json
{
  "video": "001-uber-who-paid", "version": 7, "locked": false,
  "sections": [{"id": "S02", "title": "The cheap ride", "blocks": [{
    "id": "B02.03", "context": "Driver meets the city council",
    "where": "council chamber, late evening", "who": ["NARRATOR", "CH01", "CH02"],
    "intent": "the viewer feels the driver is cornered", "recon": true,
    "show": [{"text": "money flow SoftBank → Uber", "facts": ["F012"]}],
    "sound": ["the room goes quiet before the number"],
    "beats": [{"line": "L02.03.03", "action": "CH01 slides the pay slip across the table"}],
    "lines": [
      {"id": "L02.03.01", "speaker": "NARRATOR", "tone": "tension", "thought": false,
       "text": "In January 2018, a consortium led by SoftBank put $9.3 billion into Uber.",
       "facts": ["F012"], "keywords": ["$9.3 billion"], "words": 15},
      {"id": "L02.03.02", "speaker": "CH02", "tone": "calm", "thought": false,
       "text": "So every ride we subsidise… who exactly is paying for it?", "facts": [], "keywords": [], "words": 10}
    ]}]}],
  "stats": {"words": 1630, "dialogue_share": 0.17, "est_duration_s": 652.0}
}
```

Les tons acceptés sont `calm, tension, irony, reveal, hook, question`. C'est un point de départ, qui sera ajusté à l'écoute (D-20). La liste se modifie dans la bible, jamais dans le script.

### 4.3 `plan.md` (A2, avec A3) : forme libre, avec quatre rubriques obligatoires

```markdown
# Plan — 001 Uber: who paid?
## Promise   (title idea · thumbnail idea · what the viewer will understand)
## Shape     (structure device chosen and why · hook type · point of view · ending type)
## Sections  (S01…S06: one line each + the "who paid?" relaunch it carries)
## Art direction (A3)  (style notes · image/code mix · colour script summary · cast needs)
```

### 4.4 `colour_script.json` (A3)

```json
{"video": "001-uber-who-paid", "base_palette": ["#1d2330", "#c9d4d8", "#f2efe8"], "money_colour": "#2fbf71",
 "sections": [
   {"id": "S01", "mood": "hook, cold night, neon", "key": "#24304a", "accent": "#2fbf71", "light": "single hard source"},
   {"id": "S02", "mood": "warm, deceptive comfort", "key": "#d9a441", "accent": "#2fbf71", "light": "warm cone"}
 ],
 "boards": "storyreel/colour_script.png"}
```

### 4.5 `cast.json` (trois sections, trois propriétaires) et `voice_briefs.md`

```json
{"video": "001-uber-who-paid", "characters": [{
  "id": "CH01", "label": "the driver",
  "story":  {"archetype": "gig driver who did the maths", "temperament": "tired, dry, fair", "real_person": false,
             "lines": 9, "tones_used": ["irony", "calm"]},
  "voice":  {"brief": "male, 40s, US Midwest, low-mid, unhurried, slightly gravelly, warm under the irony",
             "elevenlabs_search": ["midwest", "middle aged", "gravelly", "conversational"],
             "sample": "cast/CH01_sample.mp3", "sample_text": "…", "voice_name_on_elevenlabs": "…",
             "tone_clips": {"irony": "cast/CH01_irony.wav", "calm": "cast/CH01_calm.wav"},
             "licence_ref": "LIC-EL-0007", "status": "locked"},
  "look":   {"style": "standing_reference_02", "build": {"body_w": 0.92, "body_h": 1.18, "legs": 0.64},
             "outfit": "faded windbreaker, cap", "palette": ["#5b6b4a", "#2b2b2b"],
             "sheet": "cast/CH01_sheet.png", "component": "system/remotion/characters/Egg.tsx",
             "status": "locked"}}]}
```

`voice_briefs.md` reprend chaque fiche en français pour Franco : le personnage, le style voulu, les mots clés de recherche ElevenLabs, et la phrase de 15 à 25 s à faire dire à l'échantillon. **Supposé** : un échantillon par ton utilisé. Le nombre exact de clips de référence que demande Qwen se mesure au test n° 1 (§7).

### 4.6 `ear_proposals.json` (A4 propose, A2 décide)

```json
[{"id": "EP014", "line": "L02.03.01", "issue": "two numbers in one breath",
  "proposal": "Split: 'January 2018. SoftBank's consortium. $9.3 billion [F012].'",
  "decision": "accepted_modified", "by": "A2", "note": "kept one sentence, moved the date"}]
```

### 4.7 `notes.json` (P12 : une remarque, un statut, une preuve)

```json
[{"id": "N0042", "stage": "storyreel_v1", "author": "braintrust", "to": "A2",
  "target": "S03", "severity": "major",
  "problem": "S03 explains the cap table before we care about the driver",
  "effect": "viewer drifts around 3:40", "suspected_cause": "relaunch comes after the exposition",
  "status": "closed", "resolution": "S03 reordered, relaunch moved to B03.01",
  "evidence": "script v8 diff", "closed_by": "A2", "franco": null}]
```

Gravités : `blocking` (bloque le point de passage), `major`, `minor`.
Statuts : `open`, `closed`, `refused` (refusée par l'auteur, avec sa raison). Franco tranche les remarques `refused` à la validation qui suit.

### 4.8 `lines.json` et `blocks.json` (A4)

```json
{"lines": [{"id": "L02.03.01", "speaker": "NARRATOR", "tone": "tension",
  "spoken": "In January twenty eighteen, a consortium led by SoftBank put nine point three billion dollars into Uber.",
  "ref_clip": "channel/narrator/tension.wav", "file": "audio/lines/L02.03.01.wav", "take": 2,
  "duration_s": 6.412, "whisper_match": 0.99, "status": "ok"}]}
```

```json
{"video": "001-uber-who-paid", "sample_rate": 48000, "blocks": [{
  "id": "B02.03", "file": "audio/blocks/B02.03.wav", "start": 131.200, "end": 158.940,
  "lines": [{"id": "L02.03.01", "start": 131.200, "end": 137.612},
            {"id": "L02.03.02", "start": 138.112, "end": 141.870}],
  "keywords": [{"text": "$9.3 billion", "line": "L02.03.01", "t": 135.480}],
  "gap_after_s": 0.6}]}
```

Les écarts entre les répliques et entre les blocs sont réglés par A4 selon l'intention du bloc. Ils restent modifiables jusqu'à V2.

### 4.9 `shots.json` (A3)

```json
{"video": "001-uber-who-paid", "fps": 30, "shots": [{
  "id": "SH02.03.01", "block": "B02.03", "start": 131.200, "end": 137.612,
  "size": "wide", "camera": {"move": "slow push-in", "why": "the number is coming"},
  "layers": [
    {"kind": "image", "asset": "A0007", "role": "background"},
    {"kind": "character", "id": "CH02", "pose": "listening", "mouth": "audio-driven"},
    {"kind": "component", "name": "MoneyFlow", "props": {"from": "SoftBank", "to": "Uber", "amount_fact": "F012", "direction": "ltr"}}
  ],
  "hold_after_impact_s": 1.0, "source_on_screen": "SRC01 p.142"}]}
```

### 4.10 `assets.json` et le lot de prompts (A3)

```json
[{"id": "A0007", "kind": "background", "purpose": "council chamber at night, empty seats",
  "prompt_file": "prompts/batch_01.md#A0007", "file": "images/A0007_bg_council_v2.png",
  "sha256": "c41e…", "model_shown_in_app": "noted by Franco", "date": "2026-12-08",
  "refs": ["A0003"], "status": "locked", "licence_ref": "LIC-GEM-0001"}]
```

`prompts/batch_01.md`, pour Franco (un bloc par image, à copier-coller dans l'application Gemini) :

```markdown
### A0007 — background, council chamber (16:9)
Prompt: hand-drawn cartoon background, empty council chamber at night, … no text, no logos, no people.
Ref images: A0003 (palette)   ·   Save as: A0007_*.png into inbox/
```

### 4.11 `events.json` : la feuille de repérage (A3 → A4)

```json
{"video": "001-uber-who-paid", "picture_lock": "renders/picture_lock.mp4", "lock_sha256": "e19a…",
 "events": [
   {"id": "E0112", "t": 135.480, "kind": "impact", "what": "money counter lands on $9.3B", "shot": "SH02.03.01"},
   {"id": "E0113", "t": 139.000, "kind": "action", "what": "pay slip slides on table", "shot": "SH02.03.02"},
   {"id": "E0114", "t": 131.200, "t_end": 158.940, "kind": "ambience", "what": "council chamber room tone"}]}
```

### 4.12 `mix.json` (A4)

```json
{"music": [{"track": "LIC-YTA-0031", "from": 0.000, "to": 64.000, "gain_db": -22, "duck_under_voice_db": -8}],
 "sfx": [{"event": "E0112", "sound": "LIC-SFX-0004", "offset_s": -0.040, "gain_db": -12}],
 "target": {"lufs_integrated": -14.0, "true_peak_max_dbtp": -1.0},
 "measured": {"lufs_integrated": -14.1, "true_peak_dbtp": -1.4}}
```

### 4.13 `clearance.json`, `publish.json` et `fingerprint.json` (A5)

```json
{"items": [
  {"check": "allegations attributed", "status": "pass", "evidence": ["F020 → L04.02.03 'the regulator alleged'"]},
  {"check": "real person likeness (incl. thumbnail)", "status": "pass"},
  {"check": "logos: identification only", "status": "warn", "note": "Uber logo on SH01.01.02 for 2 s, identification"},
  {"check": "every third-party asset in licences.json", "status": "pass"},
  {"check": "no financial advice / expert persona", "status": "pass"}]}
```

```json
{"titles": ["Who Paid for Your $5 Uber Ride?", "…"], "thumbnail": {"file": "final/thumb_a.png", "text": "WHO PAID?"},
 "description": "…\n\nSources:\n[1] Uber Technologies, Form S-1, SEC EDGAR — https://…",
 "chapters": [{"t": 0, "title": "The $5 ride"}], "srt": "07_publish/subtitles.srt",
 "ai_disclosure": {"altered_or_synthetic": true, "reason": "generated narrator voice (decided: tick when in doubt)"}}
```

```json
{"hook": "cold open on a number", "device": "follow one dollar", "pov": "the payer", "ending": "the payer is you",
 "palette": "neon night → warm", "music_main": "LIC-YTA-0031", "thumbnail_pattern": "object + question", "title_form": "question"}
```

### 4.14 `state.json`, `validations.json` et `media.json` (orchestrateur)

```json
{"video": "001-uber-who-paid", "stage": "V1_pending",
 "locks": {"facts": 3, "script": null, "audio": null, "picture": null, "mix": null},
 "waiting_for": "Franco: V1 (plan, script, story reel v2, cast)",
 "blocked": [], "open_notes": {"blocking": 0, "major": 1}, "updated": "2026-12-09T10:12:00Z"}
```

```json
[{"gate": "V1", "date": "2026-12-09", "verdict": "approved_with_notes", "versions": {"script": 8, "facts": 3},
  "franco_notes": "Hook OK. Cut 20 s in S04.", "notes_decided": ["N0051: refused stays refused"]}]
```

```json
[{"path": "audio/lines/L02.03.01.wav", "sha256": "77ab…", "drive_id": "1AbC…", "added": "2026-12-10", "by": "colab"}]
```

---

## 5. L'orchestration

### 5.1 La chaîne et les points de passage

```
Franco: brief (subject + angle)
 │
 ▼
PRE-PRODUCTION ─────────────────────────────────────────────────────────────
 [A1 Research] facts.json + dossier ──► [Fact-check pass] (independent session)
 │                                       └─ notes → A1 corrects → facts locked (version N)
 ▼
 [A2 Script + A3 Production] plan.md + art direction + cast needs
 │   ├─► [Braintrust round 1] on the plan → notes
 │   └─► A4: voice_briefs.md ──► Franco: ElevenLabs search + sample ──► cast voice locked
 │       A3: character sheets (code) / Gemini refs ──► cast look locked
 ▼
 [A2] script.md v1…vN  ⇄ A4 ear_proposals (2 rounds max) ⇄ A3 notes (staging)
 │   automatic fact check on every version
 ▼
 [A4] table read (scratch voices)  +  [A3] story reel v1 → v2
 │   ├─► [Braintrust round 2] on story reel + table read → notes
 │   └─► [A5] early legal review → notes
 ▼
✋ V1 — Franco: plan, script, cast (sheets + samples), colour script, story reel, open/refused notes
 │   → script LOCKED, cast LOCKED
PRODUCTION ─────────────────────────────────────────────────────────────────
 [A4] spoken text → Colab notebook (Franco launches) → lines → Whisper check → blocks
 │   in parallel: [A3] prompt batches → Franco generates in Gemini → inbox → ingestion
 │                [A3] coded scenes, data animations on estimated timing
 ▼
✋ V2 — Franco: full voice, block by block (+ flagged lines)  → audio LOCKED
 │
 [A3] shots on real timing → render block by block → assembly
 ▼
✋ V3a — Franco: picture + voice  → picture LOCKED, events.json (spotting sheet)
POST-PRODUCTION ────────────────────────────────────────────────────────────
 [A4] SFX, ambience, music on events.json → mix
 ▼
✋ V3b — Franco: final mix
 │
 [A5] final check (screen + description) + clearance + publish package
 ▼
Franco uploads → errors log if a correction is needed → lessons into errors.jsonl
```

### 5.2 Ce qui tourne en parallèle

| Pendant que… | …tourne en parallèle |
|---|---|
| la contre-enquête vérifie les faits | A2 et A3 esquissent le plan sur les faits non sensibles |
| Franco cherche les voix sur ElevenLabs | A2 écrit le script, A3 dessine les planches |
| la voix se génère sur Colab | Franco génère les images Gemini ; A3 anime les données et les scènes codées sur le minutage estimé |
| A4 mixe | A5 prépare les métadonnées, la description et le `.srt` |

### 5.3 Ce que Franco fait, et quand

| Moment | Action de Franco | Durée estimée **[supposée, à mesurer sur la vidéo pilote]** |
|---|---|---|
| Début | Écrire le brief : sujet et angle, 5 lignes | 10 min |
| Pré-production | Chercher les voix sur ElevenLabs et générer les échantillons (2 à 4 personnages) | 30 à 45 min |
| V1 | Lire le plan et le script, regarder le story reel, trancher les remarques | 60 à 90 min |
| Production | Lancer Colab, générer les images Gemini par lots | 60 à 120 min |
| V2 | Écouter la voix complète | 20 à 30 min |
| V3a, V3b | Regarder le montage, écouter le mixage | 30 à 45 min |
| Fin | Mettre en ligne | 15 min |

### 5.4 Les échecs

| Échec | Ce qui se passe |
|---|---|
| Un fichier ne passe pas son schéma | Refusé avant tout relais. L'auteur corrige. L'orchestrateur signale l'erreur, ligne par ligne. |
| Une remarque `blocking` reste ouverte | Le point de passage ne s'ouvre pas. Si l'auteur la refuse, Franco tranche. |
| Script et son en désaccord sur l'oral | Deux tours au plus, puis Franco tranche à V1. |
| Une réplique est ratée sur Colab (Whisper ou contrôle de la voix) | On régénère **la réplique seule**, avec une autre prise ou une autre graine. Au bout de trois échecs, A4 propose une reformulation (remarque à A2, petite révision du script, sans rouvrir V1 si le sens ne change pas). |
| Colab coupe la session ou n'a pas de GPU | Le cahier reprend là où il s'est arrêté : chaque réplique est un fichier, et les répliques déjà faites sont sautées. Franco relance plus tard. |
| Franco refuse une image Gemini | A3 réécrit le prompt de cet élément seul et l'ajoute au lot suivant. |
| Le rendu d'un bloc échoue | On relance ce bloc seul. Les autres blocs restent valides (le hash est dans `media.json`). |
| Franco refuse un point de passage | L'orchestrateur ouvre une remarque par point soulevé et rouvre **seulement** les étapes concernées. |
| Une voix casse en cours de route (ElevenLabs, Qwen) | La voix de secours est enregistrée dans `cast.json`. Le narrateur a une voix de secours de niveau chaîne. |
| Un quota ou un service tombe (Gemini TTS, transfert Drive) | La lecture provisoire passe aux clips des échantillons seuls ; le transfert passe par un dépôt manuel dans Drive. Le blocage est consigné dans `state.json`. |

### 5.5 Un fait change en cours de route

Un fait n'est jamais écrit en clair en dehors de `facts.json`. Tout passe par son identifiant. On peut donc toujours calculer l'**impact** d'un changement :

1. A1 publie `facts.json` vN+1, avec la liste des faits modifiés et la raison.
2. L'orchestrateur calcule l'impact : les répliques qui citent le fait (`script.json`), les plans qui l'affichent (`shots.json`), les blocs audio qui contiennent ces répliques, les événements et le texte de publication.
3. Selon l'étape :

| Étape | Action |
|---|---|
| Avant V1 | A2 et A3 corrigent, et le contrôle automatique repasse. Rien d'autre. |
| Après V1, avant V2 | Petite révision des répliques touchées par A2. **Mini-validation** par Franco des seules répliques changées, avec leur différence. On régénère ces répliques seules. |
| Après V2 | Pareil, puis on remet en place les blocs audio touchés. Si un bloc change de durée de plus de 0,5 s, A3 recale les plans du bloc. |
| Après V3a | On rouvre l'image verrouillée **sur les seuls blocs touchés**, on refait le rendu de ces blocs, puis on régénère `events.json` et le mixage de cette zone. |
| Après la mise en ligne | Correction publique (commentaire épinglé et description), inscription dans `errors.jsonl`, et une nouvelle règle de piège pour A1. |

4. Si le changement touche **la réponse à « qui a payé ? »** ou un fait `sensitive` lié à une allégation, la vidéo repasse par une **V1 complète**.

### 5.6 Les boucles de remarques (P2, P3, P12)

- Chaque revue (contre-enquête, Braintrust 1 et 2, juridique précoce, V1 à V3) produit des remarques dans `notes.json`.
- L'auteur concerné ferme chaque remarque avec une preuve (une différence de version, un rendu), ou la refuse en donnant sa raison.
- Avant chaque validation, Franco voit : les remarques refusées, les remarques `major` fermées avec leur preuve, et les différences depuis sa dernière validation.

---

## 6. La langue et les doublages

- **Maintenant** : anglais seul (D-01). Franco échange en français. Les fichiers, le script et le contenu sont en anglais.
- **Ce qui reste traduisible** :
  - tout texte destiné au spectateur est isolé dans `script.json` (répliques) et dans `shots.json` (textes à l'écran : `props` des composants, jamais dans une image) ;
  - les images générées ne contiennent aucun texte (bible §9) ;
  - les chiffres sont affichés par du code, à partir de `facts.json`, ce qui permet de changer de format local ;
  - les voix sont des fichiers par réplique : un doublage remplacerait `lines.json` et `blocks.json`, puis on reprendrait le montage bloc par bloc ;
  - les sous-titres sont un `.srt` produit à partir du texte exact.
- **Ce qui n'est pas préparé** : aucun champ de langue, aucun lexique d'une autre langue, aucun narrateur d'une autre langue. On l'ajoutera quand Franco décidera du doublage.

---

## 7. Les skills et l'ordre de construction

### 7.1 Ce qui devient une skill

| Skill | Rôle |
|---|---|
| `wd-producer` | Orchestrateur : état, remarques, impact d'un changement de fait, prochaine action pour Franco |
| `wd-research` | A1 |
| `wd-factcheck` | Contre-enquête (session séparée) |
| `wd-script` | A2 (plan, script, décisions sur l'oral) |
| `wd-production` | A3 (direction artistique, colour script, planches, story reel, découpage, prompts, Remotion, rendu, `events.json`) |
| `wd-sound` | A4 (oral, fiches de voix, lecture provisoire, texte prononcé, cahier Colab, blocs, mixage) |
| `wd-braintrust` | Braintrust (session séparée) |
| `wd-publish` | A5 (juridique précoce, contrôle final, droits, publication) |
| `wd-validate` | Code seul : les schémas, le convertisseur `script.md` → `script.json`, le contrôle automatique des faits |

Ce qui n'est **pas** une skill, mais du code appelé par les skills :
- la bibliothèque Remotion `system/remotion/` ;
- le cahier Colab `system/colab/qwen_tts.ipynb` ;
- les scripts d'ingestion (images, échantillons), d'assemblage ffmpeg et de mesure des niveaux (loudnorm).

### 7.2 L'ordre de construction : on commence par le maillon le moins prouvé

Chaque test est un **probe mesuré**, daté, avec sa méthode et ses critères de réussite fixés à l'avance. Rien n'est construit au-delà d'un test qui échoue, tant que Franco n'a pas choisi la solution de repli.

| # | Test (sur la vidéo pilote) | Pourquoi d'abord | Réussite si | Repli |
|---|---|---|---|---|
| **1** | **La voix** : échantillon ElevenLabs du narrateur → Qwen3-TTS Base 1.7B en clonage par l'exemple sur Colab T4 gratuit → 2 minutes de script en 6 tons → écoute à l'aveugle par Franco | C'est le cœur du rendu, et le moins prouvé : 1.7B sur T4, naturel sans réentraînement, tons portés par le clip de référence | Franco ne distingue pas Qwen d'ElevenLabs dans plus de 50 % des cas, ou juge l'écart acceptable ; débit mesuré ; temps de génération de 12 min ≤ 1 session Colab | 0.6B, puis Seed-VC sur une voix TTS, puis ElevenLabs directement dans la limite du quota payé |
| **2** | **Le transfert Drive ⇄ conteneur**. **[mesuré le 2026-12-04]** Le connecteur Drive envoie vers Drive jusqu'à environ 7,5 Mo par fichier (répliques et blocs WAV, images : OK ; vidéo complète, voix complète : non). Il ne sait pas ramener un fichier lourd dans le conteneur. Franco a choisi rclone (D-25). **[mesuré le 2026-12-04, session 4]** rclone v1.76.0 installé ; `rclone lsd wddrive:` échoue : la variable `_TOKEN` ne contient que le jeton d'accès (`ya29.…`), pas le JSON complet avec `refresh_token`. À refaire après correction par Franco | Tout le flux des fichiers lourds en dépend (D-17) | Aller-retour d'un WAV de 50 Mo avec le même hash, en moins de 2 min | Le connecteur Drive pour les petits fichiers, et un dépôt manuel par Franco pour les gros |
| **3** | **L'image mixte** : 1 bloc de 20 à 30 s avec un décor Gemini, 2 personnages codés au casting (planches), un flux d'argent, un document SEC surligné ; rendu en 1080p | La qualité du système mixte (D-14) et le temps de rendu réel | Franco juge le rendu « au niveau » ; temps de rendu extrapolé à 12 min ≤ 1 h | Plus d'images et moins de code, ou l'inverse, selon le verdict |
| **4** | **Recherche, puis script, puis contrôle** : `facts.json` et `script.md` sur la vidéo pilote, avec le convertisseur et le contrôle automatique | C'est déjà éprouvé en partie (registre de faits de l'ancien système), mais le format est nouveau | Zéro chiffre sans fait ; la contre-enquête trouve 0 erreur bloquante non signalée | — |
| **5** | **Story reel, lecture provisoire et Braintrust** | Les nouvelles pratiques de studio (D-23) | Le story reel est produit à partir de `script.json` seul ; Franco juge les remarques du Braintrust utiles | Le story reel se limite à une planche HTML |
| **6** | **Son, puis publication** : bruitages sur `events.json`, mixage, `clearance.json`, `publish.json`, `.srt` | Des outils connus (ffmpeg, loudnorm) | −14 LUFS ±0,5 ; crêtes réelles < −1 dBTP ; `.srt` aligné | — |
| **7** | **La vidéo pilote complète**, de bout en bout, chronométrée | Valider la cadence de 2 vidéos par semaine | Vidéo publiable ; temps de Franco et du système mesurés | On ajuste les étapes les plus lentes |

Les tests 1 et 2 sont indépendants. Ils peuvent se faire **le même jour**. La vidéo pilote sert à tous les tests : **Franco en propose le sujet** (D-13).

### 7.3 Ce qu'il faudra avant de construire

- Le sujet de la vidéo pilote (Franco).
- L'abonnement ElevenLabs (D-18), et l'échantillon du narrateur selon sa fiche de style de voix, que A4 rédigera en premier.
- Un jeton OAuth Drive pour rclone, rangé dans les **secrets de l'environnement**, jamais dans le dépôt.

---

## 8. Le registre des éléments tiers (état actuel)

| Élément | Source | Licence ou conditions | Vérifié |
|---|---|---|---|
| Remotion 4.0.548 | remotion.dev | Gratuit pour un particulier ou une entreprise jusqu'à 3 personnes, usage commercial compris | Lu le 2026-12-04 |
| Qwen3-TTS | Hugging Face (Qwen) | Licence du modèle à relire au test n° 1 | Non |
| ElevenLabs (offre payante) | elevenlabs.io | Usage commercial et propriété des sorties (conditions art. 1(c) et 4(c)) ; zone grise de l'art. 12 acceptée (D-18) | Lu le 2026-12-04 |
| Images Gemini (application) | gemini.google.com | Conditions de Google ; filigrane jamais effacé | À relire avant la vidéo pilote |
| Gemini TTS (voix provisoires) | API Gemini | Conditions de l'offre gratuite à relire ; voix jamais publiées | Non |
| Musique et bruitages | Bibliothèque audio de YouTube, « attribution non requise » | Monétisable, sans revendication Content ID | Lu le 2026-12-04 |
| Polices | @fontsource (à choisir) | Libres (OFL), à inscrire à leur choix | — |
| Références de style | `inputs/style/*.png` (fournies par Franco) | Inspiration seulement, jamais copiées | — |

---

## 9. Ce qui reste à mesurer (non vérifié)

- Qwen3-TTS 1.7B sur T4 : tient-il en mémoire, combien de temps prend-il, est-il naturel en anglais ? Combien de clips de référence faut-il par ton ?
- Le débit en mots par minute du narrateur Qwen (il fixe l'estimation de durée du script).
- rclone avec un jeton OAuth dans les secrets ; le connecteur Drive avec de gros fichiers.
- Le temps de rendu réel d'une vidéo complète de 12 minutes.
- Les conditions et la qualité de Gemini TTS pour les voix provisoires.
- Le filigrane visible de l'application Gemini.
- Le temps réel passé par Franco sur chaque vidéo (§5.3).
