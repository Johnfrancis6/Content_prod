# Brief: total redesign of Whose Dime (2026-12-31)

For a new session that has seen nothing. Franco asked for it: « Je veux efffectuer une refonte totale de ma chaine. » He will ask you for channel analyses first, inside or **outside** the niche.
Talk to him **in French, short and plain**. Keep **decided / measured / assumed** apart.

## 1. The channel in five lines
- Faceless English YouTube channel, opened 2026-11-30, `UCIP1uWP0hY5ipH-2eVnzlKA`. Documented stories of one company and its money, drawn in code (Remotion), one narrator.
- Franco is the showrunner: he chooses subject and angle, scores the final film, uploads. The agent does the rest (autonomous mode, D-143).
- Repo `johnfrancis6/content_prod`, branch `claude/zealous-hopper-deag6z` (**not the default branch**; all the work is there: `git fetch origin claude/zealous-hopper-deag6z`, then work from it). Heavy files on Drive, `wddrive:videos/<id>/`.
- Measured 2026-12-31 (YouTube API): 7 subscribers, 4,444 public views, 16 public videos. Best long video: ASML, 738. Best Short: SpaceX "Elon Musk Sold a Company to Himself", 1,411.
- 013 Blackstone (film + 3 Shorts) went online on 2026-12-30: too early to judge.

## 2. How a video is made today
Subject and angle (**Franco**) → research, fact-check → script in English, hook written by the agent, independent review → voice → animatic → drawing and animation → sound → titles, thumbnail → final film (**Franco scores /5**) → he uploads → 3 Shorts cut from the film.
Thumbnails: the agent writes the prompt, Franco generates in the Gemini app, the agent retouches (D-153).
Files: `docs/v3/overview.md` (pipeline), `autonomous.md` (who decides), `blocks/A.md`–`D.md` (steps), `docs/DECISIONS.md` (search by number, never read whole; it overrides the rest).

## 3. The redesigns so far
| When | What changed | Why |
|---|---|---|
| v2, 08/12 (D-84, D-85) | 5 blocks, fewer sessions | too heavy |
| v3, 13/12 (D-90 to D-94) | short instructions, sticker characters, facts serve the story | cost |
| v3.1, 18/12 (D-97) | title and thumbnail before research | discovery |
| v3.2, 20/12 (D-102 to D-108) | generated images, copy the patterns that work, weekly research | demand |
| Style, 21–25/12 (D-111 to D-131) | teach more, stronger caricature, calm movement, hook rule | "mechanical" videos |
| Packaging, 26–27/12 (D-132 to D-146) | hook, calls to subscribe, voices, music, tests, autonomous mode, Shorts from the film, known subjects only | few clicks |
| Quality, 28–29/12 (D-147 to D-154) | one target domain, 22-day experiment, one thumbnail style, richer drawing (013) | scattered channel, viewers leaving |

**Main lesson (agent's reading): seven redesigns in about three weeks, so almost no rule was tested long enough to know what worked.** This redesign should settle few things and hold them.

## 4. What is known, and what is not
**Franco's readings of his retention curves (D-154):** viewers leave at an early call to subscribe, at strings of figures, when characters stand still, when newspapers are cited too often; they stay when a scene adds to what they already know.
**Seen on other channels** (public data, winners are over-represented): one sentence describes the channel; stable thumbnail formula; limited animation; a few videos make most of the views; the subject weighs more than the drawing. A known name alone is not enough.
**Not known:** target domain and value proposition (proposed, never approved); whether the 013 style holds viewers better; why some new videos stay near 0 views; click rate and retention of other channels (never public).
**Open, ask Franco when relevant:** the 22-day experiment (D-150: 11 long videos + 11 Shorts, then decide the domain) is not finished. Does it stop, or go on during the redesign? Until he answers, start no new video.

## 5. Analysis tools (tested 2026-12-31 unless dated)
| Tool | Gives | Limit |
|---|---|---|
| YouTube Data API v3, `YOUTUBE_API_KEY` | channel, all videos, views, likes, length, dates, descriptions, comments | 10,000 units a day; `search` costs 100, the reads used here 1. No click rate, no retention |
| `system/bin/wd-yt outliers "SUBJECT"` | videos far above their channel's median, thumbnails, report | ≈ 170 units (measured 2026-12-20) |
| Supadata, `SUPADATA_API_KEY`: `GET api.supadata.ai/v1/transcript?url=…&mode=native` | transcript with times | free plan, 100 credits a month, 1 used on 2026-12-31; `mode=native` only |
| Gemini, YouTube link in `fileData` + `videoMetadata` (start, end, fps) | shots, rhythm, text on screen, sound | `gemini-3-flash-preview` worked; 3.6 and 3.8 answered 503 (busy). It makes mistakes: check what matters. Images by API are paid: do not use |
| `i.ytimg.com/vi/<id>/hqdefault.jpg` | thumbnails, to look at yourself | current thumbnail only |
| WebSearch, web pages | team, interviews, news | what channels say of themselves is not proof |
| Franco's YouTube Studio screenshots | retention, click rate, sources of **his** videos | he must send them |

No ready command analyses a whole channel: write a small script once, keep it in `system/bin/`, reuse it. Never print a key.
**Already studied**, `research_notes/concurrence/` and `docs/references/`: Crayon Capital, Capital Case, Billion Anatomy, Big Bet, Inside How, Tradeoff Layer, and a 12-channel comparison (`domaine_et_experience_2026-12-28_fr.md`). Read the note before redoing one; refresh only its numbers.

## 6. Method, to avoid scattering
1. **One question per analysis**, written first: which decision will it help? If Franco only gives a link, use: "what makes this channel grow, and what can we take?"
2. **Any niche is welcome.** Do not reject a channel because it is not about money. Separate what travels (promise, hook, rhythm, packaging, format) from what belongs to its subject.
3. **Same grid each time:** promise in one sentence · age, pace, length · median views, share of the top 3 · 3 best and 3 weakest against the channel's own median · titles and thumbnails · first 30 to 60 s of 2 videos · comments · what changed just before the growth.
4. **Look at failures too.** Compare a video with its own channel's median; leave out those under 7 days old.
5. **At most 3 lessons per channel**, each with its proof and "take / adapt / leave". One note of 400 words at most in `research_notes/concurrence/`.
6. **A pattern seen on one channel is an idea; on three different channels, a candidate rule.** (agent's threshold)
7. **Do not change the system during the analyses.** Keep one running list, `docs/v3/briefs/refonte_totale_idees.md`: idea, proof, what it would replace.
8. New ideas that leave the current question go to the end of that list, not into the work.
9. Say what was read, watched or only measured. Copy patterns only, never drawings, characters or text (D-103).

## 7. Order of work
1. Read this file and `CLAUDE.md`, run `bash docs/v3/setup.sh`. Tell Franco in 5 lines what you understood, then ask which channel comes first.
2. Analyses, one at a time, at his request.
3. When he says it is enough: one page with the promise, audience, format, visual style, pace, **what is kept, what is dropped**, and how success is measured. **Stop for his approval.**
4. Only then rewrite the system, test it on one video, and hold it for a number of videos agreed with him.

**Out of scope until step 3 is approved:** new videos, rule changes, deleting old files or videos.

## 8. Rules that stay
- **Before each action, give the estimated waiting time** (« avant  chaque acte il me  precises le temps d'attente estimer »): a range, then say if it slips. Known: one channel by the API, a few minutes; a video render, 1 to 3 hours.
- His points are proposals: give a recommendation, ask few questions at a time, never record an approval he did not give, never drop one of his choices without asking.
- Nothing paid without asking. No secret in the repo. No pull request. He uploads himself.
- Save his Claude quota: no subagents or scheduled tasks unless he asks, one working session at a time, no messages to old sessions.
- Small commits, `git pull --rebase` first, `system/bin/wd-ci` green.
