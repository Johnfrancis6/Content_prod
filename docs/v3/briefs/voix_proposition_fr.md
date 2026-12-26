# Les voix : proposition (26/12/2026, en attente de l'avis de Franco)

Essais : Drive `channel/voices/trial_2026-12/` (`voix_essai.mp4`, `etudiant_avec_voix.mp4`, puis version 2 : `dialogue_2.mp4`, `etudiant_avec_voix_2.mp4`). Code : `system/sound/voice_trial_2026-12/`.

## Ce que j'ai mesuré sur les 25 clips
- **Propres** : presque pas de bruit de fond. Aucun débruitage à faire.
- **Volumes inégaux** : 10 dB d'écart entre le plus fort (−17) et le plus faible (−27, femme en anglais).
- **Mélodie** : narrateur vivant (9 à 18 demi-tons) ; femme en français plus plate, surtout « émotion » (4).
- `FEMALE_FR_calm` est une copie de « tension ».
- Personne n'a écouté les clips ici : les mesures ne disent pas si une voix plaît.

## La règle proposée
1. **Nettoyage = tri et réglage, pas de nouvelles voix.** Même volume pour toutes les voix, même traitement léger. On garde le souffle et les petites hésitations : c'est ce qui garde la voix souple.
2. **Narrateur, 7 tons** : calme, explique, amusé, tension, révélation, question, accroche. Le ton amusé revient souvent, jamais deux répliques de suite ; pas sur les passages graves.
3. **Ton « conversation »** : le narrateur joue l'échange. Franco (26/12) : « on change le  tons des voix de dialogue:  quite le ton grave vers un ton legerement  aigue  presque semblable a celle du narrateur .  de  meme pour  le profil ». Donc : les questions dans sa voix, les réponses 1,2 demi-ton plus haut (la valeur est de l'agent). Remplace la baisse de 1,5 demi-ton des répliques d'hommes (D-111, D-115). Court : 2 à 4 répliques. Les hommes seulement ; une femme garde la voix de femme (D-111).
4. **Femme, 4 tons** : calme, tension, ironie, émotion. Elle dit toujours seulement les répliques de femmes.
5. **Étudiant** : la voix du narrateur, 1,2 demi-ton plus haut (même consigne de Franco).
6. Mêmes règles en français.

## À faire par Franco, plus tard et seulement s'il le veut
Refaire `FEMALE_FR_calm` et `FEMALE_FR_emotion` dans ElevenLabs (textes : `channel/voices/references_fr.md` § 4).

## Voix « mêlée » (remarque de Franco, 26/12)
« Pourquoi la voix semble mele  a  d'autre voix ». Cause probable, pas prouvée : l'outil qui change la hauteur, et des coupes au milieu d'une phrase. Version 3 : `comparaison_voix.mp4`, `etudiant_avec_voix_3.mp4`. Proposé : ne plus utiliser cet outil ; une prise par réplique ; réponses et étudiant 4 % plus rapides et plus aigus.
**Franco a confirmé (26/12) : « Non, voix propre »** sur la comparaison A, B, C. Donc : plus de `rubberband` pour changer la hauteur, une prise par réplique. Les répliques d'hommes de 008 seront refaites ainsi quand la vidéo reprend. Le reste de la règle (tons, volumes) attend son accord.
