# 004 · Test v3.2 : 3 miniatures T1 + 1 scène complexe à générer dans Gemini (D-102)

*Pour toi, Franco. L'API Gemini refuse les images aujourd'hui (test du 20/12 : quota gratuit = 0 sur les 6 modèles image), donc c'est toi qui génères, avec ces prompts. Ce sont les 2 images-test du brief v3.2 (une miniature, une scène complexe) ; pour la miniature, D-102 demande 3 variantes, les voici.*

**Comment faire**
1. Dans Gemini, joins la planche de Buffett comme image de référence : `CastSheet-warren-buffett.png` (Drive `channel/characters/v4/`).
2. Copie un bloc entier, format **16:9**. Si Gemini propose la haute résolution (2K), prends-la.
3. Dépose l'image dans le dossier Drive indiqué, sous le nom indiqué. Je la passe ensuite au contrôle de netteté (`wd-image import`) : taille ≥ 1280×720 (miniature) ou 1920×1080 (décor) après agrandissement, score de netteté ≥ 110.
4. Régénère si : le texte « RULE #1 » est mal écrit (je le vérifie lettre par lettre, sinon je le pose moi-même en retouche), l'image a l'air peinte ou photo, ou il y a un cadre (je peux recadrer un cadre crème).

---

## Miniature A (T1 fidèle) · Drive `videos/004-buffett/07_publish/thumbnails/` · `T1_gen_A.png`

```
YouTube thumbnail, 16:9. A cartoon caricature of Warren Buffett (old man, big round black glasses, white hair combed back, bushy eyebrows, navy suit, red tie), drawn exactly in the style of the attached character sheet: thick uniform dark outlines, flat bright colours, sticker look. Close-up from the chest up on the right half of the frame, serious and worried face, holding up with both hands a big white card that reads exactly "RULE #1" in huge bold black capital letters. Behind him, a tall stack of green dollar bills bursting into bright orange cartoon flames. Plain bright yellow background. Very high contrast, nothing else in the frame, readable at a tiny size. The only text in the image is "RULE #1". Not realistic, not a photo, no painterly brush strokes, no border, no frame.
```

## Miniature B (gros visage + texte à gauche, motif des vidéos qui marchent) · `T1_gen_B.png`

*Motif repris des miniatures performantes sur Buffett (rapport `research_notes/yt/warren-buffett_2026-12-20/report.md`, n° 4, 5, 7 : gros texte à gauche, visage à droite, fond uni contrasté). Ce qui change : notre style sticker, notre texte, les billets qui brûlent (il a perdu).*

```
YouTube thumbnail, 16:9. Left half: the words "RULE #1" in giant bold white capital letters with a thick black outline, slightly tilted, on a plain deep red background. Right half: a big cartoon caricature head of Warren Buffett (huge round black glasses, white hair, bushy eyebrows, red tie), drawn exactly in the style of the attached character sheet: thick uniform dark outlines, flat colours, sticker look; he looks sideways at a single burning green dollar bill he holds between two fingers, eyebrows raised, half-shocked. Very high contrast, simple, readable at a tiny size. The only text in the image is "RULE #1". Not realistic, not a photo, no painterly brush strokes, no border, no frame.
```

## Miniature C (règle brisée) · `T1_gen_C.png`

```
YouTube thumbnail, 16:9. A cartoon caricature of Warren Buffett (big round black glasses, white hair, navy suit, red tie), drawn exactly in the style of the attached character sheet: thick uniform dark outlines, flat bright colours, sticker look, full body, small and slightly crooked on the left, staring up in shock at a giant stone tablet that reads exactly "RULE #1" in bold carved capital letters; the tablet is cracked in two down the middle, with green dollar bills flying out of the crack. Plain bright turquoise background. Very high contrast, simple, readable at a tiny size. The only text in the image is "RULE #1". Not realistic, not a photo, no painterly brush strokes, no border, no frame.
```

---

## Scène complexe L2 · Drive `videos/004-buffett/05_production/images/painted/` · `bg_L2_annual_meeting.png`

*Décor de la phase L2 (assemblée générale). Une foule, c'est trop lourd à dessiner en code : on la génère. Buffett reste en code (sticker), posé devant.*

```
A huge annual shareholders' meeting in a basketball arena in Omaha, seen from the side of the stage: a long stage with a simple table, two empty chairs and two microphones, two giant blank screens above the stage, and thousands of tiny cartoon spectators filling the tiers, drawn as simple round heads in flat colours. Match the drawing style of the attached image (outlines, flat colours), but draw only the place and the crowd: playful hand-drawn cartoon, like a simple sticker drawing: thick uniform dark brown-black outlines, flat bright colour fills with no gradients, very simple rounded shapes, slightly wobbly lines, low detail, light cream paper tone. Not realistic, no painterly brush strokes, no photo lighting. No text, no letters, no logos on screens or banners. Wide 16:9 composition, clear empty space in the middle of the stage where a cartoon character can stand. Full-bleed image, no border or frame.
```
