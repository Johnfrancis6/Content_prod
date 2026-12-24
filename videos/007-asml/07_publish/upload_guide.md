# Mise en ligne de la 007-asml (guide pour Franco)

Bloc D, session 1, 2026-12-24. Je ne publie rien : c'est toi qui mets la vidéo en ligne dans YouTube Studio, sur ordinateur. Tout est dans le dossier Drive `videos/007-asml/00_PUBLISH/`.

## Avant de publier : une vérification
La partie sur Washington (17:04 à 17:35) dit qu'à Noël, le président n'avait pas encore dit s'il signait. **Le jour de la mise en ligne, demande-moi de revérifier** : une signature ou un veto oblige à refaire la phrase, ou à enlever cette partie.

## Les fichiers
| Quoi | Fichier dans `00_PUBLISH/` |
|---|---|
| Vidéo finale | `007-asml_final.mp4` : 18 min 19 s, 1080p, voix + 82 bruitages, sans musique |
| Miniature principale + variante | `thumbnail.png` (A, cheveux noirs), `thumbnail_C.png` (« NOBODY ELSE »), 1280 × 720 ; `thumbnail_B.png` (« ONLY ONE ») en réserve |
| Sous-titres anglais | `subtitles_en.srt` |
| Sous-titres français | `subtitles_fr.srt` |
| Piste audio française (**pas encore écoutée par toi**) | `audio_fr.m4a`, et `audio_fr.wav` si YouTube refuse le premier : 18 min 19 s, même durée que la vidéo, mêmes bruitages |
| Description | `description.txt` (15 chapitres, sources, 3 hashtags) |
| Suite des sources | `pinned_comment.txt` : à coller en commentaire, puis à épingler |
| Titres | `titles.txt` |

## Pas à pas dans YouTube Studio
1. **Créer → Importer des vidéos** → `007-asml_final.mp4`.
2. **Titre** : `Why China Can't Copy ASML`
3. **Description** : colle tout `description.txt`. YouTube crée les chapitres tout seul.
4. **Miniature** : `thumbnail.png`.
5. **Playlist** : « Company stories ».
6. **Public** : « Non, cette vidéo n'est pas conçue pour les enfants ».
7. **Plus d'options** :
   - **Contenu modifié** : **Non**, ta décision pour la chaîne (D-79, D-84 Q15). « Bob » est inventé : c'est écrit à l'écran et dans la description. Tu peux cocher « Oui » par prudence.
   - **Langue** : anglais. **Sous-titres** : « Importer un fichier » → « Avec code temporel » → `subtitles_en.srt`.
   - **Catégorie** : Éducation.
   - **Tags** : `ASML, China chips, EUV lithography, EUV machine, semiconductors, Zeiss, chip war, TSMC, Huawei, company story`
8. **Écran de fin** : de **18:09 à 18:19**. Une **vidéo** à gauche, sur la page raturée (la 006 sur OpenAI si elle est en ligne, sinon la 003 sur Nvidia), et **S'abonner** à droite, sur le bois. Les dates restent visibles au milieu.
9. **Vérifications** : attends la fin des contrôles de droits d'auteur. Tous les bruitages sont en CC0, il n'y a pas de musique.
10. **Test & Compare** (si ton compte l'a) : les miniatures A et C.
11. **Visibilité** : d'abord **Non répertoriée**. Écoute-la une fois en entier, puis passe-la en **Publique**.
12. **Commentaire épinglé** : colle `pinned_comment.txt`.

## Ajouter le français (facultatif, avant ou après la publication)
Écoute d'abord `audio_fr.m4a` en entier. La version anglaise n'attend pas le français. Les textes à l'écran restent en anglais.
1. YouTube Studio, sur ordinateur → **Langues** → choisis la vidéo → **Ajouter une langue** → Français.
2. **Sous-titres** : importe `subtitles_fr.srt` (« Avec code temporel »).
3. Ligne **Doublage** : importe `audio_fr.m4a`. S'il est refusé, prends `audio_fr.wav`. Je n'ai pas pu vérifier la liste des formats acceptés. Si un doublage automatique français existe déjà, supprime-le avant.
4. Pas de ligne « Doublage » ? Ton compte n'a pas les fonctionnalités avancées de YouTube : mets seulement les sous-titres.

## Après la mise en ligne
- Colle-moi le lien de la vidéo : je note qu'elle est publiée.
- À **J+2, J+7, J+28** : relève tes chiffres avec `docs/v3/audience_template_fr.md`.
