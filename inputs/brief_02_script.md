# Brief — Whose Dime: script pipeline (design session)

## Context
Whose Dime is a faceless YouTube channel, in English, about corporate finance told as stories: how companies are funded, valued, bought and how they collapse. The common thread of every video is **"who paid?"**.
Production is a chain of AI agents with human validation at key points. This session designs the **script stage** of that chain: the script-writer agent, the files it reads and writes, and how it works with its neighbours.
Other agents are writing briefs for the other stages (research, sound, production). A general agent will later check that the roles fit together and will build the overall construction plan. Your output must therefore make **interfaces explicit** and **flag dependencies**, not assume them.

## Purpose
Produce scripts that are factually exact, built for listening and voice synthesis, varied from one video to the next, and directly usable by the sound and animation agents without loss of information. YouTube's "inauthentic content" policy is the main risk. The defence is a visible human signature: varied narrative structures, primary sources cited and shown on screen, and human validation of the script.

## Your mission in this session
1. **Ask Franco the questions you need first**, in one grouped message, before designing anything. Only ask what changes the design. For anything else, propose a default value and move on.
2. Design the script pipeline, then write a **construction plan split into work sessions**. Each session has a goal, inputs, deliverables, acceptance criteria Franco can check without reading code, and its dependencies.
3. End with **step-by-step setup instructions for Franco**: repository structure for the script part, files to create, skill and/or agent to set up, and in what order. Franco creates the repository himself; it will contain a sub-folder dedicated to sound.

You are free to restructure, challenge or replace any proposal below if you have a better approach. Say why.

## Decided (by Franco)
- **Format**: 10 to 12 min videos (about 1,500 to 1,800 words) and Shorts cut from them. English only for now.
- **Voices**: fully generated. One fixed narrator, who is the channel's identity, and a recurring troupe of character voices. Voice samples are created with ElevenLabs v4. Final narration is produced by Qwen3-TTS, used as is (no fine-tuning), by voice cloning from those samples, with a library of reference clips per tone: calm, tension, irony, revelation, hook, question. Scripts are written for **several voices**.
- **Visuals**: coded motion design in Remotion, with a few generated images. Characters are vector puppets: a reusable rig with an articulated body, gaze, eyebrows and mouth, inverse kinematics on the arms, and a virtual camera with shot sizes and parallax. A working prototype of a puppet scene exists: [Marionnettes Whose Dime](https://claude.ai/artifact/Rg9B7NxBqS9zQvo413DDF7) (private until Franco shares it).
- **Agent chain**:
  1. Research and fact-checking: a fact sheet where every fact has an id (F1, F2…), exact quote, source, date, unit or currency, confidence level, and a "disputed" flag.
  2. **Script writer**: writes script v1. This is the subject of this session.
  3. Sound agent, in a loop with the writer: proposes changes for the ear (before / after / why / impact on facts), casts the characters, writes section sheets. It may not change figures, dates, names, causal links or the meaning of a quote.
  4. The writer arbitrates the sound agent's proposals (1 to 2 rounds maximum). Then Franco validates, then facts are re-checked.
  5. Production: voices, visuals, sound effects, mix, assembly.
  6. Audio check, quality control, publication.
- **Real people**: no imitation or caricature of real people. Invented dialogue goes to **archetype characters** (the founder, the banker, the retiree whose pension fund paid…). Real people speak only through their documented quotes, read by the narrator. Reconstructed scenes are flagged on screen.
- **Inspiration for pace and variety**: the Crayon Capital channel, for inspiration only. Do not copy its characters, visual identity or phrasing.
- **The writer's job in staging is limited to dramatic intent.** For each scene it gives:
  - place and time;
  - characters present;
  - the intent (what the scene must make the viewer feel);
  - the beats in order, each written as one physical action anchored on one word of the narration;
  - each character's state at each beat: emotion and what they look at;
  - the objects that matter to the story;
  - the "reconstruction" flag.

  It writes no shot sizes, camera moves, durations or easing curves: those belong to the production agent. This follows how animation studios split script, storyboard and layout.
- **Visual preview before script validation.** So that an error does not travel far down the chain, Franco must **see** the video's main visual components **before** he validates the script, not only read the text. This is the studio "boardomatic" idea: a rough, timed preview, not final art. The preview must show at least:
  - a **rough storyboard**: one or more thumbnails per scene or section, built automatically from the script's intent fields and the visual library (puppets, data animations, documents);
  - the **colour and mood** of each section, taken from the channel's visual charter;
  - the **cast**: which troupe character plays which role, and which voice;
  - the **planned visuals** for each passage (money flows, highlighted documents, counters, timelines, maps);
  - the **estimated timing** of each section, with the hook and the re-engagement points;
  - **audio samples** of key passages where possible.

  It is low fidelity on purpose and fast to regenerate. The final storyboard and layout from the production agent may refine it, but must not contradict what Franco approved. The script stage owns producing this preview. Its exact content and tooling are yours to design.

## Verified facts (checked 2026-12-02; recheck in the official documentation before building on them)
- **Qwen3-TTS** ([GitHub repository](https://github.com/QwenLM/Qwen3-TTS), [paper](https://arxiv.org/html/2601.15621)):
  - Voice cloning uses the **Base** model from a short reference clip. Quality is higher in "ICL" mode, which needs the **exact transcript of the clip**.
  - Instruction-based control of tone and emotion is documented for the CustomVoice and VoiceDesign models, but **not clearly for Base**: sources disagree.
  - Consequence to confirm: in cloning, tone comes from choosing the reference clip. Tone is therefore a **per-segment** choice, and inline markers such as `[EMPHASIS]` or `[PAUSE]` will not be read by the model. Emphasis must come from the writing; pauses are added at assembly.
- **Remotion** has no built-in camera: a camera is a transform on a container. Easing is fine-grained (Bézier, spring). Blur effects can simulate depth of field.
- **Studio practice**: voice is recorded before animation and sets the timing. The animatic is reviewed, then **locked**.

## Assumed (to test in the plan)
- **Long-text stability** of Qwen3-TTS: no official guidance found. Working assumption: generate one to three sentences per call.
- **Sentence length**: 8 to 18 words, 22 maximum. Measured on the French channel Zehon, not on English or on Qwen3-TTS in English.
- **Dialogue share**: the starting proposal was 70 % narration and 30 % dialogue. The brainstorm suggested 15 to 25 % of running time instead, because dialogue may carry no sourced figures. Not decided.
- **Cap on numbers**: around 40 per video, taken from Zehon. To calibrate.

## Starting proposals from the brainstorm (challenge them)
- **One source-of-truth file per script, split into segments.** Each segment has an id (`S03.04`), speaker, mode (narration, spoken, thought), tone, text, fact ids used `[F12]`, a one-line visual intent and flags (reconstruction, hypothesis). Franco reviews a **generated reading view**, not the raw file.
- **The writer never spells numbers out.** It writes `$4.2B [F12]`. A deterministic script, not an LLM, produces the voice version (numbers in words, pronunciation lexicon). Fact re-checking then compares figures with figures.
- **Two human gates**:
  - the **plan**: structure chosen and why, the hook, how "who paid?" is set up, kept alive and resolved, the planned Shorts;
  - the **script after the sound loop**, judged **by ear** on a quick render of the key sections **and by eye** on the visual preview described in "Decided".
- **Variety without a template catalogue.** The structure comes from the story's own tension, and the writer justifies it in the plan. A memory file stores each published video's "fingerprint" (hook type, chronology, point of view, kind of ending), and a check refuses repeating a recent one.
- **The hook** changes type every video (everyday life, shock figure, scene, question, paradox), has no greeting, and matches the title and thumbnail.
- **Writing for the ear**: at most one number per sentence, made concrete; understandable without the screen; acronyms listed for a pronunciation lexicon.
- **Narrator guide** built by ear: write sample paragraphs in several tones, render them with Qwen3-TTS, keep what sounds right. Add a "never says" list and a capped set of signature phrases.
- **Packaging**: a skill first (narrator guide, schema, rules, checker), called at the right step. A dedicated agent only once the chain is automated.

## Reusable from Zehon (Franco's other channel)
The Zehon production skill (`content-maker`, step 3 "script") already provides proven patterns:
- **To reuse**:
  - plan first, validated by Franco, then script;
  - a model measured on a real video, then corrected by a lessons file;
  - an automatic checker (`scripts/verifier.py`: word count, duration from measured speech rate, sentence length);
  - a pronunciation lexicon;
  - caps on numbers and on verbal tics (at most 5 uses of the same transition);
  - a separate voice version, one sentence per line.
- **Not to reuse**: the always-calm tone, the single voice, and the light, invisible research. Whose Dime shows its sources on screen.

## Quality criteria the script must meet (to make measurable in your design)
- The tipping point of the hook arrives before 15 s; the full hook lasts at most 40 s.
- Length within target, computed on the voice version at the measured speech rate.
- Every factual claim is linked to a fact id; reconstructions and hypotheses are flagged.
- At most one number per sentence; total number of figures under a cap to calibrate.
- A re-engagement point every 60 to 90 s.
- "Who paid?" is set up, kept alive and resolved.
- Characters are distinct; dialogue share within the decided range.
- Fully understandable without the image.
- Each scene carries the dramatic-intent fields listed in "Decided".
- The visual preview can be generated from the script alone, with no manual step, and lets Franco spot a wrong visual, colour, cast or pacing choice before validation.

## Out of scope for this session
- Writing an actual video script.
- Designing the research, sound, production or QA agents. Only define what the script stage receives from them and gives to them.
- Building the full Remotion library or the final puppets. The preview may use a minimal or temporary set of visual parts. Say which parts it needs, and list them as a dependency for the general agent.
- Tool pricing and account setup.

## Deliver, then stop
1. **Your questions to Franco** (first message), then wait for his answers.
2. A **design document** for the script pipeline:
   - roles and boundaries;
   - input and output formats with an example segment and an example scene;
   - validation points, including the **visual preview**: what it shows, how it is generated, how Franco reviews it;
   - files and memory;
   - the measured / decided / assumed split.
3. A **construction plan split into sessions**. The first session tests the least-proven link. My suggestion: a segment written to the schema, rendered by Qwen3-TTS with a tone clip, judged by ear. For each session: goal, inputs, deliverables, acceptance criteria Franco can check, suggested model (check the models available at launch).
4. **Setup instructions for Franco**: script-side repository folders, initial files, skill/agent setup, in order.
5. A list of **interfaces and open dependencies** for the general agent: what the script stage expects from research, what it promises to sound and production, and conflicts to arbitrate.

Then stop and wait for Franco's approval.
