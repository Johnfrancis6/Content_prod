# Brief: critique, improve and set up the new system, then find subjects (2026-12-31)

For a new session that has seen nothing of the conversation. Talk to Franco **in French, short and plain**; give the waiting time before each action.

## 1. Why
Whose Dime (faceless English YouTube channel, opened 2026-11-30) had 7 subscribers and 4,444 views on 2026-12-31 after seven redesigns in about three weeks. Franco wants one system, focused on the quality of the content, **held for a one-month test**. Goal: videos that ordinary people understand, enjoy and want to continue with.

## 2. Your mandate (Franco, 2026-12-31, verbatim)
« Ouvre une nouvelle session donnes lui tous les details du nouveau systeme et permet lui de critiquer ou d'appoter des modifications pour optimiser le processus. il se chargera de la mises en place du necessaire pour le systeme. la premiere choses a faires apres la refonte du systeme est la recherche de sujets ( minimum 10) et je ferai mon choix. Puis on design le style avec gemini »

What it means:
- The system described in `refonte_totale_proposition_fr.md` is what you set up. Its header says "not approved": this message is the go-ahead to set it up.
- **[F]** points are Franco's: never drop or change one without asking him.
- **[P]** points are the previous agent's: you may criticise, change, merge or remove them. He was shown them but did not approve them one by one, so never record them as his words. Give him the list of what you changed, and why, in five lines or fewer.
- He did not separately answer these; defaults to use until he does, none blocks your work: name *Who Runs My Day* (do not rename anything), keep the same channel, mascot = the current student with the coin redrawn, 3 batches in the month, the 22-day experiment (D-150) and Shorts paused during the test. Ask for them together, once, when you deliver the subjects.

## 3. Read first
1. `CLAUDE.md`, `docs/v3/briefs/refonte_totale_proposition_fr.md` (**the whole system, one page**).
2. `docs/v3/overview.md`, `sessions.md`, `autonomous.md`, `blocks/A.md` to `D.md`, `channel/characters.md`, `channel/animation.md`: what you replace.
3. `docs/v3/briefs/refonte_totale_idees.md` (15 ideas), `refonte_totale_2026-12-31.md` (tools and method).
4. In `research_notes/concurrence/`, the notes dated 2026-12-31: `lecture_public_references`, `styles_personnages`, `domaine_technologie`, `facteurs_croissance`, `narration_finary_crayon`, `finary`, `oneluckybloke`.
Search `docs/DECISIONS.md` by number; do not read it whole.

## 4. The system in short
- **Promise [F]:** technology companies. Start from what people live, move to the company: how it works, its history, its business model, applied to daily life. Playful.
- **Batch [F]:** 3 videos published together: one for the regulars, one to reach more people, one for the curious who want to check the quality.
- **Packaging [F]:** 4 titles and 4 thumbnails per video, easy to understand, consistent with each other; brand explicit, no mystery, proof of the problem treated.
- **Picture [F]:** fine camera control; the mascot plays several roles and sometimes speaks to camera; narrative 3D, no excess of effects; no puzzling set; methods of film makers; nothing robotic. Characters designed in Gemini before each video, then rebuilt cleanly by the agent. Style aimed at: Tradeoff Layer (clear character + real object + brand).
- **Sessions [F]:** production cut into sessions with one precise mission each (script alone, animatic alone, sound alone, production in distinct sessions), and a central session that checks the others.
- **Reading step [F]:** after Franco approves the script, a reader puts itself in the public's place and judges captivity, interest, attention, clarity, and notes the threads of the story. « une narration juste n'est pas forcement captivante »: interest comes from making people understand and travel, with deep and simple explanations.

## 5. Measured (2026-12-31)
- Growth, 353 new business channels: publishing pace and hour show no visible effect; 3 or more videos on day one: 13 channels, none at 1,000 subscribers (too few to prove anything). Franco keeps the batch of 3.
- Technology: 55 new channels, 27 % reach 1,000 subscribers against 19 % for the others. Nvidia is crowded.
- Styles, 380 channels: "character + object + brand" leads (4 of 14 reach 1,000), flat round-head sticker 10 of 58; small groups, not a proof. Copies rarely build a channel.
- Script and views: Tradeoff Layer's Visa script reads as well as its Sony one, 6,563 views against 525,007. Judge subject and packaging apart from the script.
- Our Sony film (010): 30 questions in 11.5 min, 6 in the first minute; references 1 to 3 in the first minute.
- 3D: old passages were computed at 1088 or 1280 px and enlarged, hence the blur. At 1920: 21 s per image (8 samples), about 35 min for a 4 s shot on 4 CPUs, no GPU. `bpy==5.3.1` installs with pip in a virtual environment.
- YouTube tests at most 3 titles or thumbnails per video (YouTube help page).

## 6. Not verified
- Animating a character cut from a Gemini sheet: never done here. Test: one character, one 10 s scene, before any batch.
- How Tradeoff Layer animates inside its videos: only thumbnails and 3 scripts were studied.
- 9 videos in a month: 013 alone took at least 2 days.
- Franco's access to YouTube's title and thumbnail test; trademark of the proposed name.

## 7. Do, in this order
1. **Critique (first):** look for contradictions, needless steps, missing hand-offs, cost in sessions and quota. Known tensions: the reader comes after Franco's approval, so a correction must come back to him as changes only; 7 sessions per batch against "one session at a time"; the "regulars" video when the channel has 7 subscribers; one shared subject per batch or three.
2. **Set up:** one card per session (mission, inputs, output file, what makes the central session refuse it), one hand-off format, the reader's grid, the scene card, principle card and word list templates. Update `CLAUDE.md`, `overview.md`, `sessions.md`, `STATE.md` (450 words at most), and `DECISIONS.md` with new numbers, quoting Franco exactly and marking your own choices as yours. Old rules that no longer apply are marked superseded, not deleted. Prefer fewer, shorter files: each card 400 words at most.
3. **Dry run on paper:** follow one old video (010 Sony) through the cards, and fix every place where a session would have to ask a question.
4. **Subjects: at least 10**, technology companies only. For each: the everyday moment it starts from; the company; the central question; the principle to explain and its familiar image; who pays; why people would care now (dated source); demand (recent videos far above their channel's median, with links and numbers); competition; the three videos it would give; risk; your score and why. Rank them, recommend 3. Already published: OpenAI, ASML, Tesla/SpaceX, Sony, Nintendo, Blackstone, Nvidia; say so if you propose one again.

## 8. Not now
No script, no film, no character prompt, no channel renaming, no deletion of files or videos, no upload, no other session opened. The Gemini style comes after his choice of subject.

## 9. Constraints
- Branch `claude/zealous-hopper-deag6z` only (not the default branch). First: `bash docs/v3/setup.sh`, `git pull --rebase`, `system/bin/wd-ci` green; commit and push after each meaningful step. No pull request.
- Nothing paid without asking. No secret in the repo, never print a key (names only: `YOUTUBE_API_KEY`, `SUPADATA_API_KEY`).
- YouTube Data API: 10,000 units a day, much used on 2026-12-31; `search` costs 100. Supadata: about 70 of 100 monthly credits left, one request at a time with a 2 s pause. Gemini by API answered 429 that afternoon.
- Save Franco's quota: no subagents or scheduled tasks unless he asks. One working session at a time: the previous session ("Refonte Whose Dime") has stopped.
- Copy patterns, never drawings, characters or text (D-103). Keep decided, measured and assumed apart.

## 10. Done when
Franco can, without reading code: (a) read on one screen how a video goes from subject to publication, who does what and when he decides; (b) see your changes to the system; (c) choose among at least 10 ranked subjects. Then **stop and wait for his choice**. After it: the Gemini prompt for the mascot and characters.
