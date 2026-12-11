# 002-anthropic — Franco's added scenes (slots FS1–FS5)

Franco said he will add **unofficial scenes** (not from official sources) to keep viewers hooked (note N0110). This file shows where they can go and the rules they follow, so they pass the converter and the channel's rules the first time.

## Time budget
Script v2 runs about **10 min 42** (1,646 words at 160 wpm, with silences). The video must stay within **10–12 min**, so the added scenes have about **75 s in all**: for example, four scenes of about 15–20 s each. Leave a slot empty if it doesn't need a scene.

## Slots (marked `▶ SLOT FSn` in `script.md`)
| Slot | Where | Idea (only a suggestion) | Max |
|---|---|---|---|
| FS1 | end of S02, before his father's death | the boy and the world around him: a classmate, a teacher | 15 s |
| FS2 | S05, between the walk-out and the park | the night of the walk-out, or the first days without an office | 15 s |
| FS3 | S09, after the stubborn bug | developers spread the word: a team room, a group chat, a video on a phone | 15 s |
| FS4 | S10, after the desk | a small business starts using Claude instead of paying for other software (your S15 idea) | 20 s |
| FS5 | S12, after the bell | the floor in the first minutes of trading | 15 s |

## Rules (D-19, D-48, D-49; the converter checks most of them)
1. **Fictional people speak freely**; give them a role, not a real name (the developer, a classmate, a trader).
2. **Real people** (Dario, Daniela, Boris Cherny, Sam Altman, anyone real) may appear **silent**, in a situation that is documented. They **never say words they did not say**, and no thought is given to them. No scene with Sam Altman (no source).
3. **No figure, no date and no real company name in an acted line** (amounts, percentages and years belong to the narrator, with their fact).
4. The scene is **flagged on screen** ("Reconstruction" or "Illustration") and its block has `> recon: yes`.
5. Nothing that could be mistaken for a real document, logo or video of a real channel.
6. Dialogue stays ≤ 25 % of the video (now 15 %): about 100 more acted words still fit.

## Template (copy it into the slot and replace the text)
```markdown
### B09.04 · Word gets around
> where: an open-plan office, late afternoon
> who: NARRATOR, CH40, CH41
> intent: the viewer feels the tool spreading from desk to desk
> recon: yes
> hook: no
> show: card "Illustration"

CH40 (question): Have you tried the thing in the terminal?
CH41 (irony): Tried it? It's been doing my job since lunch.
```
New fictional characters (CH40, CH41…) are added to `03_cast/cast.json` with a short look and voice line; a sketch is shown to you before it's used (D-84 Q7). You can also just write the scene in plain words, in English or French: A2 will turn it into this form and send it back to you for an OK.

---
## Franco's scenes, 2026-12-11 (his text: note N0128) → A2 drafts, waiting for his OK
Not yet in `script.md`. Each draft keeps his idea and changes only what a rule forbids (said to him, with the rule).

### FS1 · The kid at the board (≤ 15 s) — kept
> where: a school entrance in the 1990s, then a classroom (generic, not his real school)
> who: CH20 (boy, silent), CH40 (teacher, fictional), CH31 extras (pupils)
> recon: yes · show: card "Illustration"
Picture only: the boy with his bag stops at the school door while other pupils walk in; later, his hand up; then he writes an equation on the board and the teacher looks at it twice. No line heard (his question stays silent: no invented words for a real person, D-48). Supported by F087 (math and physics); "brilliant" is shown by the teacher's look, never said.

### FS2 · The party and the walk-out (≤ 15 s) — changed: no Sam Altman
> where: an office party at night (generic, no OpenAI logo), then the next morning
> who: CH20 (silent), CH41 (a colleague, fictional, wine glass), CH21 and CH30 (silent)
> recon: yes · show: card "Illustration"
CH41 (raising his glass): Come on. This is the opportunity of a lifetime.
Dario stays silent, glass untouched. Next morning: a box on his desk; one by one, others pick up their things and follow (F102: he left with Daniela, Jack Clark, Chris Olah and others).
**Why changed**: Sam Altman cannot be shown saying words he never said, and no source documents such a talk (D-48, bible §9.7; already ruled in N0082/plan v3). The same beat works with a fictional colleague. "The next day" is not stated aloud (the narrator says December 2020).

### FS2b · The lean years (Franco's added story, ≈ 20 s, narrator) — partly possible
Proposed between S06 and S07, narrator only:
NARRATOR: Until 2023, Claude earned nothing [F021]. The money came from investors.
NARRATOR: One of the early ones was FTX, the crypto exchange; after its collapse, its estate sold most of the stake [F058].
NARRATOR: In 2023, Amazon lent the company money that could later turn into shares [F053].
Then Boris Cherny's story (S09) follows as it is. **Not possible as asked**: "the company burnt cash" and "employees were discouraged" have no source in facts v5 (no early loss figures, no account of morale). A1 can search for them next session; if nothing is found, they are shown as a fictional mood (empty chairs at night), never stated.

### FS3 · Feet on the table (≤ 15 s) — kept, one claim held back
> where: a small flat, afternoon · who: CH42 (developer, fictional), CH43 (a teenager, fictional) · recon: yes · show: card "Illustration"
Picture: the developer drinks tea, feet on the table, while the laptop writes code by itself; cut to a teenager building a simple website.
CH43: Wait… I made that?
"People with no experience build software" is shown as one fictional case, not said by the narrator (no source on non-developers in facts v5; A1 can look).

### FS4 · The robot team (≤ 20 s) — kept, one task changed
> where: a small office (fictional company, no real name) · who: CH44 (small-business boss, fictional), robot helpers · recon: yes · show: card "Illustration — a picture, not how Claude works"
Picture: the boss directs a row of small robots, each with a drawn Claude mark (identification only, D-55): some write code, some answer customers, one reads market reports.
CH44: Right. Who's on the invoices today?
**Changed**: "invest in the market" → "read market reports": a robot trading money would suggest Claude invests on its own, which no fact supports. The robots are a metaphor (Claude is software), so the card says so.

### FS5 · The floor — kept as proposed (fictional traders and extras, first minutes of trading, no figure in their lines)

### Time
Scenes ≈ 80 s + lean years ≈ 20 s = ≈ 100 s; script v4 is ≈ 644 s → ≈ 744 s (12:24), above 12 min. ≈ 25–30 s must go: A2 proposes cuts in S07–S08 and S12 once Franco OKs the drafts.
