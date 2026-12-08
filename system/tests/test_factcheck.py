"""Stage 02 (wdlib.factcheck + K2/K3 in checks.py): offline tests on the formats.md examples."""
import json
import re
import tempfile
import unittest

from helpers import valid_video, write
from wdlib import checks, factcheck as fc
from wdlib.paths import FORMATS_MD


def formats_counter_check():
    """The counter_check.md example of formats.md (second markdown block)."""
    return re.findall(r"```markdown\n(.*?)```", FORMATS_MD.read_text(encoding="utf-8"), re.S)[1]


# Entries for the key facts of the examples: F012 and F020 are sensitive, F012 and F031 are in the central question.
GOOD = """# Counter-check · 001-example · facts v3

## F012 · confirmed
- reread: SRC01 p. 142 matches
- search: (web) "consortium 9.3bn" → no contradiction

## F020 · confirmed
- reread: SRC04 §12 matches
- search: (web) "regulator alleged" → same wording in two outlets

## F031 · corrected
- reread: SRC01 p. 88
- search: (SRC01) "loss per ride" → stated loss differs

## Files read
- CLAUDE.md
- videos/001-example/01_research/facts.json
"""


class ParseTests(unittest.TestCase):
    def test_formats_example_parses(self):
        p = fc.parse(formats_counter_check())
        self.assertEqual(p["errors"], [])
        self.assertEqual(p["entries"]["F012"]["verdict"], "confirmed")
        self.assertEqual(len(p["entries"]["F012"]["search"]), 2)
        self.assertEqual(p["files_read"], ["CLAUDE.md", "videos/001-example/01_research/facts.json"])

    def test_bad_verdict_and_duplicate_are_errors(self):
        p = fc.parse("## F001 · maybe\n- reread: x\n## F001 · confirmed\n")
        msgs = [m for _, m in p["errors"]]
        self.assertTrue(any("'maybe'" in m for m in msgs))
        self.assertTrue(any("second entry" in m for m in msgs))

    def test_search_needs_query_and_result(self):
        self.assertTrue(fc.search_ok('"q" → found x'))
        self.assertFalse(fc.search_ok('"q"'))
        self.assertFalse(fc.search_ok('"q" → '))


class K1CounterCheckTests(unittest.TestCase):
    def results(self, folder):
        report = checks.validate_video(folder)
        return report, {r["id"]: r for r in report.results}

    def test_complete_counter_check_passes(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            write(folder, "01_research/counter_check.md", GOOD)
            report, r = self.results(folder)
            note = r["K1"].get("note") or ""            # K1 includes ex K2 and ex K3 (evaluation v2)
            self.assertNotIn("ex K2", note)
            self.assertNotIn("ex K3", note)
            self.assertNotIn("K2", r)
            self.assertEqual(report.errors, [])

    def test_missing_search_missing_entry_and_dossier_read(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            text = GOOD.replace('- search: (web) "regulator alleged" → same wording in two outlets\n', "")
            text = text.replace("## F031 · corrected\n- reread: SRC01 p. 88\n- search: (SRC01) \"loss per ride\" → stated loss differs\n", "")
            text += "- videos/001-example/01_research/dossier.md\n"
            write(folder, "01_research/counter_check.md", text)
            _, r = self.results(folder)
            self.assertFalse(r["K1"]["pass"])
            self.assertIn("F020: no '- search:", r["K1"]["note"])
            self.assertIn("F031: no entry", r["K1"]["note"])
            self.assertIn("contradiction search (ex K2) 0.333", r["K1"]["note"])
            self.assertIn("independence (ex K3)", r["K1"]["note"])

    def test_verdict_must_match_facts_json(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            write(folder, "01_research/counter_check.md", GOOD.replace("## F012 · confirmed", "## F012 · contested"))
            _, r = self.results(folder)          # F012 carries counter_check "confirmed" in the formats.md example
            self.assertFalse(r["K1"]["pass"])
            self.assertIn("F012: facts.json says confirmed", r["K1"]["note"])

    def test_no_file_log_fails_k3_and_unknown_fact_is_an_error(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            text = GOOD.split("## Files read")[0] + "## F999 · confirmed\n- reread: x\n- search: q → y\n"
            write(folder, "01_research/counter_check.md", text)
            report, r = self.results(folder)
            self.assertFalse(r["K1"]["pass"])
            self.assertIn("independence (ex K3)", r["K1"]["note"])
            self.assertTrue(any("F999 is not a fact" in e for e in report.errors))

    def test_gate_02_without_counter_check(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            report = checks.validate_video(folder, gate="02")
            r = {x["id"]: x for x in report.results}
            self.assertFalse(r["K1"]["pass"])
            self.assertIn("counter_check.md is missing", r["K1"]["note"])

    def test_key_facts(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            facts = json.loads((folder / "01_research/facts.json").read_text())
            self.assertEqual([f["id"] for f in fc.key_facts(facts)], ["F012", "F020", "F031"])


if __name__ == "__main__":
    unittest.main()
