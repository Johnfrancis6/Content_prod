# system/ — the production system (owner: architect sessions; each stage session fills its part)
- `schemas/`: JSON Schemas, one per exchanged file (formats.md). Contracts between agents: change only with Franco's approval.
- `wdlib/`, `bin/`: `wd-validate` (schemas, script converter, blocking criteria, evals.json, scorecard, CI) and `wd-ci`.
- `config/script_rules.json`: tones and forbidden phrases, a mirror of the bible (CI checks the sync).
- `skills/wd-*/`: one skill per role (stubs until each stage session).
- `remotion/`: Remotion components (style session D-32, then stage 08). `colab/`: the Qwen3-TTS notebook (stage 07, probe T1).
- `bible.en.md`: exact copy of `docs/system/bible.en.md` (CI checks it).
- `tests/`: unit tests, run with `system/bin/wd-ci`.
Usage: `python3 system/bin/wd-validate --help`. Needs Python 3 + `jsonschema` (MIT, see channel/licences.json).
