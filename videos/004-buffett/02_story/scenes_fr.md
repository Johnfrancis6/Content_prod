# 004 · Les scènes, phase par phase (écrites par l'agent, D-100)

*20 décembre 2026. Construit sur `synopsis_fr.md` (V2) et `facts.json` v2. À relire par Franco avant le bloc C : change, barre ou ajoute ce que tu veux, ici ou dans le chat.*

## Les règles de ces scènes
- **On montre, on ne bavarde pas.** Dans chaque phase, quelqu'un fait quelque chose : marcher, signer, compter, porter, fermer une porte. Personne ne parle face caméra. Buffett et les autres **miment** ; leurs mots passent par la **voix commune**, hors champ (D-99).
- **Narration calme, un peu ludique** : le narrateur raconte posément, avec une petite pointe d'humour par partie (indiquée « ludique »), jamais une blague par phrase.
- **Une phase = une idée = une animation à part** (4 à 20 s), rendue et vérifiée seule, puis assemblée. Code de phase : `A1`, `A2`…
- **Trois traitements**, alternés pour que l'œil ne se lasse pas :
  - **2D** : les personnages « sticker » qui jouent la scène.
  - **3D** : objets en volume, rendu « toon » avec contours épais et aplats pour rester dans le style de la chaîne (testé ici le 20/12) ; les personnages 2D peuvent passer devant.
  - **DÉCOR** : un décor dessiné à la main **dans le style de la chaîne** (traits épais, aplats, simple et ludique, comme les personnages), généré par toi avec Gemini (prompts dans `05_production/prompts/gemini_004_fr.md`), animé en couches avec un léger mouvement de caméra.
- Le fil rouge : le plateau télé de 1985 (B), coupé au milieu de la phrase, repris en F et à la fin.

Durée visée : 15 à 17 min. Environ 42 phases.

---

## A · Hook : la règle et le brasier (≈ 1 min)
- **A1** [3D] Une tasse, une affiche, un écran de téléphone défilent sur un tapis roulant : partout, la même phrase gravée, « Rule No. 1: Never lose money ». *Narrateur* : c'est sans doute la phrase d'investisseur la plus citée au monde. *Ludique* : un dernier objet passe, un paillasson, avec la phrase dessus.
- **A2** [2D] Buffett, de dos, pose une carte géante « RULE #1 » sur un chevalet (le plan de la miniature T1). Il se tourne, content.
- **A3** [3D] Derrière lui, une pile de billets prend feu, liasse par liasse. Sur chaque liasse qui brûle, une étiquette : « Berkshire mill », « Dexter Shoe », « ConocoPhillips », « Airlines » [F010, F015, F020, F022]. Buffett, en premier plan, boit tranquillement son soda.
- **A4** [3D] Un compteur géant grimpe à travers le toit : **+5 502 284 %** [F023]. *Narrateur* : l'homme de la règle n° 1 a perdu des milliards, et il est devenu le plus grand investisseur de son temps. Alors, que voulait vraiment dire sa règle ? *(La promesse du titre est tenue en 30 s.)*

## B · Le plateau de 1985 (≈ 1 min)
- **B1** [DÉCOR] Omaha, 1985 : un studio télé aux couleurs chaudes, deux fauteuils, des projecteurs. Lent travelling avant.
- **B2** [2D] L'intervieweur, de dos, tend une fiche ; Buffett (variante 1985) s'installe, ajuste ses lunettes. *Narrateur* : sans doute sa première grande interview à la télévision nationale [F004] ; 10 000 $ placés chez lui en 1965 valent un million, et sa fortune dépasse les 500 millions [F007].
- **B3** [2D] Buffett lève un doigt. *Voix commune* : « The first rule of an investment is: Don't lose… » [F005]. **Arrêt sur image**, l'image se fige comme une vieille photo. *Narrateur* : retenez bien ce qu'il dit juste après. On y reviendra.

## C · Le garçon qui a vendu trop tôt (≈ 45 s)
- **C1** [DÉCOR] Omaha, années 1940 : une rue, une maison en bois, un ciel clair.
- **C2** [2D] Buffett enfant achète trois actions (trois petits certificats) ; il les revend aussitôt, puis regarde, la bouche ouverte, une flèche qui monte sans lui [F003]. *Ludique* : la flèche lui passe au-dessus de la tête et décoiffe ses cheveux.

## D · Un huitième de dollar (≈ 1 min 45)
- **D1** [DÉCOR] La filature Berkshire en 1964 : briques rouges, cheminées, la rivière. Plan large, fumée lente.
- **D2** [2D] Dans un bureau boisé, Stanton et Buffett (variante 1964) se serrent la main. *Voix commune* (Stanton) : « Fine, we have a deal. » Le prix flotte au-dessus d'eux : 11,50 $ [F008].
- **D3** [3D] Une enveloppe arrive par la poste, s'ouvre seule : la lettre propose **11,375 $**. Un huitième de dollar disparaît du prix, comme une miette qu'on balaie [F008].
- **D4** [2D] Buffett lit la lettre, se fige, rougit (symbole de colère) ; il prend son téléphone et achète, achète encore [F009].
- **D5** [2D + DÉCOR] Buffett court derrière une voiture ancienne, l'attrape… et ne sait plus quoi en faire. *Voix commune* : « I became the dog who caught the car. » [F009] *Ludique* : la voiture, c'est la filature, avec ses cheminées sur le toit.

## E · L'action la plus bête (≈ 1 min 30)
- **E1** [3D] Les métiers à tisser tournent de plus en plus lentement ; des bobines de fil s'arrêtent une à une.
- **E2** [2D] Juillet 1985 : Buffett, l'air triste, ferme la grande porte de la filature et pose un cadenas [F011]. *Narrateur* : la même année que son interview.
- **E3** [DÉCOR + 2D] 2010, sur un plateau de télé : Buffett soupèse une vieille action de Berkshire comme un caillou. *Voix commune* : « The dumbest stock I ever bought. » (citation exacte à vérifier au bloc C : `facts.json` n'a que « dumbest stock ») Un chiffre s'affiche : 200 milliards de manque à gagner, selon lui [F010].
- **E4** [2D] Il remplace, sur une étagère, un « mégot de cigare » par une belle boîte dorée. *Narrateur* : une entreprise formidable à un prix correct, plutôt qu'une entreprise correcte à un prix formidable [F014]. *Ludique* : il dit qu'il a « appris lentement » ; une tortue passe en bas de l'écran.

## F · La fin de la phrase (≈ 1 min 30)
- **F1** [DÉCOR] Retour au studio de 1985 : la photo figée de B3 reprend vie, la couleur revient.
- **F2** [2D] Buffett finit son geste. *Voix commune* : « …if you buy things for far below what they're worth, and you buy a group of them, you basically don't lose money. » [F006]
- **F3** [3D] Explication en objets : un panier de dix pommes achetées à moitié prix. Deux pommes pourrissent, huit brillent ; le panier entier vaut plus qu'au départ. *Narrateur* : ce n'est pas « ne jamais perdre un pari ». C'est ne jamais perdre sur l'ensemble.
- **F4** [2D] Sur un tableau, la phrase courte « Never lose money » ; Buffett barre le mot « never » et écrit la version longue à côté. *Narrateur* : la forme courte est un raccourci, dont on ne sait pas d'où il vient [F005].

## G · L'argent de qui ? (≈ 2 min)
- **G1** [DÉCOR] Omaha, 1967 : un petit immeuble de bureaux, enseigne sobre (sans logo réel) « National Indemnity ».
- **G2** [2D] Buffett signe un chèque de 8,6 millions [F012] et récupère un trousseau de clés.
- **G3** [3D] Le « float » en image : des assurés (figurants) versent des pièces dans un grand réservoir de verre. Un robinet en bas laisse partir des pièces plus tard, pour les sinistres. Entre les deux, le réservoir reste plein, et Buffett y plonge un seau pour investir [F013]. *Narrateur* : les assurés paient d'avance ; Berkshire garde l'argent en attendant.
- **G4** [3D] Le réservoir grandit à vue d'œil : **171 milliards** en 2024 [F013]. *Ludique* : le titre de la chaîne apparaît sur le réservoir : « Whose dime? »

## H · Pas un brin de réputation (≈ 1 min 30)
- **H1** [DÉCOR] Washington, septembre 1991 : une salle d'audition du Congrès, boiseries, micros.
- **H2** [2D] Buffett, président par intérim de Salomon [F028], s'assoit face aux élus (silencieux). Derrière lui, la silhouette d'une banque qui tangue : 8 000 salariés [F018].
- **H3** [2D] Buffett écrit une note à ses dirigeants ; la note s'envole et se pose sur tous les bureaux. *Voix commune* : « We can afford to lose money – even a lot of money. But we can't afford to lose reputation – even a shred of reputation. » [F019]
- **H4** [3D] Sur une balance, une montagne de billets d'un côté, une toute petite plume de l'autre : la plume l'emporte.

## I · La pire affaire (≈ 1 min 15)
- **I1** [DÉCOR] Une usine de chaussures dans le Maine, en 1993.
- **I2** [2D] Buffett paie, non pas avec des billets, mais avec des actions Berkshire (des certificats dorés) : 433 millions [F015].
- **I3** [3D] Les certificats dorés grossissent avec les années pendant que la chaussure s'use et se troue ; compteur : 3,5 milliards en 2007 [F015]. *Voix commune* : « Dexter is the worst deal that I've made. » *Ludique* : la chaussure trouée finit au musée, sous une cloche de verre.

## J · « What's Wrong, Warren? » (≈ 1 min 30)
- **J1** [3D] 1999 : des fusées marquées « .com » décollent de partout ; la petite maison Berkshire reste au sol.
- **J2** [2D] Buffett reçoit son bulletin de notes : « D », écrit par lui-même [F016]. Il hausse les épaules.
- **J3** [2D] La journaliste brandit Barron's (le nom en lettres simples, sans le vrai logo) : « What's Wrong, Warren? » [F017]. Buffett boit son soda.
- **J4** [3D] Les fusées « .com » retombent une à une ; Berkshire +36 %, le marché −37 % sur trois ans [F017]. *Narrateur* : plus de 99 % de sa fortune est restée dans Berkshire [F025].

## K · Le groupe gagne (≈ 1 min 30)
- **K1** [DÉCOR] 2008 : des puits de pétrole sous un ciel d'orage.
- **K2** [2D] Buffett achète un baril au sommet d'une montagne ; le baril dévale la pente [F020]. *Voix commune* : « The terrible timing of my purchase has cost Berkshire several billion dollars. »
- **K3** [3D] Le panier de pommes revient (lien avec F3) : une pomme pourrie, « ConocoPhillips » ; à côté, trois belles pommes, « Wrigley », « Goldman Sachs », « GE », 14,5 milliards [F021]. Le panier pèse plus lourd qu'avant. *Narrateur* : un pari perd, le groupe gagne. C'est la phrase de 1985, en action.

## L · « That was my mistake » (≈ 1 min)
- **L1** [3D] 2020 : quatre avions miniatures alignés sur une table ; Buffett (2D) les range un à un dans une boîte [F022].
- **L2** [2D] Assemblée générale : Buffett, devant une salle (figurants). *Voix commune* : « That was my mistake. » [F022] Puis il ouvre sa lettre de 2024 à un chapitre : « Mistakes – Yes, We Make Them » [F027].

## M · Le score (≈ 45 s)
- **M1** [3D] Deux colonnes de pièces montent : le marché, 39 054 % ; Berkshire, 5 502 284 %, qui crève le plafond [F023].
- **M2** [2D] Buffett glisse un chèque géant dans une boîte aux lettres marquée « IRS » : 26,8 milliards d'impôts en 2024, du jamais-vu [F024]. *Ludique* : la boîte aux lettres rote.

## Fin · Ne jamais perdre la partie (≈ 1 min)
- **Z1** [DÉCOR] La même petite maison d'Omaha, au crépuscule ; une fenêtre allumée [F026].
- **Z2** [2D] Buffett fête ses 90 ans : Cherry Coke et glace [F026]. Il sourit, souffle la bougie.
- **Z3** [DÉCOR] Le studio de 1985, vide ; les deux fauteuils. *Narrateur* : il est mort le 1er décembre 2026, à 96 ans [F001].
- **Z4** [2D + 3D] Le panier de pommes, posé sur son fauteuil. *Voix commune* rejoue la phrase entière. *Narrateur* : il a perdu souvent, mais jamais le tout. Sa règle n'était pas « ne perds jamais un pari ». C'était « ne perds jamais la partie ».

---

## Ce que ça demande au bloc C
- **Décors** : 11 décors à générer par toi (prompts, dossier et noms de fichiers dans `05_production/prompts/gemini_004_fr.md`).
- **3D** : environ 15 phases. Le module `@remotion/three` est à ajouter au projet (testé ici, pas encore installé).
- **Variantes de Buffett** à rendre : 1964, 1985, enfant.
