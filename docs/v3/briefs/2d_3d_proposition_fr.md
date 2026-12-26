# Mélanger la 2D et la 3D : proposition (26/12/2026, en attente de l'avis de Franco)

Essai : la liaison entre Tesla et SpaceX qui casse, hook de 008 (0:04 à 0:12). Drive `videos/008-tesla-spacex/06_tests/3d/`.

## La règle proposée
1. **La 2D reste la base.** La 3D sert aux moments forts et aux scènes où tourner autour des choses aide à comprendre.
2. **Quantité :** 3 à 5 passages par vidéo, de 3 à 5 s chacun, soit 20 s au plus en tout. L'étudiant du premier appel est compté à part. *(Limite choisie par l'agent à cause du temps de calcul, pas mesurée sur le public.)*
3. **Quand :** quelque chose casse, tombe, s'ouvre ou se transforme ; un lieu ou un mécanisme à voir de tous les côtés ; la révélation. Jamais pour un chiffre, une carte ou une simple discussion.
4. **Le passage :** la 3D commence et finit exactement sur le cadrage de l'image 2D, avec un fondu de 0,25 s. Le mouvement de caméra démarre après le fondu.
5. **Le style :** contours noirs, aplats, mêmes couleurs, mêmes personnages et mêmes décors que la 2D. Aucun texte nouveau.
6. **Le son :** celui de l'action seulement, pas de son de transition.

## Passages proposés pour 008
1. La liaison qui casse (hook). C'est l'essai.
2. La chaise vide, au moment où Musk sort de la pièce.
3. Le vote des actionnaires.
Les passages exacts se choisissent scène par scène quand 008 reprend.

## Mesuré
Essai : 3,3 s de 3D en 960×540, 80 images calculées en environ 5 min sur 4 processeurs. L'image finale en 1080p a 4 fois plus de points : le temps de calcul final reste à mesurer.
Code : `videos/008-tesla-spacex/06_tests/blender/link3d.py` (scène), `comp3d.sh` (montage).
