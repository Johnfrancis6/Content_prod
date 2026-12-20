# Mise en ligne de la 003-nvidia (guide pour Franco)

Bloc D, session 4, 2026-12-20. Je ne publie rien moi-même : c'est toi qui mets la vidéo en ligne dans YouTube Studio, sur ordinateur. Tout est dans le dossier Drive `videos/003-nvidia/00_PUBLISH/`.

## Les fichiers
| Quoi | Fichier dans `00_PUBLISH/` |
|---|---|
| Vidéo finale (image v5 + mix v2, gardée telle quelle, N0067) | `003-nvidia_final.mp4` : 16 min 18 s, 1080p, −14,0 LUFS, crête −2,4 dBTP |
| Miniature principale + 2 variantes | `thumbnail.png` (T1 « WHO SAVED HIM? »), `thumbnail_T2.png` (« OUT · 11 DAYS · BACK »), `thumbnail_T3.png` (« THE $1 TRILLION AFFAIR ») : tes images Gemini, texte posé en code, 1280 × 720 |
| Sous-titres anglais | `subtitles_en.srt` (279 sous-titres, calés sur la voix : écart médian 27 ms, mesuré) |
| Description | `description.txt` (4 966 caractères sur 5 000, 10 chapitres, 27 sources, 3 hashtags) |
| Commentaire épinglé | `pinned_comment.txt` (les 9 dernières sources, qui ne tiennent pas dans la description) |
| Titres | `titles.txt` |
| Shorts | `shorts/003-nvidia_SH1.mp4`, `SH2`, `SH3` (vertical 1080 × 1920, 44 s, 42 s, 51 s) et leurs miniatures `shorts/003-nvidia_SH1_thumb.png`, `SH2`, `SH3` (1080 × 1920) |

## Pas à pas dans YouTube Studio
1. **Créer → Importer des vidéos** → `003-nvidia_final.mp4`.
2. **Titre** : `How One Man Walking Out Erased $1 Trillion` (ton choix, 42 caractères).
3. **Description** : colle tout `description.txt`. YouTube crée les 10 chapitres tout seul (le premier à 0:00). La dernière ligne contient les hashtags `#Nvidia #JensenHuang #NvidiaStock` : YouTube les affiche au-dessus du titre.
4. **Miniature** : « Importer une miniature » → `thumbnail.png`.
5. **Playlist** : « Company stories » (crée-la si elle n'existe pas, avec la 001 et la 002).
6. **Public** : « Non, cette vidéo n'est pas conçue pour les enfants ».
7. **Plus d'options** :
   - **Contenu modifié** : **Non**, comme pour la 002 (ta décision D-79 / D-84 Q15 : animation dessinée, pas réaliste ; voix de synthèse annoncées dans la description). Attention, une différence avec la 002 : ici, des personnes réelles disent quelques **répliques inventées** (règle 3 de la v3). Elles sont dessinées en dessin animé et la description le dit, donc « Non » reste défendable. Si tu préfères la prudence, coche « Oui » : ça ne pénalise pas la vidéo.
   - **Langue** : anglais. **Sous-titres** : « Importer un fichier » → « Avec code temporel » → `subtitles_en.srt`.
   - **Catégorie** : Éducation (comme la 001 et la 002).
   - **Tags** : `Nvidia, Jensen Huang, Nvidia CEO, Jensen Huang resigns, Nvidia stock, Alice Huang, Megaspeed, Colette Kress, Harvey Jones, company story`
8. **Éléments vidéo → Écran de fin** : de **16:03 à 16:18** (les 15 dernières secondes : les deux chaises vides et la question finale). Mets une **vidéo** en haut à gauche (la 002, que le narrateur cite à 10:30 : « the one from our last video ») et le bouton **S'abonner** en haut à droite. Pas de fiches.
9. **Vérifications** : attends la fin des contrôles de droits d'auteur. Les effets sonores sont en CC0. Les 3 musiques viennent de Pixabay : si YouTube signale une revendication Content ID, il faudra l'adresse de leurs pages (voir « Ce qui manque »).
10. **Test & Compare** (si ton compte l'a) : importe les 3 miniatures T1, T2 et T3, et les 3 titres de `titles.txt` si le test de titres est proposé.
11. **Visibilité** : d'abord **Non répertoriée**. Regarde-la une fois sur YouTube (son, sous-titres, chapitres, miniature sur téléphone), puis passe-la en **Publique**.
12. **Commentaire épinglé** : publie le contenu de `pinned_comment.txt` en commentaire, puis épingle-le.

## Les Shorts (après la vidéo longue)
Pour chacun : **Créer → Importer** → le fichier du Short → titre ci-dessous → **miniature** : `003-nvidia_SHn_thumb.png` (depuis l'app YouTube sur téléphone : « Modifier » → icône crayon sur la miniature → importer l'image ; si ton compte ne propose que le choix d'une image de la vidéo, prends celle où le titre du Short est visible) → dans « Vidéo associée », choisis la vidéo longue (le Short renvoie vers elle).
| Short | Moment | Titre |
|---|---|---|
| SH1 | 0:00–0:44, l'accroche : la fête, puis le retour en arrière | `Nvidia added nearly $1 trillion in one day. Here's why. #nvidia #jensenhuang #stockmarket` |
| SH2 | 12:15–12:57, le vote du conseil et la Maison-Blanche qui s'en attribue le mérite | `Who really brought Jensen Huang back? #nvidia #jensenhuang #whitehouse` |
| SH3 | 14:29–15:20, Washington et la question de la liaison | `"Yes, sir, I did." Jensen Huang in Washington #nvidia #jensenhuang #senate` |

Conseil : un Short par jour, à partir du lendemain de la vidéo longue.

## Ce qui manque encore (avertissement E9, rien de bloquant)
1. **Musiques Pixabay** (MA, MB, MC) : l'adresse de la page de chaque morceau. Ça sert seulement en cas de revendication Content ID.

## Après la mise en ligne
- Colle-moi le lien de la vidéo : je passe la vidéo en `published`.
- À **J+2, J+7, J+28** : relève tes chiffres YouTube Studio avec `docs/v3/audience_template_fr.md` (CTR, rétention à 30 s et à mi-parcours, sources de trafic, gagnant de Test & Compare).
