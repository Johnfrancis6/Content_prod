# 008 · Packaging version 2 : l'essai des nouvelles règles (26/12/2026)

Premier essai du nouveau packaging (D-132). Le titre choisi par Franco reste : *Elon Musk Lost a Deal With Himself*.

## Ce que montrent les vidéos qui ont marché
Vues relevées par l'API YouTube (24 et 26/12), miniatures regardées ; les vidéos elles-mêmes n'ont pas été vues.
| Vidéo | Vues | Ce qu'on retient |
|---|---|---|
| [CBC News](https://youtu.be/WRi--mSEP_Y) | 713 490 | Musk au centre, une entreprise de chaque côté, un jeu de mots |
| [How They Make Billions](https://youtu.be/AyAQ3Bkxamo), 3 750 abonnés | 1 566 952 | aucun visage : une fusée ouverte, une flèche, un chiffre |
| [Mr. Gulfstream](https://youtu.be/9Rs4wAuDavM), 8 630 abonnés | 162 905 | 2 mots énormes à gauche, le visage à droite |
| [Finance Bureau](https://youtu.be/gVxJciQalBE) | 103 712 | deux immeubles cassés, Musk entre les deux, 2 mots en haut |

Lecture de l'agent (pas une preuve) : une seule idée, 2 ou 3 mots énormes, un fond simple. La fusée ouverte appuie la 5e miniature « un objet, un chiffre ».

## Règles de texte (proposées)
- 2 à 4 mots, en anglais, qui posent une question ou annoncent un choc. Ils ne répètent pas le titre.
- Une moitié pour le texte, une moitié pour le sujet. Jamais sur un visage.
- Rien en bas à droite : YouTube y affiche la durée.
- Lisible à 160 px de large. Le texte est ajouté par l'agent, pas par Gemini.

## Les 5 miniatures
| N° | Type | Image | Texte | Titre associé |
|---|---|---|---|---|
| 1 | Curiosité | déjà faite (B1) : Musk, bras croisés, la chaîne casse entre l'usine et la fusée | WHO SAID NO? (ou NO DEAL) | Elon Musk Lost a Deal With Himself |
| 2 | Exagération | deux Musk géants se disputent une voiture-fusée, qui se déchire | MUSK vs MUSK | Elon Musk Lost a Deal With Himself |
| 3 | Profil | l'étudiant de la chaîne serre sa pièce, deux mains géantes la tirent | WHOSE MONEY? | If You Own Tesla, This Deal Was About Your Money |
| 4 | Inspirée (la fusée ouverte) | une voiture rouge coincée dans une fusée trop petite, une flèche | WHY NOT? | Tesla SpaceX Merger Explained: Why It Was Called Off |
| 5 | Un objet, un chiffre | une voiture rouge pend au bout d'une chaîne qui casse | −$168B | Tesla Lost $168 Billion in One Day. Here's Why. |

Vérité : n° 1, la vidéo dit clairement que personne ne sait qui a dit non en premier. N° 5, « environ 168 milliards », fait F005 ; ne jamais écrire « record ».

**26/12 : les 5 sont faites**, Drive `07_publish/thumbnails/thumb_N1.png` à `thumb_N5.png` (images 2 à 5 : Franco, Gemini). Netteté contrôlée, texte lisible en petit. **Choix de Franco : 1, 2 et 4 en ligne** (« 124 ») ; 3 et 5 en réserve. Proposition de l'agent : n° 2 par défaut, avec *Elon Musk Lost a Deal With Himself* ; n° 1 avec *Musk Wanted This Merger. He Wasn't in the Room.* (son titre de secours) ; n° 4 avec *Tesla SpaceX Merger Explained: Why It Was Called Off*. Le personnage de la n° 3 n'est pas l'étudiant de la photo de profil (homme plus âgé, dégarni) : à trancher par Franco.

## Titres, un par famille
- **Profil** : If You Own Tesla, This Deal Was About Your Money
- **Recherche** : Tesla SpaceX Merger Explained: Why It Was Called Off (« explained » et « called off » sont proposés par la recherche YouTube, relevé le 26/12)
- **Réponse à la miniature** : Elon Musk Lost a Deal With Himself
- **Actualité** : Tesla Lost $168 Billion in One Day. Here's Why.

## Description
```
Elon Musk runs Tesla and SpaceX, and he wanted to put them together. So why was he told to wait outside while others negotiated, and why did it all end with no deal?

0:00 No deal
0:28 Three deals that worked
2:48 Whose money is it?
4:25 Behind the closed door
6:14 The vote
7:43 The day it ended

Go further
Tesla's official notice: https://www.sec.gov/Archives/edgar/data/0001318605/000162828026077532/tsla-20261207.htm
Musk's call with analysts: https://www.webull.com/news/15783512364493824
The timeline (Quartz): https://qz.com/how-tesla-and-spacex-came-close-to-merging-and-then-didn-t-a-timeline

Voices are synthetic; people are drawn as cartoons. Not financial advice. All sources: pinned comment.

#Tesla #SpaceX #ElonMusk
```
Temps relevés sur l'animatique v1, à refaire si le montage change. Les trois liens sont à ouvrir à la main avant la publication.
