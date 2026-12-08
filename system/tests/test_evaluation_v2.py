"""Evaluation v2 (D-84 Q2, lot U3): row count, gate holes closed, P8 promise first, S7 hook = Franco's OK."""
import hashlib
import json
import tempfile
import unittest

from helpers import template_copy, valid_video, write
from wdlib import checks, criteria, plan, script_eval

PROMISE_OK = """## Promise
Nvidia bet everything on its own standard and lost; here is how it bet again and won.
- Title idea: The Bet Nvidia Lost First
- Thumbnail idea: a dime split between a cracked board and a server rack
- First 5 s: the dime falls on the 1996 workbench
"""


class EvaluationV2Tests(unittest.TestCase):
    def test_row_count_and_layers(self):
        reg = criteria.registry()
        self.assertEqual(len(reg), 34)                       # evaluation.md: 57 → 34 rows
        self.assertEqual(sorted(c for c, v in reg.items() if v["method"] == "judge"), ["PU4"])
        for gone in ("R2", "K2", "K3", "T4r", "T1r", "VO1", "MO1", "S6", "PI4", "SO3", "SY5"):
            self.assertNotIn(gone, reg)

    def test_p8_promise_first(self):
        self.assertEqual(plan.p8(PROMISE_OK + "\n## Shape\n"), (1.0, []))
        value, bad = plan.p8(PROMISE_OK.replace("Nvidia bet", "- Nvidia bet") + "\n## Shape\n")
        self.assertIn("does not open with the promise sentence", bad[0])
        value, bad = plan.p8(PROMISE_OK.replace("- First 5 s: the dime falls on the 1996 workbench\n", ""))
        self.assertEqual(bad, ["no '- First 5 s:' line after the promise sentence"])

    def test_s7_hook_must_match_francos_ok(self):
        script = {"sections": [{"blocks": [{"hook": True, "lines": [{"text": "A dime falls."}]}, {"lines": [{"text": "x"}]}]}]}
        digest = hashlib.sha256(b"A dime falls.").hexdigest()
        note = {"id": "N0100", "stage": "franco_pick", "target": "hook", "status": "closed", "evidence": f"hook_sha256={digest}"}
        self.assertEqual(script_eval.s7(script, [note], 2)[:2], ("yes", True))
        script["sections"][0]["blocks"][0]["lines"][0]["text"] = "A dime spins."
        self.assertEqual(script_eval.s7(script, [note], 2)[:2], ("no", False))
        self.assertEqual(script_eval.s7(script, [], 2)[:2], ("no", False))
        self.assertEqual(script_eval.s7(script, [], 1)[:2], (None, None))   # 001: the workshop applies from 002

    def test_gate_needs_facts_json(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = template_copy(tmp)
            self.assertEqual(checks.validate_video(folder).errors, [])
            errs = checks.validate_video(folder, gate="01").errors
            self.assertTrue(any("01_research/facts.json is missing" in e for e in errs), errs)

    def test_open_blocking_note_holds_the_gate(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            notes = json.loads((folder / "notes.json").read_text()) if (folder / "notes.json").exists() else []
            notes.append({"id": "N0999", "stage": "legal", "author": "legal", "to": "A2", "target": "S01", "severity": "blocking",
                          "problem": "an allegation is not attributed", "status": "open"})
            write(folder, "notes.json", notes)
            report = checks.validate_video(folder)
            self.assertFalse(any("N0999" in e for e in report.errors))       # without a gate: informs only
            report = checks.validate_video(folder, gate="01")
            self.assertTrue(any("open blocking notes hold it: N0999" in e for e in report.errors), report.errors)
            r = {x["id"]: x for x in report.results}
            self.assertIn("legal note N0999 open", r["PU1"]["note"])        # PU1 includes ex T4r


if __name__ == "__main__":
    unittest.main()
