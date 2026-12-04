# Phase 1 — Synthèse des quatre briefs (2026-12-04)

Briefs lus : `inputs/brief_01_research.md`, `brief_02_script.md`, `brief_03_sound.md`, `brief_04_production.md`.
Ce document décrit les briefs tels qu'ils sont écrits, sans les arbitrer. Les contradictions sont traitées en phase 2.

---

## 1. Recherche et vérification des faits

**Rôle** : garantir que tout ce qui est dit ou montré est vrai, sourcé et défendable. Fournir aussi la « couleur » : rumeurs et anecdotes, étiquetées selon leur fiabilité.

**Entrées**
- Sujet et angle donnés par Franco (format à définir).
- Pour le contrôle final : le script final (EN + FR) et les textes affichés à l'écran.

**Sorties**
- Données JSON, qui font foi :
  - `faits.json`, avec un identifiant par fait et quatre types : fait, estimation, allégation, opinion ;
  - `couleur.json`, avec les niveaux A à D ;
  - `sources.json` ;
  - `chronologie.json` ;
  - `flux-argent.json`, dont les montants renvoient aux identifiants des faits.
- Vues Markdown générées à partir de ces données : `dossier.md`, `a-valider.md`, `trous.md`.
- Sources archivées, plus des captures surlignées réutilisées à l'écran.
- `description-sources.txt` et `05_controle-final.md`.

**Outils et règles**
- **Origine des faits** : jamais de mémoire. Un fait vient forcément d'une source lue pendant la recherche, et « inconnu » est une réponse valable.
- **Hiérarchie des sources** :
  1. sources primaires : SEC/EDGAR, rapports annuels, documents judiciaires, communiqués officiels, données des régulateurs ;
  2. presse de référence ;
  3. tout le reste, seulement pour le contexte.
- **Archivage de chaque source** : copie, date de capture, lien archive.org, empreinte (hash).
- **Chiffres** : de préférence tirés de données structurées (XBRL de la SEC, FRED, taux de change officiels), et tous les calculs sont faits par du code.
- **Neuf étapes avec points de contrôle** :
  1. cadrage ;
  2. collecte ;
  3. extraction ;
  4. contrôle automatique ;
  5. contre-enquête par un agent indépendant, avec deux sources exigées pour les faits clés ;
  6. revue juridique ;
  7. validation par Franco de 5 à 10 faits ;
  8. contrôle final après le script et après le montage ;
  9. corrections après publication et journal d'erreurs.
- Une liste de pièges financiers à vérifier.
- Une banque de formulations de l'incertitude, à valider par Franco.
- Stockage : les données de chaque vidéo sur Drive, le code dans un sous-dossier du dépôt.

**Questions ouvertes**
- Ce que le connecteur Drive sait réellement faire.
- L'accès réseau à EDGAR, FRED et archive.org.
- La fiabilité de l'extraction des tableaux dans les PDF.
- Le traitement des sources payantes.
- Le texte actuel de la politique YouTube.
- Le format d'entrée du sujet et de l'angle.
- Le format du script final.

---

## 2. Rédacteur de script

**Rôle**
- Écrire le script v1 à partir de la fiche de faits : exact, écrit pour l'écoute et la synthèse vocale, à plusieurs voix, différent d'une vidéo à l'autre.
- Arbitrer les propositions de l'agent son.
- Produire la **prévisualisation** : un storyboard grossier et minuté, sur le modèle du « boardomatic » des studios, montré avant la validation du script.

**Entrées**
- La fiche de faits. Chaque fait porte : un identifiant F1, F2…, la citation exacte, la source, la date, l'unité ou la devise, un niveau de confiance et un indicateur « contesté ».
- Les propositions de l'agent son.

**Sorties**
- Le **plan** : structure choisie et pourquoi, accroche, fil « qui a payé ? », Shorts prévus.
- Le **script**, en un seul fichier découpé en segments. Chaque segment porte :
  - un identifiant `S03.04` ;
  - le locuteur ;
  - le mode : narration, parole ou pensée ;
  - le ton ;
  - le texte ;
  - les identifiants des faits cités, sous la forme `[F12]` ;
  - une intention visuelle d'une ligne ;
  - des indicateurs : reconstitution, hypothèse.
- Les **scènes**, décrites par leur intention dramatique :
  - le lieu et le moment ;
  - les personnages présents ;
  - l'intention ;
  - les actions, chacune ancrée sur un mot de la narration ;
  - l'émotion et le regard de chaque personnage ;
  - les objets importants ;
  - l'indicateur de reconstitution.

  Le rédacteur n'écrit ni valeur de plan, ni mouvement de caméra, ni durée.
- Une version du script lisible par Franco, générée automatiquement.
- La **prévisualisation**, qui montre :
  - le storyboard grossier ;
  - les couleurs et l'ambiance ;
  - la distribution des rôles ;
  - les visuels prévus ;
  - le minutage estimé ;
  - des échantillons audio.
- L'« empreinte » de chaque vidéo publiée, enregistrée dans un fichier mémoire pour éviter de répéter une structure récente.

**Outils et règles**
- **Chiffres** : jamais écrits en lettres. Le rédacteur écrit `$4.2B [F12]`, et un script déterministe (sans IA) produit la version destinée à la voix.
- **Phrases** : 8 à 18 mots, 22 au maximum, et un seul chiffre par phrase.
- **Densité de chiffres** : environ 40 chiffres par vidéo au maximum.
- **Accroche** : point de bascule avant 15 s, 40 s au total au maximum, type différent à chaque vidéo.
- **Rythme** : une relance de l'attention toutes les 60 à 90 s.
- **Narrateur** : un guide construit à l'écoute, avec une liste de tournures qu'il n'emploie jamais.
- **Vérificateur automatique.**
- **Mise en œuvre** : une skill d'abord, un agent dédié plus tard.
- **Personnes réelles** :
  - les dialogues inventés sont confiés à des personnages archétypes ;
  - une personne réelle ne s'exprime qu'à travers ses citations documentées, lues par le narrateur.

**Questions ouvertes**
- La part de dialogue : 30 %, ou 15 à 25 % ?
- Le plafond de chiffres par vidéo.
- La longueur des phrases en anglais.
- La stabilité de Qwen3-TTS sur les textes longs.
- Le contrôle du ton avec le modèle Base de Qwen3-TTS.
- Les éléments visuels minimaux nécessaires à la prévisualisation.

---

## 3. Son

**Rôle**
- Produire une piste audio anglaise qui sonne humaine et immersive.
- Adapter le script à l'oral (sous forme de propositions).
- Distribuer les rôles.
- Rédiger la **fiche de section** qui décrit chaque scène pour tous les étages de la chaîne.
- Générer les voix et leur minutage.
- Prévoir et poser les bruitages et la musique.
- Mixer.
- Vérifier l'audio.

**Entrées**
- Les faits de la recherche.
- Le script v1 découpé en sections.
- La validation humaine du script final et des voix choisies.

**Sorties**
- Les propositions de modification. Chacune donne : la section, le type, l'avant, l'après, la raison, l'impact sur les faits.
- Une grille de notation remplie avant et après ses modifications.
- La **fiche de section**, avec ces blocs : histoire, répliques, scène, personnages, événements ancrés sur un mot ou une animation, sons, musique, sources.
- Un fichier WAV de voix par segment, avec le minutage mot par mot.
- Des repères sonores et musicaux.
- 5 pistes séparées (stems) : voix, musique, effets, interface, ambiance.
- Le rapport du vérificateur.

**Outils et règles**
- **Création des voix** : ElevenLabs v4, utilisé seulement pour créer les échantillons.
- **Narration finale** : Qwen3-TTS 1.7B, modèle publié tel quel sans réentraînement, sur un GPU T4 de Colab.
- **Références de ton** : une bibliothèque par voix et par ton (calme, tension, ironie, révélation, accroche, question), utilisée avec sa transcription exacte (mode ICL).
- **Prises multiples** : 3 à 5 prises par segment (8 à 10 pour l'accroche). La meilleure est choisie automatiquement selon trois mesures : Whisper, la similarité avec la voix de référence, et une note de naturel (MOS).
- **Option** : Seed-VC pour la conversion de timbre.
- **Montage et rendu** : Whisper medium sur processeur, ffmpeg, et Remotion pour déclencher les sons et baisser la musique sous la voix.
- **Niveau final** : −14 LUFS.
- **Distribution** :
  - une troupe de 10 à 15 voix, avec une fiche d'identité par personnage ;
  - 5 à 6 personnages au maximum par vidéo ;
  - 70 % de narration pour 30 % de dialogue.
- **Chiffres** : écrits en lettres.
- **Vérificateur** :
  - il tourne dans une session séparée ;
  - il régénère un segment 3 fois au maximum, puis la décision revient à un humain.
- **Coût** : tous les outils doivent être gratuits, sauf ElevenLabs.

**Questions ouvertes**
- Qui possède le format de la fiche de section ?
- Qui revérifie les faits après les modifications du son ?
- Qui construit la couche audio dans Remotion ?
- Qui découpe les Shorts ?
- Quel style de musique ?
- Le naturel de Qwen3-TTS sans réentraînement.
- Le modèle 1.7B sur T4.
- Le transfert de gros fichiers WAV par Drive.
- Les conditions d'ElevenLabs pour une chaîne monétisée.

---

## 4. Production

**Rôle**
- Transformer le script annoté et la voix en vidéos terminées : 16:9 et Shorts 9:16, en anglais et en français.
- Viser une qualité de documentaire.
- Garder la cohérence d'une vidéo à l'autre.
- Rendre l'originalité mesurable.
- Ne laisser à l'écran aucun chiffre ou nom qui s'écarte des faits.
- Permettre de reprendre le travail à partir des seuls fichiers.

**Entrées**
- Le script annoté, avec des repères visuels du type `[FLOW: fund → target, $3B]` et `[DOC: 10-K p.47 highlighted]`, et des intentions sonores.
- La voix et le minutage des mots, pour chaque langue.
- Des champs supplémentaires demandés aux étapes précédentes :
  - par scène : intention, élément principal, émotion, actions ;
  - par réplique : locuteur, texte court pour la bulle, réaction de celui qui écoute ;
  - les phonèmes, fournis par l'agent son.

**Sorties**
- La vidéo 1080p en 16:9, les Shorts en 9:16, en anglais et en français.
- Pour la seconde passe du son : un rendu image verrouillé et la chronologie des scènes et des repères.
- Les documents `PLAN.md`, `SETUP.md` et `INTERFACES.md`.

**Outils et règles**
- **Mesuré** : Remotion 4.0.548, les cartes avec d3-geo, les polices locales, ffmpeg.
- **Génération d'images, en l'état** :
  - l'API Gemini image répond par une erreur 429, quota de 0 ;
  - Cloudflare est épuisé après 4 images par jour ;
  - rien n'est utilisable en volume.
- **Technique validée** pour les découpes : illustration sur fond magenta, puis conversion en couche transparente, puis recoloration.
- **Interdits** :
  - pas d'image IA réaliste d'une personne réelle ;
  - pas de texte dans une image IA.
- **Verrouillage** : chaque élément généré est figé avec son fichier, son prompt, son modèle, sa graine et son hash.
- **Méthode de studio** :
  1. bible de style ;
  2. découpage ;
  3. animatique ;
  4. images de style ;
  5. rendu ;
  6. contrôle qualité ;
  7. déclinaisons.
- **Contrôle qualité** en deux niveaux : automatique d'abord, puis humain ou juge.
- **Caméra** : traitée comme une donnée, fixée au découpage.
- **Règles de dialogue** :
  - synchronisation des lèvres avec 6 à 9 formes de bouche ;
  - règle des 180° ;
  - bulles de 6 à 8 mots ;
  - sous-titres à 17 caractères par seconde au maximum.

**Questions ouvertes**
- Le fournisseur d'images et l'accès.
- Le verrouillage du style.
- Le nombre de validations.
- Une finition manuelle ou une sortie 100 % automatique.
- La stratégie pour les Shorts.
- Les voix des personnages à partir d'une seule voix clonée.
- Qui possède le fichier de scènes.
- Où tourne le rendu.
- Non vérifiés :
  - Rhubarb, pour la synchronisation des lèvres ;
  - WhisperX ;
  - l'OCR ;
  - Flux en image-à-image ;
  - un juge artistique automatique ;
  - le temps de rendu d'une vidéo de 12 min ;
  - la licence Remotion.

---

## 5. La chaîne de bout en bout, telle que les briefs la décrivent

| # | Étape | Qui (selon les briefs) | Produit | Validation humaine |
|---|---|---|---|---|
| 0 | Sujet et angle | Franco | format non défini | sujet et angle (brief de mission) |
| 1 | Recherche, contre-enquête, revue juridique | Recherche | faits, couleur, sources, chronologie, flux, captures | 5 à 10 faits sensibles (recherche) |
| 2 | Plan | Script | plan : structure, accroche, fil « qui a payé ? », Shorts | plan (script) |
| 3 | Script v1 | Script | segments et scènes avec leur intention dramatique | — |
| 4 | Adaptation à l'oral et distribution des rôles | Son, en boucle avec le script (1 à 2 tours) | propositions, fiches d'identité, fiches de section | — |
| 5 | Prévisualisation | Script | storyboard grossier, distribution, minutage, échantillons | **script** et prévisualisation (Franco) |
| 6 | Revérification des faits | Recherche | rapport de contrôle | — |
| 7 | Voix et minutage | Son (Colab, lancé par Franco) | WAV par segment, minutage mot par mot | **audio** (Franco), voix choisies (son) |
| 8 | Visuels et montage image | Production (images Gemini faites par Franco) | découpage, animatique, rendu Remotion | **production** (Franco) |
| 9 | Bruitages, musique, mixage, vérification audio | Son (seconde passe) | 5 stems et mixage final | — |
| 10 | Contrôle final des faits | Recherche | `05_controle-final.md` | — |
| 11 | Contrôle qualité, publication, corrections | non attribué | titre, miniature, description et sources | — |

```
Franco ─sujet─► RECHERCHE ─faits─► SCRIPT (plan ✋) ─v1─► SON adaptation ⇄ SCRIPT
                                                              │
                                     prévisualisation ✋ ◄────┘
                                              │
                         revérification des faits (RECHERCHE)
                                              │
                         SON : voix Colab + minutage ✋
                                              │
                         PRODUCTION : découpage → animatique → images (Franco) → rendu ✋
                                              │
                         SON 2e passe : bruitages, musique, mixage
                                              │
                         contrôle final des faits → contrôle qualité → publication (non attribué)
✋ = validation humaine
```

---

## 6. Ce que les briefs reprennent de l'ancien pipeline ou d'hypothèses dépassées, sans nécessité

1. **Des réglages mesurés sur Zehon, une chaîne française gelée.** Le brief script reprend :
   - la longueur des phrases (8 à 18 mots) ;
   - le plafond d'environ 40 chiffres ;
   - la limite de 5 répétitions pour une même transition.

   Ces valeurs ont été mesurées en français, avec une seule voix calme. Il faut les remesurer sur Whose Dime en anglais, et non les reprendre telles quelles.
2. **Le style « gravure, encre marine sur papier crème » du prototype.** Il découle de l'ancienne palette D28. Franco veut une nouvelle identité, avec des personnages en sticker : ce style ne sert pas de référence.
3. **Le bilinguisme EN + FR**, présent dans les briefs recherche et production :
   - noms de fichiers en français ;
   - banque de formulations en français ;
   - piège « milliard » ;
   - versions FR ;
   - contrôle de débordement des textes français.

   Le lancement se fait en anglais seul. Ces éléments passent au rang d'option future et ne sont plus construits au départ.
4. **Le minutage refait par Whisper après la synthèse vocale.** L'ancien pipeline transcrivait sans connaître le texte, puis alignait. Le texte exact étant connu, un **alignement forcé** sur le script est plus sûr qu'une transcription. Je vérifierai les outils disponibles avant de le proposer.
5. **La génération d'images par API**, que le brief production traite comme une question ouverte. Elle n'est plus d'actualité : Franco a tranché, les images se font à la main dans l'application Gemini, sans limite de nombre. Il reste à concevoir une étape « lots de prompts → dépôt par Franco → rangement et verrouillage automatiques ».
6. **Un empilement de contrôles hérité de l'ancien système**, que Franco juge bridant. Le brief recherche prévoit trois contrôles des faits :
   - après le script ;
   - après l'adaptation par le son ;
   - après le montage.

   Le principe à garder est celui de la phase 0 : contrôle strict des faits, mais sans dupliquer les passages ni brider la partie créative.
