# Phase 0 — Bilan de l'ancien pipeline (2026-12-04)

Sources : inventaire du dépôt `Johnfrancis6/Channel` (partie A, commit 21b50ff) et réponses de Franco (partie B).

## Mécanismes à garder (la logique, pas l'implémentation)
- Registre de faits avec identifiants, qui sert aussi de boucle d'apprentissage : les erreurs et les corrections enrichissent les règles du système.
- Contrôle automatique bloquant, limité aux faits (chiffres, noms, dates, citations) et à la technique.
- Génération de la voix sur Colab, lancée par Franco.

## Ce que le nouveau système doit corriger
| # | Problème constaté | Exigence pour le nouveau système |
|---|---|---|
| 1 | Script monotone, accroches toujours du même type | Accroche, intro et structure travaillées avec Franco et l'agent script ; variété mesurée d'une vidéo à l'autre |
| 2 | Script pas écrit pour l'oral | Passe d'adaptation à l'oral par l'agent son |
| 3 | Voix monotone, aucun son | Voix jouée selon le ton, bruitages, ambiances, musique, mixage |
| 4 | Zooms sans lien avec l'émotion ; aucune gestion des plans ni des focales | Caméra décidée selon l'intention de chaque scène (émotion, contexte, état) ; méthodes de studio (découpage, animatique) |
| 5 | Visuels incohérents d'une scène à l'autre | Nouvelle charte, personnages en sticker réutilisables, éléments verrouillés une fois validés |
| 6 | Trop de contrôles qui brident le modèle et donnent un contenu générique | Rigueur bloquante sur les faits et la technique ; pour la création, des intentions et des exemples plutôt que des gabarits |
| 7 | 55 images faites à la main | Remotion porte l'essentiel des visuels ; Gemini seulement pour un nombre plafonné d'images, à partir de prompts calibrés |

## Contraintes posées par Franco
- Budget : 0 €. Images générées à la main dans Gemini à partir de prompts calibrés ; voix Qwen sur Colab gratuit, lancée par Franco.
- Rythme : 2 vidéos longues par semaine, plus des Shorts.
- Validations humaines : le script, l'audio et la production.
- Pendant la mise au point du système, Franco prend le temps qu'il faut pour valider.
- Langue : anglais seul au lancement. Le français est mis de côté.
- Nouvelle identité visuelle, avec des personnages en sticker.
- Temps de référence : environ 15 h sur la vidéo Uber, sans aboutir au montage final.

## Points de vigilance (à traiter en phase 2)
- **Rythme et travail manuel :** 2 vidéos par semaine avec des images Gemini faites à la main obligent à plafonner le nombre d'images par vidéo. Le système doit fournir les prompts par lots et ranger lui-même les images que Franco dépose.
- **Personnages :** les personnages en sticker voulus par Franco s'opposent aux marionnettes vectorielles articulées du brief script et au style gravure testé dans le brief production.
- **Validations :** les trois validations de Franco (script, audio, production) diffèrent de celles prévues par les briefs :
  - le sujet et l'angle ;
  - le plan ;
  - 5 à 10 faits sensibles ;
  - les voix du casting.
