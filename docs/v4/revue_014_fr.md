# Revue du processus après la 014 (2 janvier 2027)

**En bref.** La 014 a coûté environ 282 $ en équivalent de tokens. Près de 8 dollars sur 10 ont servi à **lire et relire**, pas à produire. Avec cinq réglages, je vise 130 à 160 $ pour la 015, sans toucher à la qualité de l'image.

*Les montants sont les estimations affichées par chaque session, pas une facture : ce que tu paies dépend de ton abonnement. La session de préparation du nouveau système et celle des miniatures 015 et 016 ne sont pas comptées.*

## 1. Où sont partis les tokens
| Poste | Coût | Part |
|---|---|---|
| Six blocs animés (9 min 23 de film) | 96 $ | 34 % |
| Sessions centrales (ancienne 70 $, actuelle 11 $) | 81 $ | 29 % |
| Session kit : animatique refusé, décors, personnages, hook | 60 $ | 21 % |
| Son (voix, hook, mixage final) | 22 $ | 8 % |
| Sujet, recherche, script, lecteur | 22 $ | 8 % |

L'ancienne centrale a aussi construit le système et choisi les sujets : tout n'est pas dû à la 014.

**Par nature :** charger du texte ou des images en mémoire 46 %, relire la conversation 32 %, écrire 22 %. Une session longue coûte donc cher à chaque message, même court. Fabriquer la vidéo finale ne coûte presque rien : c'est la machine qui calcule.

## 2. Ce qui n'aurait pas dû coûter autant
1. **Une centrale ouverte pendant deux jours.** Elle relisait tout à chaque message. La nouvelle a mené la seconde moitié du film pour 11 $.
2. **L'animatique complet de 8 chapitres, refusé.** Le style n'était pas encore validé. Son coût exact n'est pas isolé des 60 $ de la session kit.
3. **Les pages qui tournent d'un bloc sur l'autre.** Chaque bloc attendait la première image du suivant. Quatre blocs ont refait leur dernière page (b02, b03, b04, b06).
4. **Réveiller une vieille session pour un détail.** Après une longue pause, elle recharge toute sa mémoire : environ 2 à 3 $ pour corriger une seconde de la partie 4.
5. **Les mêmes défauts corrigés bloc après bloc :** mains détachées du bras, barbe de Sam, textes cachés par un doigt.
6. **Le son du hook mixé trois fois,** parce que l'image changeait encore.
7. **Mes remarques sur la partie 7, arrivées trop tard.** Il a fallu une deuxième version.

Et six heures perdues : la limite de 5 heures a coupé le travail à 10 h 30. Elle revenait à 13 h 10, mais rien n'a repris avant 16 h 20.

## 3. Les cinq réglages proposés
1. **Des sessions courtes.** Une par tâche, fermée à la livraison. Une petite correction tardive va dans une session neuve, avec une consigne de dix lignes.
2. **Plus d'animatique complet.** Un échantillon de 15 secondes pour le style, puis une seule planche dessinée de tout le film.
3. **Quatre validations pour toi au lieu d'une par bloc :** miniature et titre, script, hook avec la planche du film, film final.
4. **Des blocs de 2 minutes environ, indépendants.** Le kit prépare toutes les premières images avant l'ouverture des blocs. Les blocs de moins d'1 min 30 ont coûté 11 à 13 $ la minute, les plus longs 8 à 10 $.
5. **Un contrôle automatique des défauts connus** (mains, textes cachés, taille des étiquettes) avant chaque calcul, et un seul mixage du son, sur l'image définitive.

## 4. Organisation du système
| Point | Constat | Proposition |
|---|---|---|
| État du travail | noté à 4 endroits ou plus (tableau, CENTRAL, continuité, notes) | un seul tableau ; `notes.json` garde seulement tes mots |
| `STATE.md` | périmé : il parle encore de la 003 et de la 004 en production | le réduire à dix lignes, mises à jour à chaque fin de vidéo |
| Règles | les sessions v4 doivent encore lire des cartes v3 | tout fusionner dans `docs/v4/`, archiver v3 |
| Contrôle `wd-ci` | affiche des centaines de lignes sur les vieilles vidéos | n'afficher que les erreurs et la vidéo en cours |
| Écran de fin | oublié : rien n'est réservé sur la dernière image | 8 secondes prévues dès le script |

**À supprimer :** l'animatique complet, les mixages provisoires du hook, les versions intermédiaires sur Drive, les messages « reçu ».

**À garder :** la vérification des faits, la planche dessinée avant le calcul, le kit de personnages et de décors, et deux blocs en parallèle. Les trois derniers ont été livrés en 45 à 55 minutes chacun, corrections comprises.

## 5. La baisse après 3 minutes
Ce que tu as senti se voit dans le film :
- la musique énergique s'arrête à 2 min 44 et ne revient qu'à **9 min 43** ;
- de 3 min 19 à 5 min 42, on explique longtemps, sans enjeu personnel pour le spectateur.

**Ta règle est déjà inscrite (D-181) pour la 015 :** au moins quatre pics après la troisième minute, séparés de 2 minutes au plus. Chaque pic réunit au moins deux éléments parmi : un retournement, une image spectaculaire, un rire, un enjeu pour le spectateur, une montée de la musique. Le script les liste avec leur heure, le lecteur les vérifie, et le son les porte.

Je ne mesure pas la dopamine : la courbe de rétention YouTube, à J+2 et J+7, dira si les spectateurs ont décroché au même endroit.

## 6. Objectif pour la 015 (estimations)
| | 014 | 015 visée |
|---|---|---|
| Coût équivalent | 282 $ | 130 à 160 $ |
| Durée, pauses comprises | environ 35 h | une journée |
| Validations de ta part | une douzaine | 4 |

L'économie vient surtout de la centrale et du kit, qui existe déjà. Les blocs resteront le premier poste : c'est là que se fait la qualité.
