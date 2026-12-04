# Bible de la chaîne Whose Dime — v1 (2026-12-04, finale pour la construction ; document vivant, D-20)

Document unique que tous les agents consultent. Rédigé en français pour Franco. La version de travail destinée aux agents sera traduite en anglais au moment de la construction.
**Principe (D-20)** : cette bible fixe les règles (sources, interdits, politique YouTube, narrateur). Les listes et banques qu'elle contient sont des **points de départ**, pas des modèles : le style, les composants et les formulations changent d'une vidéo à l'autre selon l'histoire, et la bible est réajustée en continu.

Statut des éléments : **[décidé]** par Franco · **[proposé]** à valider · **[à définir]** en session de style ou sur la vidéo pilote.

---

## 1. Mission et promesse
- **[décidé]** Whose Dime raconte, sous forme d'histoires, comment les entreprises sont financées, valorisées, rachetées ou s'effondrent. Chaque vidéo répond à une question : **qui a payé ?**
- **[proposé]** Promesse au spectateur : « tu comprendras où est allé l'argent, et ce sera la vérité, documents à l'appui ».
- **[décidé]** Format : vidéos de 10 à 12 min en 16:9, en anglais. Pas de Shorts pour l'instant.
- **[proposé]** Public : anglophone, curieux, sans formation financière. Tout terme technique est expliqué la première fois qu'il apparaît.

## 2. La signature humaine visible
C'est la protection contre la politique YouTube : l'évaluation porte sur la chaîne entière, et un contenu « interchangeable d'une vidéo à l'autre » n'est pas monétisé.
- Des sources primaires **montrées à l'écran**, surlignées, à au moins **[proposé] 3 moments** par vidéo, et citées dans la description.
- Des graphiques de flux d'argent conçus pour chaque histoire.
- Une structure, une accroche et une palette d'ambiance différentes d'une vidéo à l'autre (§5).
- Les choix de Franco, visibles et datés : plan, script, audio et montage validés (journal de validation).

## 3. Le narrateur
- **[décidé]** Une voix générée et fixe, l'identité sonore de la chaîne, distincte de toutes les voix de personnages.
- **[proposé]** Caractère : un conteur curieux, précis, à l'humour sec, qui s'étonne avec le spectateur. Il suit l'argent comme un enquêteur suit une piste.
- **Il ne fait jamais** (règle de politique YouTube, problème F1) :
  - donner un conseil d'investissement, une recommandation d'achat ou de vente, ou une prévision de rendement ;
  - se présenter comme expert, conseiller, analyste ou titulaire d'un diplôme ;
  - parler de sa propre vie (« when I worked at… ») ;
  - imiter une personne réelle.
- **[proposé] Tournures interdites** (liste de départ, à enrichir à l'écoute) : « you should invest », « this stock will », « guaranteed », « as a financial expert », « smash that like button », « in today's video », « without further ado », « buckle up ».
- **[à définir]** Tournures signature : 3 au maximum, et chacune au plus une fois par vidéo. Choisies à l'écoute sur la vidéo pilote.
- Interprétation : guide tenu par le son, construit à l'écoute à partir des tons de référence.

## 4. L'écriture
- **Écrire pour l'oreille** : la vidéo doit se comprendre sans l'image. Un seul chiffre par phrase, rendu concret (« enough to pay every teacher in Ohio for a year »).
- **[à définir sur la vidéo pilote]** Longueur des phrases, débit (mots par minute mesurés sur Qwen en anglais), plafond de chiffres par vidéo.
- **Accroche** : point de bascule avant 15 s, accroche complète en 40 s au plus. Pas de salutation. Le type change à chaque vidéo. Elle tient la promesse du titre et de la miniature.
- **Relances** : une toutes les 60 à 90 s (nouvelle question, retournement, révélation, changement de point de vue).
- **Le fil « qui a payé ? »** est posé dans l'accroche, entretenu par les relances, résolu à la fin. Le payeur peut surprendre.
- **Dialogue** : **[décidé D-19]** 10 à 25 % du temps, ajustable selon l'histoire. Il est confié à des **archétypes** (le fondateur, la banquière, le retraité dont le fonds de pension a payé…), ne porte aucun chiffre sourcé, et chaque scène reconstituée est signalée à l'écran.
- **Personnes réelles** : elles ne parlent qu'à travers leurs **citations documentées**, lues par le narrateur avec un changement de ton. Pas de dialogue inventé pour elles.
- **Niveaux d'incertitude** **[décidé]** (la règle : un fait non établi est toujours attribué). **Les formulations sont des exemples, pas une banque imposée (D-20)** :

| Niveau | Ce que c'est | Exemples de formulation |
|---|---|---|
| Fait (`F`, verified) | Documenté, source primaire ou deux sources de référence | formulation directe |
| Allégation (`F`, allegation) | Affirmé par une partie, non jugé | « according to the lawsuit… », « the SEC alleged… », « prosecutors claimed… » |
| Couleur A | Documenté (pièce de procès, témoignage sous serment) | « in an email later shown in court… » |
| Couleur B | Presse de référence, sources anonymes | « people close to the deal told the Journal… » |
| Couleur C | Rumeur dont la circulation est documentée | « word on the Street was… », « the rumor in the trading pits… » |
| Couleur D | Légende, démentie ou non sourcée | « legend has it… except the paperwork tells a different story » |

## 5. La structure et la variété
- **Pas de gabarit.** La structure naît de la tension propre à chaque histoire. L'agent script justifie son choix dans le plan.
- **Répertoire de procédés** (ce sont des outils à combiner, pas des modèles) **[proposé]** :
  - chronologique ;
  - ouverture au cœur de l'action (in medias res) ;
  - à rebours (on part de l'effondrement) ;
  - suivre un seul dollar ;
  - deux camps face à face ;
  - enquête menée par une question ;
  - compte à rebours ;
  - un objet qui traverse l'histoire ;
  - le point de vue du payeur.
- **Empreinte d'une vidéo** (`fingerprint.json`) :
  - type d'accroche ;
  - procédé principal ;
  - point de vue ;
  - type de fin ;
  - palette d'ambiance dominante ;
  - morceau de musique principal ;
  - gabarit de la miniature ;
  - forme du titre.
- **[décidé D-13]** Pas de règle bloquante sur les 4 dernières vidéos. **[proposé]** L'empreinte reste tenue comme simple journal, pour que l'agent script voie ce qui a déjà été fait et varie de lui-même (la politique YouTube juge la chaîne entière).
- **[décidé]** Une même intro ou outro est permise par YouTube. **[proposé]** Pas d'intro fixe ; un court motif sonore de fin suffit.

## 6. La charte visuelle
- **[décidé D-14]** **Système mixte** : images Gemini (générées à la main par Franco) et code Remotion, dosés scène par scène avec la production. Exemples : décor en image et interface animée en code ; image servant de base à des dessins animés en code ; personnages en code. Condition : la qualité doit être au niveau.
- **[décidé]** Personnages en **sticker** : des découpes posées sur les décors. Références : `inputs/style/sticker_reference_01.png` (inspirée de Crayon Capital) et `inputs/style/standing_reference_02.png` (personnage debout). **[décidé D-22]** Le rendu (corpulence, style) dépend du contexte de chaque vidéo et se fixe à sa direction artistique ; la corpulence de cast v2 sert de base pour l'instant. Essai Remotion le plus récent : `docs/previews/compare_cast_v2.png` (corpulence alignée sur la référence 02).
- **[décidé 2026-12-04]** Franco écarte le rendu « sticker détouré avec liseré blanc ». Le style retenu est **proche de la référence** : cartoon dessiné à la main, grosse tête ronde, petits yeux en point, sourcils très expressifs, contours brun foncé irréguliers, aplats avec ombrage doux, éclairage dramatique (lampe, cône de lumière), documents griffonnés. Aperçu : `docs/previews/founder_v2.png`.
- **Ce qui reste propre à Whose Dime** **[proposé]** :
  - **des personnages originaux, choisis par casting pour chaque vidéo** (D-15) : pas de troupe fixe ; jamais les personnages ni les décors récurrents d'une autre chaîne ;
  - **une couleur réservée à l'argent** pour les flux, les compteurs et les surlignages ;
  - **la pièce (le « dime ») comme objet fil rouge**.
- **[à définir]** En session de style : la grammaire commune du dessin (trait, proportions de base, bouches, sourcils, poses). **Chaque vidéo** produit ensuite ses planches de personnages au casting (D-15).
- **Palette** **[à définir]** : la palette crème et marine de l'ancien système est exclue. Une palette de base, plus la couleur argent, plus un « colour script » par vidéo (l'ambiance de chaque section, conçue à l'étape du plan).
- **Typographie** **[à définir]** : une police de titre et une police de texte, sous licence libre, embarquées (`@fontsource`).
- **Images générées** :
  - pas de texte lisible (les documents sont griffonnés, comme dans la référence) ;
  - pas de logo ;
  - pas de personne réelle ;
  - les stickers sont générés sur un fond uni pour le détourage.
- **Caméra** : chaque mouvement a une raison (émotion, révélation, contexte). Les valeurs de plan et le mouvement sont choisis au découpage par la production, d'après l'intention du bloc. On tient sur un plan après chaque impact. Les flux d'argent vont toujours dans le même sens à l'écran au sein d'une vidéo.
- **Documents réels** : de vrais documents primaires (dépôts auprès de la SEC, pièces de tribunal, rapports annuels), en capture, avec le passage clé surligné dans la couleur argent, et la source indiquée à l'écran.

## 7. L'identité sonore
- **[décidé]** Le narrateur (fixe) et les voix des personnages, choisies **au casting de chaque vidéo** (D-15), créées à partir d'échantillons ElevenLabs (offre payante), puis générées par Qwen3-TTS.
- **[décidé D-24]** Pas d'audition : pour chaque personnage, l'agent son rédige une **fiche de style de voix** (genre, âge, accent, timbre, débit, mots clés de recherche ElevenLabs, phrase d'échantillon). Franco cherche la voix sur ElevenLabs et génère l'échantillon. Le narrateur a sa propre bibliothèque de clips de tons, fixe pour la chaîne.
- **[proposé]** 6 tons de référence pour chaque voix : `calm, tension, irony, reveal, hook, question`. Cette liste est la seule acceptée.
- **[proposé]** Un motif sonore « pièce qui tombe » sur la résolution de « qui a payé ? ». Une palette de bruitages : papier, pièces, tampons, téléphone, clavier.
- **[proposé]** La musique vient de la bibliothèque audio de YouTube, sans attribution requise. Elle est choisie pour chaque histoire, et le même morceau n'est jamais principal deux vidéos de suite.
- **Niveaux** : voix vers −16 LUFS ; mixage final à −14 LUFS intégré, avec des crêtes réelles sous −1 dBTP.

## 8. Les règles de sources
- **Jamais de mémoire.** Un fait n'existe que s'il vient d'une source lue pendant la recherche. « Inconnu » est un résultat valable.
- **Hiérarchie** :
  1. sources primaires (SEC/EDGAR, rapports annuels, pièces judiciaires, communiqués officiels, données des régulateurs) ;
  2. presse de référence ;
  3. tout le reste, seulement pour le contexte.
- Une source payante qui n'a pas été lue en entier ne prouve rien.
- Chaque chiffre, nom, date ou citation affiché ou prononcé renvoie à un `F` ou à un `C`. Tous les calculs sont faits par du code, et leur formule est conservée.
- La description de la vidéo liste toutes les sources citées.
- Une erreur publiée est corrigée publiquement (commentaire épinglé et description) et inscrite au journal d'erreurs, qui enrichit la liste des pièges.

## 9. Les interdits
1. Une image générée réaliste d'une personne réelle, dirigeants compris.
2. La caricature ou l'imitation d'une personne réelle, **miniatures comprises**.
3. Du texte, un logo ou un chiffre dans une image générée.
4. Un faux document présenté comme vrai. Un document généré est forcément griffonné et illisible.
5. Un conseil financier, ou un narrateur qui se présente comme expert.
6. Un chiffre, un nom ou une date sans identifiant de fait.
7. Du dialogue inventé pour une personne réelle.
8. Reprendre un élément propre à Crayon Capital ou à une autre chaîne : personnages, palette, formules, habillage.
9. ~~Une structure, une accroche ou une miniature reprise d'une des 4 dernières vidéos~~ (retiré, D-13). Reste interdit : une miniature ou un titre copié d'une autre chaîne.
10. Une capture d'article de presse qui va au-delà d'une courte citation sourcée.
11. Un son, une musique, une police ou une voix absent du registre des licences.
12. Effacer à la main un filigrane ou une métadonnée de provenance (Gemini, ElevenLabs).

## 10. La déclaration du contenu IA
- La déclaration est obligatoire pour un contenu réaliste qui montre un événement qui n'a pas eu lieu, ou une personne réelle. Ces deux cas sont exclus par les interdits.
- Les personnages en sticker ne sont pas réalistes : ils ne demandent pas de déclaration.
- **[proposé]** Cocher la case « contenu modifié ou généré » dans YouTube Studio dès qu'il y a un doute. La politique officielle précise que cette déclaration ne limite ni l'audience ni la monétisation.
- La page « À propos » de la chaîne explique comment chaque vidéo est faite : recherche documentaire, script, validation humaine, voix et images générées.

## 11. Méthode de travail (D-23, pratiques de studio)
- Franco est le **showrunner** ; l'orchestrateur est le **producteur**.
- Pré-production lourde avant toute fabrication : plan, casting, colour script, planches, lecture à voix haute provisoire, story reel en deux tours.
- **Braintrust** : une relecture critique indépendante, qui décrit des problèmes sans imposer de solution.
- Relecture juridique dès le story reel, puis contrôle final.
- Chaque remarque est suivie jusqu'à sa clôture (`notes.json`) ; l'image est verrouillée avant le son.
- Détail : `docs/research_studio_practices.md` et `docs/phase4_specification.md`.

## Journal de la bible
- 2026-12-04 — v1 : casting par vidéo (D-15, D-24), système mixte (D-14), listes = points de départ (D-20), méthode de studio (D-23).
