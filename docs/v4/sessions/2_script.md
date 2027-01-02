# Session 2: Script
**Mission**: write, and only write, the script of the current video (one video at a time [F], D-166).

**Inputs**: the board (story cards, principle cards, word list, chosen titles), `facts.json`, `cast.json`, `docs/v4/templates.md` § Scene. Read one model before writing: `videos/013-blackstone/02_story/script_v3.md`.

**Shape [A]**: everyday gesture → what is odd → the company (before 0:45) → how it works → its history → who pays → back to the gesture.

**Rules**
- Interest comes from making people understand and travel: deep and simple explanations [F]. Each mechanism passes through its principle card: image, something to do in one's head, limit of the image.
- One question for the whole video. At most 3 questions in the first minute, about 1 per minute after.
- The person or object of the opening comes back; never absent more than 2 minutes.
- Each solution creates the next problem: "so", "but", never "and then".
- Say the viewer's objection before they do.
- One strong figure per scene at most; no newspaper names in the voice (D-154).
- One word for one thing (word list).
- **At least four peaks [F]** (D-181): after minute 3, 2 min apart at most [A]; each brings two of: reversal, spectacular picture, laugh, stake for the viewer, surge of music. List them with their times at the top of `script.md`.
- One request to subscribe, inside the story, after a first answer, near the middle (D-154) [A].
- The last 8 s leave room for the end screen: no new information.
- The mascot (`docs/v4/mascot.md` [F]): role in each scene, notebook for the question that opens chapter 1, winks, time stops; speech to camera is marked.
- Sentences of 20 words at most on average; about 150 words per minute.

**Steps**
1. `02_story/script.md`, format of 010. The scene card goes in `> intent:` on one line (`templates.md`): the converter refuses other fields.
2. `wd-validate convert videos/<id>`, then `system/bin/wd-reading videos/<id>`: correct what it flags.
3. `script_fr.md`: the same script in readable French for Franco.
4. After the reading report: correct, and write `script_changes_fr.md` (before, after, why; changed lines only). A remark may be refused with a reason. A change that touches a choice of Franco's goes to him before it is made.

**Output**: `script.md`, `script.json`, `script_fr.md` for the current video; later `script_changes_fr.md`.

**Refused if**
- the converter or `wd-reading` fails;
- the title's promise is not visible in 30 s, or answered at the end;
- a scene card has no "next";
- fewer than four peaks, or more than 2 min without one after minute 3;
- a mechanism has no principle card;
- two videos of the batch tell the same scene.
