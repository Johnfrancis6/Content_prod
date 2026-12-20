# 003-nvidia · D 3 — corrections d'animation (v4 → v5), 2026-12-20

Image finale v5 : Drive `videos/003-nvidia/05_production/003-nvidia_final_v5_1080p.mp4` (même durée, même voix, même découpage que la v4 : le timing n'a pas bougé).
Méthode : planche de 3 images par plan (235 plans) tirée de la v4, défauts relevés, corrections dans `05_production/direction/Snn.json`, rendu du seul bloc, nouvelle vérification en images.

## Correction générale (outil)
- La caméra « sur un personnage » visait sa position de départ, sans tenir compte de sa marche : gros plan de Jensen à moitié hors cadre (0:22, 12:42). `make_shots.py` et `check_v3.py` suivent maintenant le marcheur.
- Le thermomètre de la bourse (à droite) était coupé en bas de l'écran dans S04 à S09 : remonté.

## Par bloc
- **S01** : « +31.5% » coupé au bord ; le café du trader vole maintenant sur sa chemise (« a very nice shirt » visible) ; « OUT. » sans cartes coupées au-dessus ; le journal du tableau dit « Financial Times » (la voix cite le FT) ; calendrier « NOV » identique sur toutes les pages ; note « Silicon Valley · Wall St · White House » dans le cadre.
- **S02** : textes du tableau noir entiers (« NVIDIA », « also always ») ; étiquettes des trois fondateurs lisibles (celle de Jensen était hors écran) ; tête de Jensen entière sous « LESSON 1 » ; la question à l'écran suit la voix (« How does Nvidia actually make its money? ») ; plans du profit sans morceaux de cartes.
- **S03** : l'écran du joueur montrait un graphique boursier → un petit jeu de plateforme ; joueur jeune (la voix dit « his game ») ; baies de serveurs avec voyants ; vraie radio des poumons ; carte « 33 years » dans le cadre.
- **S04** : les 2 conditions secrètes sont noircies sur les lignes 6 et 7 (les barres étaient sous la liste) ; « Jensen HUANG » / « Alice HUANG » entiers ; « Washington » entier ; la convocation du grand jury tape à côté de la tête de Jensen, plus sur son visage ; années, carton et dates dans le cadre.
- **S05** : l'assiette « intacte » est posée à plat sur la table (c'était un disque debout) ; cartes du NYT qui ne se chevauchent plus.
- **S06** : Jensen visible pendant qu'il écrit ses excuses ; le post vient de « President Trump » (au lieu d'un post sans auteur) et la citation tient dans le cadre ; cartes écartées du thermomètre ; tableau récapitulatif entier à la fin.
- **S07** : le compteur de jours passe à 6 pour les résultats (« five days after ») ; carte « Colette Kress » dans le cadre ; baies de data centers derrière « $107.6B ».
- **S08** : les appels de la Maison-Blanche arrivent chez Harvey Jones, le président du conseil (avant : un inconnu barbu) ; notifications et cartes dans le cadre ; citation de Steven Cheung entière.
- **S09** : pendant l'audition, Jensen reste de dos face à la commission, sauf dans ses gros plans (il passait de face au milieu) ; cartes « behind closed doors », acte d'accusation, « +4 cents » sans coupure ni carte périmée.
- **S10** : le petit Jensen tient son balai (« from a mop ») ; titres et carte finale dans le cadre.

## Vérifications
- E7 (`check_v3.py` sur la v5) : 0 échec ; le noir à 2:47 est l'écran noir voulu.
- E3 (sous-agent indépendant sur les 245 textes) : voir `05_production/checks/E3.json`.
