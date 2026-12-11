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
