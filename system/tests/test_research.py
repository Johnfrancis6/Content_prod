"""Stage 01 helpers (wdlib.research): offline tests, no network."""
import json
import tempfile
import unittest
from pathlib import Path

import helpers  # noqa: F401  (puts system/ on sys.path)
from wdlib import checks, research as r

HTML = b"""<html><body><h2>Item 1. Business</h2><p>We were founded in 1993.</p>
<p>In April 2000, Microsoft paid us $200.0 million as an advance against graphics chip purchases.</p>
<table><tr><td>Data Center</td><td>$</td><td>193,737</td></tr></table></body></html>"""
TXT = b"""RISK FACTORS

As of October 25, 1998, the Company's accumulated
deficit was approximately $17.1 million.

                                 7
"""


class ResearchTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        root = Path(self.tmp.name)
        self._saved = r.VIDEOS, r.CACHE
        r.VIDEOS, r.CACHE = root / "videos", root / "cache"
        self.v = "001-test"
        r.init_facts(self.v, "Why?")
        for name, data in (("a.html", HTML), ("b.txt", TXT)):
            (root / name).write_bytes(data)
        self.e1, self.p1 = r.add_source(self.v, "https://example.invalid/a.html", "primary", "Annual report", "SEC",
                                        "2026-12-04", local_file=root / "a.html")
        self.e2, self.p2 = r.add_source(self.v, "https://example.invalid/b.txt", "primary", "Prospectus", "SEC",
                                        "2026-12-04", local_file=root / "b.txt")

    def tearDown(self):
        r.VIDEOS, r.CACHE = self._saved
        self.tmp.cleanup()

    def test_sources_get_ids_copies_and_hashes(self):
        self.assertEqual((self.e1["id"], self.e2["id"]), ("SRC01", "SRC02"))
        self.assertEqual(self.e1["sha256"], r.sha256_file(self.p1))
        self.assertTrue(self.e1["file"].startswith("sources/SRC01_"))

    def test_new_source_id_skips_gaps_and_never_reuses_an_id(self):
        # 002-anthropic, 2026-12-11: with SRC07 missing, count + 1 reused SRC15 and overwrote it
        doc = r.load_facts(self.v)
        doc["sources"] = [s for s in doc["sources"] if s["id"] != "SRC01"]
        (r.VIDEOS / self.v / "01_research" / "facts.json").write_text(json.dumps(doc))
        e3, _ = r.add_source(self.v, "https://example.invalid/c.html", "press", "Profile", "Press",
                             "2026-12-11", local_file=self.p1)
        self.assertEqual(e3["id"], "SRC03")

    def test_find_joins_wrapped_lines_and_gives_a_locator(self):
        hits = r.find(self.p2, "accumulated deficit was approximately")
        self.assertEqual(len(hits), 1)
        self.assertIn("$17.1 million", hits[0][0])
        self.assertIn("RISK FACTORS", hits[0][1])
        hits = r.find(self.p1, "advance against graphics chip")
        self.assertIn("Item 1. Business", hits[0][1])

    def test_quotes_are_checked_against_the_copy(self):
        self.assertTrue(r.quote_in_source(self.p1, "Microsoft paid us $200.0 million"))
        self.assertTrue(r.quote_in_source(self.p1, "Data Center $ 193,737"))
        self.assertFalse(r.quote_in_source(self.p1, "Microsoft paid us $300.0 million"))

    def _add_facts(self):
        d = r.load_facts(self.v)
        base = {"type": "fact", "status": "verified", "risk": "normal", "locator": "x", "source": "SRC01"}
        d["facts"] = [dict(base, id="F001", claim="a", value=12.0, quote="Microsoft paid us $200.0 million"),
                      dict(base, id="F002", claim="b", value=3500000),
                      dict(base, id="F003", claim="c", type="estimate")]
        r.save_facts(self.v, d)

    def test_calc_is_written_run_and_rechecked_by_r2(self):
        self._add_facts()
        self.assertEqual(r.write_calc(self.v, "F003", "price × shares", ["F001", "F002"], "F001 * F002", 0), 42000000)
        fact = next(f for f in r.load_facts(self.v)["facts"] if f["id"] == "F003")
        self.assertEqual(fact["calc"]["code"], "calc/F003.py")
        ok, why = checks._rerun_calc(r.research_dir(self.v), fact)
        self.assertTrue(ok, why)
        fact["value"] = 41000000
        self.assertFalse(checks._rerun_calc(r.research_dir(self.v), fact)[0])

    def test_verify_catches_a_wrong_quote_and_a_changed_copy(self):
        self._add_facts()
        self.assertEqual(r.verify(self.v), [])
        d = r.load_facts(self.v)
        d["facts"][0]["quote"] = "Microsoft paid us $999 million"
        r.save_facts(self.v, d)
        self.p2.write_bytes(TXT + b"edited")
        problems = r.verify(self.v)
        self.assertTrue(any("F001: quote not found" in p for p in problems), problems)
        self.assertTrue(any("SRC02: local copy does not match" in p for p in problems), problems)

    def test_xbrl_annual_keeps_full_years_and_the_latest_filing(self):
        cf = {"facts": {"us-gaap": {"Revenues": {"units": {"USD": [
            {"start": "2008-01-28", "end": "2009-01-25", "val": 1, "form": "10-K", "filed": "2009-03-13", "accn": "a"},
            {"start": "2008-01-28", "end": "2009-01-25", "val": 2, "form": "10-K", "filed": "2011-03-16", "accn": "b"},
            {"start": "2008-10-27", "end": "2009-01-25", "val": 9, "form": "10-K", "filed": "2009-03-13", "accn": "c"},
            {"start": "2009-01-26", "end": "2010-01-31", "val": 3, "form": "10-Q", "filed": "2010-03-01", "accn": "d"}]}}}}}
        rows = r.xbrl_annual(cf, "Revenues")
        self.assertEqual([(x["val"], x["accn"]) for x in rows], [(2, "b")])

    def test_facts_skeleton_is_schema_valid(self):
        from wdlib.schemas import validate
        doc = json.loads(r.facts_path(self.v).read_text())
        self.assertEqual(list(validate("facts", doc)), [])


if __name__ == "__main__":
    unittest.main()
