# Lecture à la table — 001-nvidia, script v5 (guide d'écoute pour Franco)

Voix de travail (clones Qwen des 8 échantillons ElevenLabs), **jamais publiées**. La voix finale est faite à l'étape 07.

- **Écouter** : Drive `WhoseDime/videos/001-nvidia/audio/table_read/table_read.mp3` → https://drive.google.com/file/d/13bH-zBsXriMp9tAongu7lGORHioC_X-z/view (11 Mo, 128 kbit/s).
- **Durée mesurée : 11 min 29 s (688,6 s)**, dans la cible 10–12 min (T2r 600–720 s : OK). 1 759 mots ; 153 mots/min avec les pauses de 0,5 s entre répliques et les silences D-40 ; 179 mots/min en parole seule. Le script supposait 682,6 s à 160 mots/min.
- **Vérifié par Whisper** (transcription automatique) sur les 149 répliques : 120 au-dessus de 0,95 de correspondance mot à mot. Les 29 autres sont presque toutes des orthographes (le mot est dit, Whisper l'écrit autrement : Krizhevsky → « Krzyzewski », Nvidia → « in video », licence → « license », 14% → « 14 percent »). Chaque cas est expliqué dans `04_audio/table_read.json` > `flags`.
- **Corrigé pendant la session** : dans « $215.9 billion » et « $17.1 million », Whisper n'entendait jamais le « point » de la décimale. La voix l'avait peut-être sauté, ce qui fausserait le chiffre. Les 8 répliques à décimale ont été refaites, en écrivant « 215 point 9 billion dollars » dans le texte envoyé à la voix seulement (le script ne change pas) ; elles sont maintenant entendues correctement. Les anciennes prises sont dans `takes_replaced/`.

- **Story reel v1** (image + cette lecture) : Drive `storyreel/v1/story_reel_v1.mp4` → https://drive.google.com/file/d/1ZLBjMpXHR-05OnT2dhBPbBOWQGBZs1qW/view ; tableau bloc par bloc : https://claude.ai/artifact/2q2HYUawXpF2ACsJMqc6Ei (page privée).

## Ce qu'il faut écouter (minutage dans le MP3)

| # | Où | Quoi | Ce qu'on cherche |
|---|---|---|---|
| 1 | **0:00 – 0:34** (+ 2 s de silence jusqu'à 0:36,7) | **Le crochet** (S01, 7 répliques) | Le rythme à 160 mots/min vous convient-il toujours ? Le chiffre « $215.9 billion » à **0:15** (refait) est-il clair ? Le basculement « bet one is already lost » à **0:28**. |
| 2 | **3:35 – 3:47** | **La citation de Huang (47 mots)**, coupée au « … » : L05.03.03 (3:35–3:43) puis L05.03.04 (3:43,7–3:47) | Voix britannique, volontairement pas la sienne (D-48). La coupure au « … » s'entend-elle naturellement ? La citation reste-t-elle compréhensible d'une traite ? |
| 3 | **5:42 – 6:01** | **Les 4 montants de S07** : $196 million (5:42), $3.4 billion (5:47, refait), $30 million (5:52), $856 million (5:56) | Quatre montants en 19 s : est-ce qu'on les retient, ou est-ce qu'ils se mélangent ? |
| 4 | voir à droite | **Les noms du lexique** | **Jensen Huang** 0:44,9 · **Malachowsky** 1:05,8 · **Irimajiri** 3:24,5 et 10:24,4 · **Krizhevsky** et **Sutskever** 6:17,5 et 6:21,3 · **Mellanox** 7:29,2 · **Huang** 1:25,4, 3:13,0, 8:51,1, 10:34,0. Prononciation acceptable ? |
| 5 | **1:43 – 2:04**, **2:17 – 2:31**, **4:31 – 4:50**, **5:25 – 5:36**, **6:54 – 7:02**, **9:52 – 10:02** | **Les voix jouées face au narrateur** (CH01, CH03, CH11, CH17, CH02, CH04) | Chaque personnage se distingue-t-il du narrateur et des autres ? Les scènes jouées sonnent-elles comme des scènes, pas comme de la lecture ? |
| 6 | **4:41,8 (CH17)**, **4:44,6 et 4:49,5 (CH02)**, **6:54 – 7:02** (les deux) | **La hauteur de CH02 et CH17** | Mesure (librosa, médiane de la voix) : **CH02 est 1,29 fois plus aiguë que son échantillon** (1,19 à 1,57 selon la prise ; la plus aiguë : « Not really. I'll find out tonight. » 4:44,6). CH17 est en moyenne à 1,02, avec une prise à 1,38 (« First card? Do you even know what it does? » 4:41,8). Les autres voix restent entre 0,88 et 1,03 (narrateur 1,01). Est-ce que ça vous gêne ? |
| 7 | **2:18,6** (CH11) | « Who's still **writing** for our chip? » | Whisper entend « running » sur deux prises (graines 1234 et 1235). Qu'entendez-vous ? Si c'est « running », A4 refait la prise autrement. |
| 8 | **6:54,2** (CH02) | « All the same **model**. » | Whisper entend « models ». À vérifier à l'oreille. |
| 9 | **5:02,1** (L06.05.03) | « Bet two, scored: **won**. » | Whisper écrit « Bet 2 scored 1 » : la voix dit bien la phrase, mais un spectateur peut entendre « one ». Note **N0061** pour A2 (proposer une autre formulation). |

## Repères par section
S01 0:00 · S02 0:36,7 · S03 1:25,4 · S04 2:17,3 · S05 3:13,0 · S06 4:08,5 · S07 5:08,3 · S08 6:07,2 · S09 6:54,2 · S10 7:29,2 · S11 8:28,5 · S12 9:19,0 · S13 10:21,4 → fin 11:28,6.

## Comment c'est fait (pour refaire)
Qwen3-TTS 12Hz 1.7B Base (CPU, graine 1234 par réplique), clone de l'échantillon de chaque voix avec son texte vérifié ; lexique (lettres et chiffres seulement) ; décimales dites en entier pour 8 répliques. Chaque prise est coupée aux silences (−45 dB), mise au même volume (−18 LUFS), 0,5 s entre les répliques, silences D-40 après la dernière réplique de leur bloc. Outils : `system/sound/qwen_takes.py`, `table_read.py`, `f0_check.py`. Calcul mesuré : 607 s d'audio en 4 196 s (≈ 7× le temps réel, 4 CPU).

Vos remarques deviennent des notes (`notes.json`) : pour A2 si c'est le texte, pour A4 si c'est la voix ou le rythme.
