import json
import shutil
import tempfile
import unittest
from pathlib import Path

from helpers import FIXTURES, template_copy
from wdlib import evals, scorecard


class EvalsWriterTests(unittest.TestCase):
    def test_record_replaces_same_criterion_version_and_method(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = template_copy(tmp)
            evals.record(folder, [evals.make_result("PU4", 3, version="publish v7", evidence=["L01.01.01: flat"])])
            evals.record(folder, [evals.make_result("PU4", 4, version="publish v7", evidence=["L01.01.01: lands"])])
            evals.record(folder, [evals.make_result("PU4", 4, version="publish v8", evidence=["L01.01.01: lands"])])
            evals.record(folder, [evals.make_result("PU4", 3, method="franco", version="publish v8")])  # blind calibration
            doc = json.loads((folder / "evals.json").read_text())
            self.assertEqual([(r["version"], r["method"], r["value"]) for r in doc["results"]],
                             [("publish v7", "judge", 4), ("publish v8", "judge", 4), ("publish v8", "franco", 3)])
            self.assertEqual(evals.latest(doc)["PU4"]["method"], "judge")

    def test_stage_threshold_and_pass_come_from_the_stage_card(self):
        r = evals.make_result("PU4", 3, evidence=["x"])
        self.assertEqual((r["stage"], r["threshold"], r["pass"]), ("10", "judge ≥ 3.5 / 5", False))
        self.assertIsNone(evals.make_result("PU4", 3, evidence=["x"], record_only=True)["pass"])
        with self.assertRaises(KeyError):
            evals.make_result("S6", 3, evidence=["x"])  # retired by evaluation v2 (D-84 Q2)  # pilot
        with self.assertRaises(KeyError):
            evals.make_result("Z9", 1)

    def test_a_judge_score_without_evidence_is_refused(self):
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaises(ValueError):
                evals.record(template_copy(tmp), [evals.make_result("PU4", 4)])


class ScorecardTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.folder = template_copy(self.tmp)
        shutil.copy(FIXTURES / "evals_sample.json", self.folder / "evals.json")
        shutil.copy(FIXTURES / "validations.json", self.folder / "validations.json")

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def test_layout_of_evaluation_md(self):
        text = scorecard.render(self.folder, today="2026-12-12")
        print("\n" + text)
        lines = text.strip("`\n").splitlines()
        self.assertTrue(lines[0].startswith("Whose Dime 001 — scorecard (2026-12-12)"))
        self.assertTrue(lines[0].endswith("BLOCKING: all pass ✔"))
        self.assertEqual(lines[1].split(), ["Stage", "criteria", "pass", "below", "worst", "item"])
        self.assertEqual(lines[2].split()[:5], ["01", "Research", "1", "1", "0"])  # R2…R5 retired (v2), skipped
        script = next(l for l in lines if l.startswith("05 Script"))
        self.assertEqual(script.split()[2:5], ["6", "4", "1"])  # S1–S5 + S7 (no result yet); S6 retired
        self.assertIn("S5 mean sentence 23 words (≤ 20)", script)
        self.assertIn("Franco scores: V1 4·4  V2 4  V3a 3  V3b 4", text)
        self.assertIn("Judge vs Franco gap: 0.5", text)
        self.assertIn("System: Franco 5h40 (SY1 target ≤ 16h for 002) · 3/4 gates first pass · 4 days brief→upload", text)
        self.assertIn("Trend (last 5 videos): needs 2 videos or more", text)

    def test_blocking_failure_is_in_the_header_and_trend_across_videos(self):
        doc = json.loads((self.folder / "evals.json").read_text())
        doc["results"][0]["pass"] = False
        (self.folder / "evals.json").write_text(json.dumps(doc))
        older = template_copy(self.tmp, "000-older")
        evals.record(older, [evals.make_result("T5r", 3.6, version="G1")])
        text = scorecard.render(self.folder, today="2026-12-12")
        self.assertIn("BLOCKING: 1 fail ✘ R1", text)
        self.assertIn("T5r 3.6→4 ↑", text)

    def test_write(self):
        out = scorecard.write(self.folder, today="2026-12-12")
        self.assertEqual(out, self.folder / "views" / "scorecard.md")
        self.assertIn("do not edit", out.read_text())


if __name__ == "__main__":
    unittest.main()
