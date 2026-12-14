# Le son d'une vidéo v3 — ce que font les studios (session 16, 2026-12-14)

Recherche courte, sources secondaires (blogs de pratique, un article académique), lues le 2026-12-14. Ce qui est **mesuré** chez nous est marqué.

## 1. Musique : un morceau par tournant, et des silences voulus
- Les documentaires changent de musique aux **tournants** de l'histoire (un « cue » marque un changement de ton), avec un **fil commun** pour que le film reste un tout ([DocumentaryTube](https://www.documentarytube.com/blog/how-film-composers-create-a-distinctive-sound-for-a-documentary/), [Fiveable](https://fiveable.me/documentary-forms/unit-12/music-selection-original-scoring-documentaries/study-guide/VIPw1ECkElCdaWNE)).
- **Couper la musique** au moment clé force l'attention sur les mots ; un silence après une montée crée plus de tension qu'une musique continue ([Legis Music](https://legismusic.com/background-music-tips-for-documentary-content-creators-on-youtube), [Vimeo](https://vimeo.com/blog/post/when-silence-is-better-than-a-soundtrack)).
- Chez nous : 001 et 002 avaient déjà 8 cues (M1–M8), un par tournant. Ça colle à la grammaire d'animation (D-93) : **tenue de 0,6–1 s après un impact → la musique s'arrête là aussi**.

## 2. Voix devant, musique dessous (ducking)
- Pas de chiffre standard. Guides : musique **≈ 18–22 dB sous la voix** ([Storyblocks](https://www.storyblocks.com/resources/tutorials/how-to-balance-audio-premiere-pro)) ; forum Adobe : ≈ 12 dB. Étude auprès de 12 mixeurs : écart préféré **9 ± 3 LU** pour un documentaire ([Univ. Salford](https://salford-repository.worktribe.com/OutputFile/1488623)).
- Pratique courante : la musique **remonte dans les trous** de la voix (respiration, tenue après impact) et redescend quand la voix revient (ducking automatique, [Boris FX](https://borisfx.com/blog/what-is-audio-ducking-and-how-is-it-used/)).

## 3. Effets : peu, synchronisés, toujours les mêmes
- Les meilleurs effets d'explainer **passent inaperçus** ; si chaque animation a son whoosh, ça fatigue ([Motion The Agency](https://www.motiontheagency.com/blog/sound-design-for-explainer-videos), [Pippit](https://www.pippit.ai/blog/sound-design-for-motion-graphics)).
- Le son tombe **pile** sur la fin du mouvement ; le **whoosh suit la direction** du mouvement ; les **stingers/impacts** servent aux coupes, révélations, transitions ([Videomaker](https://www.videomaker.com/how-to-combine-sound-effects-with-motion-graphics/), [Pixflow](https://pixflow.net/blog/cinematic-whoosh-sound-effects/)).
- On réutilise **un ou deux effets** signature sur toute la vidéo ([Vyond](https://vyond.com/?p=2824)).

## 4. Ambiance par lieu
Un fond continu par lieu (bureau, scène, rue) sous la voix, très bas ; il **change au whip pan** (changement de lieu, D-93). Kit existant : bureau, ville la nuit, oiseaux, atelier, grésillement (`channel/sound_kit.json`, 26 sons validés pour 001/002).

## 5. Volume final YouTube
**−14 LUFS intégré, crête vraie ≤ −1 dBTP** (valeurs citées partout, mais pas de page officielle YouTube trouvée : [Youlean](https://youlean.co/?p=26839), [Production Advice](https://productionadvice.co.uk/how-loud/)). **Mesuré** sur le mix de 002 : −14,3 LUFS, −1,6 dBTP.

## Ce qui est disponible ici (mesuré 2026-12-14)
- Freesound API : **refusée** (401). Openverse (CC0 de Freesound) : **répond** (HTTP 200), limite ≈ 10 recherches/jour.
- YouTube Audio Library : seulement par toi (connecté). Ta boîte Drive `inbox/sounds/` : **vide** (pas encore créée).
- Kit de la chaîne : 26 sons ; 8 musiques CC0 de 002 (M1–M8).

## Ma recommandation (base v3)
| Couche | Défaut proposé |
|---|---|
| Musique | 1 cue par tournant, ≈ 18 dB sous la voix, remonte dans les trous, **coupée** sur les révélations |
| Whip pan | **toujours** un whoosh (0,3 s, dans le sens du mouvement) |
| Symboles comiques | un petit son doux (pop, ding pour l'idée), ≈ −24 dB |
| Gestes | seulement les gestes-clés (poignée de main, signature, frappe, tampon) |
| Impact + shake | un seul « hit » grave, ≤ 1 par scène |
| Ambiance | une par lieu, ≈ −30 dB, fondu de 0,3 s au whip |
| Final | −14 LUFS, ≤ −1 dBTP |
