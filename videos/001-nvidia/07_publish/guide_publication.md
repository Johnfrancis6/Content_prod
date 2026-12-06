# Mise en ligne de 001-nvidia (guide pour Franco)

Session 10, 2026-12-06. Je ne publie rien : c'est vous qui mettez en ligne, dans YouTube Studio, sur ordinateur.

## Les fichiers
| Quoi | Où |
|---|---|
| La vidéo finale | Drive `WhoseDime/videos/001-nvidia/final/final.mp4` (mixage v3 de la session 09d, −14,3 LUFS) |
| La miniature (H) | `videos/001-nvidia/07_publish/thumbnails/thumb_H.png` (1280 × 720), envoyée dans la conversation |
| Les sous-titres | `videos/001-nvidia/07_publish/subtitles.srt`, envoyé dans la conversation |
| La description | `videos/001-nvidia/07_publish/description.txt` (à copier-coller en entier) |

## Pas à pas dans YouTube Studio
1. **Créer → Importer des vidéos** → choisir `final.mp4`.
2. **Titre** : `Nvidia explained in 10 min`
   - Attention : la vidéo dure **11 min 27 s**. « 10 min » est un peu court ; si vous préférez coller aux faits : `Nvidia explained in 11 min`. À vous de choisir.
3. **Description** : coller tout le contenu de `description.txt` (4 928 caractères sur 5 000 permis). Les chapitres sont dedans : YouTube les crée tout seul (13 chapitres, le premier à 0:00).
4. **Miniature** : « Importer une miniature » → `thumb_H.png`. (Il faut que le téléphone soit validé : fait pendant la configuration de la chaîne.)
5. **Audience** : « Non, elle n'est pas conçue pour les enfants ».
6. **Afficher plus** :
   - **Contenu modifié** : **Non** (votre choix, D-79).
   - **Langue de la vidéo** : anglais. **Sous-titres** : « Importer un fichier » → « Avec code temporel » → `subtitles.srt`.
   - **Catégorie** : celle choisie à la configuration (Éducation recommandé).
   - **Tags** (facultatif) : `Nvidia, Jensen Huang, CUDA, AlexNet, GPU history, company story`
7. **Éléments vidéo** : écran de fin et fiches : rien pour l'instant (une seule vidéo sur la chaîne).
8. **Vérifications** : attendre que YouTube ait fini (droits d'auteur : la musique et les sons sont CC0).
9. **Visibilité** : d'abord **Non répertoriée**, regarder la vidéo une fois sur YouTube (son, sous-titres, chapitres), puis **Publique**.

## Le rapport de vérification (clearance.json)
**9 contrôles réussis, 2 avertissements, 0 échec** (PU1 = 0, condition bloquante remplie).
Les avertissements, à regarder avant de publier :
- **Every third-party asset is in the register** : 26 music/sound/font/model/image entries registered and ok; the 8 ElevenLabs voice samples (LIC-EL-0002..LIC-EL-0009) stay "to_check": commercial use of Voice Library voices not confirmed on the pricing page (read 2026-12-05); cloning them in Qwen is the grey zone Franco accepted (D-18, LIC-EL-0001). Franco: confirm on your ElevenLabs plan page before upload.
- **The title promises what the video delivers** : "Nvidia explained in 10 min" announces 10 min; the video runs 11 min 26 s (686.95 s). Suggest "11 min" or no duration; Franco decides.

Traduction des deux avertissements :
1. **Voix ElevenLabs** : l'usage commercial des voix de la bibliothèque ElevenLabs n'a pas été confirmé sur leur page de tarifs. Vérifiez sur votre compte ElevenLabs (votre formule payante) que les voix utilisées autorisent l'usage commercial, avant de monétiser.
2. **Titre** : « 10 min » pour 11 min 27 s (voir l'étape 2).

## Après la mise en ligne
- Collez-moi le lien de la vidéo : je le note.
- **Au 7e jour** : relevez dans YouTube Studio le « pourcentage moyen regardé » (PU5, objectif ≥ 35 %) et donnez-le-moi.
- Une erreur signalée en commentaire ? On corrige en public (commentaire épinglé + description) et on la note dans `channel/errors.jsonl`.
