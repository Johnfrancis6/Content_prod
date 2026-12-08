"""Lot U6 (D-84 Q6, Q7, Q15): title form lint, thumbnail options schema."""
import json
import sys
import unittest
from pathlib import Path

from helpers import formats_examples
from wdlib import schemas

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "publish"))
import clearance  # noqa: E402


class PublishV2Tests(unittest.TestCase):
    def test_format_titles_warn(self):
        self.assertTrue(clearance.title_issues(["Nvidia explained in 11 minutes"], 687))
        self.assertTrue(clearance.title_issues(["The bet in 10 min"], 687))  # wrong duration too
        self.assertEqual(clearance.title_issues(["Nvidia Nearly Went Bankrupt. Then It Bet Again."], 687), [])

    def test_thumbnail_options_are_descriptions_first(self):
        pub = json.loads(json.dumps(formats_examples()["publish"]))
        pub["promise"] = "A chip start-up that nearly died bet again; we score each bet from documents."
        opt = {"id": "T1", "conflict": "bet one crossed out", "image": "ledger, red line", "emotion": "founder's dread",
               "text": "BET ONE: LOST", "status": "described"}
        pub["thumbnail_options"] = [opt, dict(opt, id="T2")]
        pub["test_compare"] = {"available": None, "checked": "2026-12-08"}
        self.assertEqual(schemas.validate("publish", pub), [])
        pub["thumbnail_options"][0]["status"] = "drawn"
        self.assertTrue(schemas.validate("publish", pub))
        pub["thumbnail_options"] = [opt]  # 2–3 options
        self.assertTrue(schemas.validate("publish", pub))


if __name__ == "__main__":
    unittest.main()
