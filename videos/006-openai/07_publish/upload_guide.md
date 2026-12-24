# Mise en ligne de la 006-openai (guide pour Franco)

Bloc D, session 1, 2026-12-24. Je ne publie rien : c'est toi qui mets la vidéo en ligne dans YouTube Studio, sur ordinateur. Tout est dans le dossier Drive `videos/006-openai/00_PUBLISH/`.

## Les fichiers
| Quoi | Fichier dans `00_PUBLISH/` |
|---|---|
| Vidéo finale | `006-openai_final.mp4` : 14 min 16 s, 1080p, −14,0 LUFS, crête −1,3 dBFS, voix + 119 bruitages, sans musique |
| Miniature principale + 2 variantes | `thumbnail.png` (F, le chewing-gum), `thumbnail_D.png` (« AI BUBBLE? »), `thumbnail_E.png` (« WHO FALLS FIRST? »), 1280 × 720 |
| Sous-titres anglais | `subtitles_en.srt` (226 sous-titres) |
| Description | `description.txt` (14 chapitres, 26 sources, 3 hashtags) |
| Titres | `titles.txt` |
| Piste audio française (**pas encore écoutée par toi**) | `audio_fr.m4a`, et `audio_fr.wav` si YouTube refuse le premier : 14 min 16 s, même durée que la vidéo, mêmes bruitages |
| Sous-titres français | `subtitles_fr.srt` (307 sous-titres) |

Les Shorts sont préparés par une autre session, dans le sous-dossier `shorts/`.

## Pas à pas dans YouTube Studio
1. **Créer → Importer des vidéos** → `006-openai_final.mp4`.
2. **Titre** : `Sam Altman's $45 Billion Problem`
3. **Description** : colle tout `description.txt`. YouTube crée les chapitres tout seul.
4. **Miniature** : `thumbnail.png`.
5. **Playlist** : « Company stories ».
6. **Public** : « Non, cette vidéo n'est pas conçue pour les enfants ».
7. **Plus d'options** :
   - **Contenu modifié** : **Non**, ta décision pour la chaîne (D-79, D-84 Q15). Une réunion est inventée (8:23) : c'est écrit à l'écran et dans la description. Tu peux cocher « Oui » par prudence.
   - **Langue** : anglais. **Sous-titres** : « Importer un fichier » → « Avec code temporel » → `subtitles_en.srt`.
   - **Catégorie** : Éducation.
   - **Tags** : `OpenAI, Sam Altman, ChatGPT, OpenAI losses, AI bubble, OpenAI valuation, Elon Musk OpenAI, Microsoft OpenAI, Nvidia OpenAI, company story`
8. **Écran de fin** : de **14:00 à 14:15**. Une **vidéo** à gauche (la 003 sur Nvidia, ou la 007 si elle est déjà en ligne) et **S'abonner** à droite : la boîte et Altman restent au milieu.
9. **Vérifications** : attends la fin des contrôles de droits d'auteur. Tous les bruitages sont en CC0, il n'y a pas de musique.
10. **Test & Compare** (si ton compte l'a) : les 3 miniatures.
11. **Visibilité** : d'abord **Non répertoriée**. Écoute-la une fois en entier, puis passe-la en **Publique**.

## Ajouter le français (facultatif, avant ou après la publication)
Écoute d'abord `audio_fr.m4a` en entier. La version anglaise n'attend pas le français. Les textes à l'écran restent en anglais.
1. YouTube Studio, sur ordinateur → **Langues** → choisis la vidéo → **Ajouter une langue** → Français.
2. **Sous-titres** : importe `subtitles_fr.srt` (« Avec code temporel »).
3. Ligne **Doublage** : importe `audio_fr.m4a`. S'il est refusé, prends `audio_fr.wav`. Je n'ai pas pu vérifier la liste des formats acceptés. Si un doublage automatique français existe déjà, supprime-le avant.
4. Pas de ligne « Doublage » ? Ton compte n'a pas les fonctionnalités avancées de YouTube : mets seulement les sous-titres.

## Après la mise en ligne
- Colle-moi le lien de la vidéo : je note qu'elle est publiée.
- À **J+2, J+7, J+28** : relève tes chiffres avec `docs/v3/audience_template_fr.md`.
