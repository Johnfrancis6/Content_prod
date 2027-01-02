# Packaging session: videos 015 (tap to pay) and 016 (Google Maps)

## Context
YouTube channel Whose Dime, new name Economics Ground: faceless, in English, illustrated investigations on technology companies, starting from what people do every day. Video 014 (Uber) is being finished by another session, "B01 · 0 Centrale · 014 Uber". Franco, the showrunner, opens this session by hand to prepare the packaging of the next two videos in the meantime. When 014 is finished he will review the whole process, then launch the videos one after the other.

## Goal
For each of the two videos, Franco can choose one title and one thumbnail on real pictures, and every promise they make is held by a source. Nothing is produced yet.

## Work place
Repo `johnfrancis6/content_prod`, branch `claude/zealous-hopper-deag6z` (not the default branch): check it out first, commit and push there only, `git pull --rebase` before each push. Other sessions push there too. No pull request.

## Read first, nothing more
1. `CLAUDE.md` (do its first step: setup, pull, `wd-ci`), then `docs/v4/sessions/1_subject.md` (your card: pass C, and the part of pass B listed below).
2. `research_notes/sujets/sujets_lot1_2026-12-31_fr.md`, sections 3 (Google Maps) and 7 (card beep) only.
3. The model to copy, 014: `videos/014-uber-price/07_publish/packaging_fr.md`, `gemini_prompts_fr.md`, `thumbnails_that_work_fr.md`.
4. In `docs/DECISIONS.md`, search only D-103, D-106, D-163, D-167 to D-170, D-177, D-178.

## Decided by Franco
- Subjects: the beep of the card (Visa, Apple Pay) and Google Maps (D-157). Packaging may start before 014 is finished (D-178); the rest still goes one video at a time (D-166).
- 4 titles and 4 thumbnails per video, as 4 pairs: easy to understand, consistent, brand explicit, no mystery, proof of the problem treated.
- He makes the thumbnails himself in Gemini, from your prompts, some inspired by thumbnails that work: the pattern, never the picture.
- Two of the four show the mascot, as a normal coloured character, no sticker outline. Reference to attach in Gemini: `videos/014-uber-price/07_publish/gemini_ref_mascot.png`.
- For 014 he chose "How Uber Decides What You Pay" with thumbnail F: the founder, the city, a map. He asked for that layout himself (D-169).

## Measured (agent, 2026-12-31; check again what you use)
- 015, score 6.5/10: Trevor Nace 630,957 views (130 times the channel's median), Branch Education 808,655 (0.5 times). Warning: Tradeoff Layer, on Visa, 6,563 views only.
- 016, score 8/10: Veritasium 9.15 M views (5 times), Zevo Lab, in Hindi, 165,366 (27 times).

## Not verified: retest before relying on it
- 015: the Visa-Mastercard fee settlement was approved only provisionally in June 2026: look for its status today. Who takes what share of a payment: no sourced figure yet.
- 016: Google does not publish the revenue of Maps, so there is no strong money figure yet. Whether shops can pay to appear in Ask Maps: Google had not said.
- That the founder layout works for these two subjects: one choice on 014 proves nothing about views.

## Do first, and why
For each video, look for the one sourced figure or fact that carries the promise (015: who takes what on one payment; 016: who pays for the free map). It is the weakest link: without it, no title is honest. Spend at most about 10 searches per video. If it does not exist, say so to Franco and propose an angle that the facts do hold.

## In this session, 015 first, then 016
1. Folder from `videos/_template/` (`015-tap-to-pay`, `016-google-maps`), if it does not exist.
2. `01_research/facts.json`: only the facts the packaging needs, 8 to 15 per video, each with source, date, exact quote, source opened. Write what is contested and what the company answers.
3. `07_publish/packaging_fr.md`: story card, 4 pairs, a table "promise / facts / limit to respect in the film", your advice.
4. `07_publish/thumbnails_that_work_fr.md`: 5 to 8 thumbnails of videos far above their channel's median (link, views, multiple, pattern).
5. Test by a reader who knows nothing: one single reader session for both videos (`create_session`, card `2b_reader.md`, give it only the path of its pack, never the board or this brief). Correct what it did not understand.
6. `07_publish/gemini_prompts_fr.md`, and the prompts in the chat: one block per picture, ready to copy, with the reference to attach, file name and Drive folder (`videos/<id>/07_publish/gemini/A.png` to `D.png`).
7. When he gives the pictures: `wd-image import`, `wd-image check`, look at each at 160 px wide, one recommendation.
8. His choice, in his exact words: `packaging_fr.md`, `notes.json`, and gate P in `validations.json`. Never record an approval he did not give.

## Out of this session
Script, full research, voice, drawings, any file of 014, `BOARD.md` and `CENTRAL.md` (they belong to the central session), changes to the system or to the cards. Ideas for his future process review: 10 lines at most in `batches/B01-everyday/packaging_lessons.md`, with what cost the most tokens.

## Constraints
- Franco: in French, simple words, short messages, one question at a time, and the waiting time (estimate, as a range) each time work is left running. He works partly from his phone: everything to copy is in the chat.
- Real person on a thumbnail (founder, chief executive): ask him first; then a respectful drawn caricature, never beside an accusation.
- Never let a thumbnail say more than the facts; say "example" for an invented figure.
- Nothing paid, no upload, no deletion, no secret or personal data in the repo or sent to a service. No subagents, no scheduled tasks.
- Tokens: the same step of 014, with its full research, had an estimated cost of 12.8 $. Aim: less than that for both videos together. Few large outputs, no second reading of a file, no message to other sessions except the reader.

## Stops
- Stop 1: 015, the 4 pairs, your advice and the 4 prompts, in one message. Wait for his pictures; meanwhile prepare 016 up to the same point, but show it only after his choice on 015.
- Stop 2: the same for 016.

## Done when (Franco can check)
- He has chosen one title and one thumbnail for each video, among real pictures.
- For each, he can say in one sentence what the video promises, and the table shows the source of that promise.
- Everything is pushed, pictures on Drive and listed in `media.json`, `wd-ci` green. Last message: 5 lines at most, then stop. Do not start the scripts.
