# Références des voix — à partir de 005 (D-111)

*Session chaîne, 21 décembre 2026. Pour Franco : à faire dans ElevenLabs avant la session voix (bloc C 2) de 005-character-ai.*

## Ce qui existe et ce qui manque (vérifié sur Drive le 2026-12-21)

| Voix | Rôle | État |
|---|---|---|
| **Narrateur EN** | raconte et explique seul ; dit aussi les répliques des hommes, un ton plus bas | 6 extraits sur Drive (`channel/narrator/` : calm, tension, irony, reveal, question, hook). **Manquent** : le nom de la voix ElevenLabs, et 2 extraits (**explain**, **male_line**) |
| **Femme EN** | dit **seulement** les répliques des personnages femmes, jamais de dialogue avec le narrateur | **manque tout** |
| **Narrateur FR** | piste audio française, même voix que le narrateur EN | **manque tout** |
| **Femme FR** | piste française, même voix que la femme EN | **manque tout** |
| V-INTER (004 seulement, D-99) | voix commune de 004 | absente de Drive ; 004 mis de côté par Franco, rien à faire ici |

Règles pour toutes les voix : n'imiter **aucune personne réelle** (bible §3) ; une seule voix par fichier, sans musique ni écho ; **8 à 15 s** par extrait ; MP3 ou WAV propre ; le **texte lu doit être exactement celui ci-dessous, sans les balises** (le clonage en a besoin ; si tu changes un mot, dis-le-moi). **Modèle : ElevenLabs Eleven v4 pour les quatre voix** (Franco, 2026-12-21), comme le narrateur actuel (D-96). Donne-moi pour chaque voix **son nom dans ElevenLabs et ton offre** : je les inscris dans `channel/licences.json`.

---

## Comment écrire pour Eleven v4 (vérifié le 2026-12-21)
- **Balises de ton entre crochets, avant la phrase** : `[calm]`, `[curious]`, `[sarcastic]`, `[serious]`… Elles guident l'interprétation ; **une balise par phrase au plus** (sources : doc ElevenLabs « Best practices » ; guides tiers).
- **Pas de balises de pause** (`<break>` n'existe pas en v4) : les pauses viennent de la **ponctuation** (point, virgule, « … », tiret).
- **Une balise décrit la voix, jamais un bruit** : v4 sait aussi faire des bruitages, une balise vague peut devenir un son (`[low, quieter voice]` plutôt que `[low]`).
- **Chiffres et dates en toutes lettres** dans les extraits.
- **Fais 2 ou 3 prises** par extrait et garde la meilleure : les balises guident, elles ne garantissent rien.
- **Voix de bibliothèque d'abord** : des guides tiers trouvent les voix créées par Voice Design un peu moins propres en v4 ; le Voice Design reste le plan B.
- Pour le français, garde les **balises en anglais** (c'est la forme documentée) ; si une balise est lue à voix haute, retire-la et dis-le-moi.
- **Colle le texte tel quel, balises comprises**. Pour la transcription, je retire les balises (le texte lu est ce qui reste).

## 0. Retrouver la voix du narrateur (Franco ne l'a plus, 2026-12-21)
Le nom de la voix n'a jamais été noté (`LIC-EL-0002` : « voice name not known »). Il reste les **6 extraits** sur Drive (`channel/narrator/`, 72 s au total). Je les ai réunis en **un seul fichier** : `channel/narrator/NARRATOR_reference_all.mp3` (73 s).
1. ElevenLabs › **Voices** › **Add a new voice** › **Instant Voice Clone**.
2. Envoie `NARRATOR_reference_all.mp3` (ou les 6 extraits), nomme la voix **WD Narrator**, coche la case qui confirme que tu as le droit d'utiliser cette voix (c'est une voix que tu as générée toi-même dans ElevenLabs ; elle n'imite personne).
3. Choisis **Eleven v4**, génère l'essai `[calm, storytelling]` du texte `calm` ci-dessus (`narrator.json`) et compare à l'oreille avec `NARRATOR_calm.mp3`. Si c'est proche, garde **WD Narrator** pour tout le reste (EN et FR).
4. Donne-moi le nom exact de la voix : je l'écris dans `channel/narrator/narrator.json` et dans `channel/licences.json`, pour ne plus la perdre.
*Non vérifié d'ici : que le clone instantané marche avec Eleven v4 sur ton offre. Si le clone sonne trop différent, dis-le-moi : on choisira une voix proche dans la bibliothèque avec le brief du narrateur (D-96).*

## 1. Narrateur EN — 2 extraits à ajouter

Même voix que les 6 extraits actuels (D-96). Dossier Drive `channel/narrator/`.

| Fichier | Ton | Texte à lire |
|---|---|---|
| `NARRATOR_explain.mp3` | **explique** (D-111) : clair, posé, complice, comme un ami qui montre comment ça marche ; petites pauses avant le mot clé | `[warm, clear, explaining]` *Here's how it works. You type a message. The app doesn't look up an answer… `[curious]` it guesses the next word. Then the next one. Again and again — until it sounds like someone is talking back.* |
| `NARRATOR_male_line.mp3` | **réplique d'homme** (D-111) : la même voix, **un ton plus bas**, un peu plus lente, comme quand on rapporte les mots de quelqu'un ; on doit entendre le changement, sans faire une autre voix | `[slightly lower, slower voice, quoting someone]` *We're leaving. We'll build it ourselves. If nobody here wants to ship it… fine. Give us two years, and everybody will be talking to one.* |

---

## 2. Femme EN — voix à créer

**Qui** : une femme de **35 à 45 ans**, **accent américain standard**, voix **médium, claire et chaleureuse**, un peu de souffle, naturelle, conversationnelle. Elle ne raconte pas : elle dit les mots d'un personnage femme (une mère, une dirigeante, une juge, une journaliste) avec le ton du moment.

**Pourquoi** : on doit la distinguer du narrateur **en une syllabe** (homme médium-grave), et elle doit pouvoir être aussi bien grave qu'amusée.

**Filtres de bibliothèque** : English · American · Female · Middle-aged · Conversational. Mots-clés : *warm, clear, natural, grounded*. **À éviter** : voix de pub, voix de bande-annonce, voix d'assistante vocale, voix d'actrice ou de personnalité réelle.

**Prompt Voice Design (plan B)** : *Female, early forties. General American accent. Studio-quality, close-mic recording, no reverb. Persona: a grounded, sincere woman telling what she lived, not an announcer. Emotion: warm by default, can turn serious or gently amused. Pitch: medium, clear, a touch of breathiness. Pacing: natural and conversational, about 150 words per minute, never theatrical.*

Dossier Drive `channel/female/`, fichiers `FEMALE_<ton>.mp3` :

| Fichier | Ton | Texte à lire |
|---|---|---|
| `FEMALE_sample.mp3` | essai (≈ 20 s) | `[thoughtful]` *I didn't know what it was at first. A chat app, I thought. Something to pass the time. `[more serious]` Then I saw how many hours went into it, every single night… and I started asking questions.* |
| `FEMALE_calm.mp3` | calme | `[calm, matter-of-fact]` *We looked at the numbers together. The product was good, people loved it. The problem was simple: every conversation cost us money. And there were millions of them.* |
| `FEMALE_tension.mp3` | tension, grave | `[firm, serious, controlled anger]` *No. You don't get to call this a mistake. Somebody decided it was fine. I want to know who — and I want to know when.* |
| `FEMALE_irony.mp3` | ironie, sourire | `[sarcastic, dry smile]` *Oh, sure. Twenty million dollars. For the company that was worth billions last year. `[short laugh]` What a bargain.* |
| `FEMALE_emotion.mp3` | émotion retenue (sujets sensibles, toujours sobre) | `[quiet, restrained emotion]` *He was fifteen. He loved that app. And I didn't understand what it meant to him… until it was too late.* |

---

## 3. Narrateur FR — même voix, en français

**Principe** (D-111) : **la même voix** que le narrateur EN, en français. Dans ElevenLabs, garde la voix du narrateur, reste sur **Eleven v4**, règle la langue sur **français** et colle les textes français. Si le français n'apparaît pas dans les langues proposées pour cette voix, dis-le-moi avant de continuer (je n'ai pas pu le vérifier d'ici : pas d'accès à ton compte ElevenLabs).
**Accent** : **français standard**, sans accent anglais. Si la voix garde un accent anglais trop marqué : **Voice Design** avec ce prompt, puis choisis le timbre le plus proche du narrateur EN.

**Prompt Voice Design (plan B, en anglais : c'est la forme qu'ElevenLabs comprend le mieux)** : *Male, 30s. Native French speaker, standard metropolitan French accent, no English accent. Studio-quality, close-mic recording, no reverb. Persona: a curious, precise storyteller with dry humour who discovers the story with the listener; never a trailer voice or a news anchor. Emotion: warm, a smile on ironic lines. Pitch: warm mid-baritone, clear diction. Pacing: 155 to 165 words per minute, lively but unhurried.*

Dossier Drive `channel/narrator_fr/`, fichiers `NARRATOR_FR_<ton>.mp3` :

| Fichier | Ton | Texte à lire |
|---|---|---|
| `NARRATOR_FR_sample.mp3` | essai (≈ 20 s) | `[curious, warm]` *Une application où l'on parle avec n'importe qui : un héros, un professeur, un ami imaginaire. Des millions de gens l'adorent. `[intrigued]` Et pourtant, un jour, l'entreprise derrière n'a plus un sou. Comment est-ce possible ?* |
| `NARRATOR_FR_calm.mp3` | calme | `[calm, storytelling]` *Au départ, ils ne sont que deux. Deux ingénieurs, un ordinateur… et une idée un peu folle : apprendre à une machine à tenir une vraie conversation.* |
| `NARRATOR_FR_tension.mp3` | tension | `[serious, tense]` *Puis les plaintes arrivent. Des familles accusent l'application. Et cette fois, on ne parle plus de technologie — on parle de responsabilité.* |
| `NARRATOR_FR_irony.mp3` | ironie | `[dry, ironic smile]` *Les investisseurs adorent. Les utilisateurs adorent. Il n'y a qu'un petit détail : chaque conversation coûte de l'argent. Et personne ne paie.* |
| `NARRATOR_FR_reveal.mp3` | révélation | `[building up, then revealing]` *Premier indice : l'application ne gagnait presque rien. Plus les gens l'aimaient… plus elle perdait de l'argent.* |
| `NARRATOR_FR_question.mp3` | question | `[questioning, intrigued]` *Alors, qui a tué l'application ? Ses créateurs, ses concurrents… ou ses propres utilisateurs ?* |
| `NARRATOR_FR_hook.mp3` | accroche | `[punchy, hooking]` *Octobre deux mille vingt-six. Pour la première fois, une entreprise d'intelligence artificielle fait faillite. `[knowing]` Et ce n'est pas celle que vous croyez.* |
| `NARRATOR_FR_explain.mp3` | explique | `[warm, clear, explaining]` *Voilà comment ça marche. Vous écrivez un message. L'application ne cherche pas la réponse… `[curious]` elle devine le mot suivant. Puis le suivant. Encore et encore — jusqu'à ce qu'on ait l'impression que quelqu'un vous répond.* |
| `NARRATOR_FR_male_line.mp3` | réplique d'homme, un ton plus bas | `[slightly lower, slower voice, quoting someone]` *On s'en va. On va le construire nous-mêmes. Si personne ici ne veut le lancer… très bien. Donnez-nous deux ans, et tout le monde parlera à l'un d'eux.* |

*Les textes d'accroche et de révélation servent seulement de référence de ton : ils ne seront pas dans la vidéo tels quels, et les faits seront vérifiés au bloc A.*

---

## 4. Femme FR — même voix, en français

Même principe : la voix de la femme EN, **Eleven v4** réglé en français, **français standard**. Plan B, Voice Design : *Female, early forties. Native French speaker, standard metropolitan French accent, no English accent. Studio-quality, close-mic recording, no reverb. Persona: a grounded, sincere woman telling what she lived. Emotion: warm by default, can turn serious or gently amused. Pitch: medium, clear, a touch of breathiness. Pacing: natural and conversational, never theatrical.*

Dossier Drive `channel/female_fr/`, fichiers `FEMALE_FR_<ton>.mp3` :

| Fichier | Ton | Texte à lire |
|---|---|---|
| `FEMALE_FR_sample.mp3` | essai | `[thoughtful]` *Au début, je ne savais pas ce que c'était. Une appli de discussion, je me suis dit. De quoi passer le temps. `[more serious]` Puis j'ai vu combien d'heures il y passait, chaque soir… et j'ai commencé à poser des questions.* |
| `FEMALE_FR_calm.mp3` | calme | `[calm, matter-of-fact]` *On a regardé les chiffres ensemble. Le produit était bon, les gens l'adoraient. Le problème était simple : chaque conversation nous coûtait de l'argent. Et il y en avait des millions.* |
| `FEMALE_FR_tension.mp3` | tension | `[firm, serious, controlled anger]` *Non. Vous n'avez pas le droit d'appeler ça une erreur. Quelqu'un a décidé que c'était acceptable. Je veux savoir qui — et je veux savoir quand.* |
| `FEMALE_FR_irony.mp3` | ironie | `[sarcastic, dry smile]` *Bien sûr. Vingt millions de dollars. Pour une entreprise qui valait des milliards l'an dernier. `[short laugh]` Quelle affaire.* |
| `FEMALE_FR_emotion.mp3` | émotion retenue | `[quiet, restrained emotion]` *Il avait quinze ans. Il adorait cette appli. Et je n'ai compris ce qu'elle représentait pour lui… que trop tard.* |

---

## Ordre conseillé (≈ 1 h dans ElevenLabs)
1. Femme EN : écoute 3 à 5 voix, garde-en une, fais `FEMALE_sample` et envoie-le-moi avant les autres extraits.
2. Narrateur EN : `explain` et `male_line`.
3. Narrateur FR : `NARRATOR_FR_sample` d'abord (c'est le **test de voix française** demandé par D-111), puis le reste si l'accent est bon.
4. Femme FR.

## Ce que je fais quand les fichiers sont sur Drive
Je vérifie chaque extrait (durée, texte exact avec Whisper, niveau, pas d'écho), je fais un test à l'aveugle (une même phrase dite par le narrateur et par la femme : on doit savoir tout de suite qui parle), puis je mets à jour `channel/narrator/narrator.json` et les fichiers des nouvelles voix, avec les licences.


Sources (2026-12-21) : [ElevenLabs — Best practices](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices) · [ElevenLabs — Text to Speech](https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech) · guides tiers : [morphic](https://morphic.com/resources/how-to/eleven-v4-guide), [oguzhan.co](https://www.oguzhan.co/elevenlabs-v4-review-best-practices/), [promptsjourney](https://promptsjourney.com/guides/eleven-v4-audio-tags-prompts/).
