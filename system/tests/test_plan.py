"""Stage 03 criteria (plan.py): P1 P2 P4 P5 P6 on a small invented plan (not the pilot)."""
import tempfile
import unittest

from helpers import formats_examples, template_copy, write
from wdlib import checks, plan

PLAN = """# Plan
## Promise
Title idea: the cheap ride. In 2019 the fare fell by 40 % [F012].
## Shape
- Cut-off: 2020-12-31 — on screen: "This story stops in 2020."
### Planned fingerprint
- hook: cold open
- device: follow one dollar
- pov: the driver
- ending: open question
- palette: lamp
- music_main: to choose at V1
- thumbnail_pattern: coin on a dashboard
- title_form: statement
## Sections
- S01 · The meeting [0:00–0:40] — relaunch: who pays for the discount?
{middle}
## Art direction
Base style D-30; colour script in #24304a for S01 (P5).
"""


def middle(n, length=80):
    lines, t = [], 40
    for i in range(n):
        a, b = t, t + length
        lines.append(f"- S{i + 2:02d} · Part [{a // 60}:{a % 60:02d}–{b // 60}:{b % 60:02d}] — relaunch: then what?")
        t = b
    return "\n".join(lines)


FACTS = {"facts": [{"id": "F012", "as_of": "2019-03"}, {"id": "F099", "as_of": "2021-02"}]}


class PlanTests(unittest.TestCase):
    def test_p1_valid_plan_and_timing_failures(self):
        good = PLAN.format(middle=middle(8))            # 40 + 8 × 80 = 680 s
        self.assertEqual(plan.p1(plan.parse(good)), (1.0, []))
        with_items = good.replace("who pays for the discount?", "who pays for the discount?\n  - Facts: F012\n  - Picture: coded")
        self.assertEqual(plan.p1(plan.parse(with_items)), (1.0, []))
        long_ = PLAN.format(middle=middle(6, 100))      # 100 s sections, 640 s
        value, bad = plan.p1(plan.parse(long_))
        self.assertLess(value, 1)
        self.assertTrue(any("100 s without a relaunch" in b for b in bad))
        short = PLAN.format(middle=middle(3))
        self.assertTrue(any("planned runtime 280 s" in b for b in plan.p1(plan.parse(short))[1]))
        no_time = good.replace("[0:00–0:40] ", "")
        self.assertTrue(any("S01: no estimated time" in b for b in plan.p1(plan.parse(no_time))[1]))

    def test_p2_needs_history_and_counts_differences(self):
        parsed = plan.parse(PLAN.format(middle=middle(8)))
        self.assertEqual(plan.p2(parsed, [])[0], None)
        same = dict(parsed["fingerprint"])
        other = {k: "x" for k in plan.FINGERPRINT_FIELDS}
        self.assertEqual(plan.p2(parsed, [other, same])[0], 0)
        self.assertEqual(plan.p2(parsed, [other])[0], 8)

    def test_p4_braintrust_form(self):
        n = lambda i, cause="c": {"id": f"N000{i}", "stage": "braintrust_1", "problem": "p", "effect": "e",
                                  "suspected_cause": cause, "status": "closed"}
        self.assertEqual(plan.p4([n(1), n(2), n(3)])[:2], (1.0, True))
        self.assertEqual(plan.p4([n(1), n(2), n(3, "")])[:2], (0.667, False))
        self.assertFalse(plan.p4([n(1), n(2)])[1])

    def test_p5_coverage(self):
        parsed = plan.parse(PLAN.format(middle=middle(2)))
        self.assertEqual(plan.p5(parsed, {"sections": [{"id": "S01"}, {"id": "S02"}]}), (0.667, ["S03"]))

    def test_p6_figures_cite_facts_before_the_cutoff(self):
        text = PLAN.format(middle=middle(8))
        parsed = plan.parse(text)
        self.assertEqual(plan.p6(text, parsed, FACTS), (1.0, []))
        bad_text = text.replace("[F012]", "") + "\nRevenue tripled by 2021 [F099].\n"
        value, bad = plan.p6(bad_text, plan.parse(bad_text), FACTS)
        self.assertTrue(any("figure without a fact id" in b for b in bad))
        self.assertTrue(any("F099 is dated 2021-02, after the cut-off 2020-12-31" in b for b in bad))
        ids_text = text + "\nFranco picks the look at G1 (D-84 Q4), as on 001; A3 drafts it.\n"   # pipeline v2 ids
        self.assertEqual(plan.p6(ids_text, plan.parse(ids_text), FACTS), (1.0, []))
        no_cut = text.replace("- Cut-off:", "- Cutoff")
        self.assertTrue(any("Cut-off" in b for b in plan.p6(no_cut, plan.parse(no_cut), FACTS)[1]))

    def test_criteria_reported_by_validate_video(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = template_copy(tmp)
            write(folder, "02_story/plan.md", PLAN.format(middle=middle(8)))
            ex = formats_examples()
            write(folder, "02_story/colour_script.json", ex["colour_script"])
            report = checks.validate_video(folder)
            r = {x["id"]: x for x in report.results}
            self.assertIsNone(r["P2"]["pass"])
            self.assertFalse(r["P5"]["pass"])           # the example colours S01 only
            self.assertFalse(r["P1"]["pass"])           # P1 includes ex P6: no facts.json in the template, F012 unknown
            self.assertIn("structure 1.0", r["P1"]["note"])
            self.assertIsNone(r["P8"]["pass"])          # information only on 001 (from 002)
            self.assertFalse(any(x["blocking"] for x in r.values() if x["id"].startswith("P")))

    def test_p7_dialogue_budget(self):
        base = PLAN.format(middle=middle(8))
        self.assertEqual(plan.p7(base)[0], None)                       # no budget: recorded, not failed
        budget = ("### Dialogue budget\nEstimate.\n- Spoken words: 1700\n\n| Section | Who | Lines | Words |\n|---|---|---|---|\n"
                  "| S02 | CH01 ↔ CH02 | 6 | 50 |\n| S03 | CH03 quote F012 and CH01 | 3 | 47 + 6 + 14 |\n")
        text = base.replace("## Sections", budget + "## Sections")
        value, passed, note = plan.p7(text)
        self.assertEqual((value, passed), (round(117 / 1700, 3), False))   # under 10 %
        self.assertIn("117 dialogue words", note)
        value, passed, _ = plan.p7(text.replace("| 6 | 50 |", "| 6 | 300 |"))
        self.assertTrue(passed)                                          # 367 / 1700 ≈ 21.6 %
        self.assertFalse(plan.p7(text.replace("| 6 | 50 |", "| 6 | 400 |"))[1])   # above 25 %
        # P6 skips the budget's counts but still sees figures elsewhere
        facts = {"facts": [{"id": "F012", "as_of": "2019-03"}]}
        self.assertEqual(plan.p6(text, plan.parse(text), facts), plan.p6(base, plan.parse(base), facts))

    def test_ca1_not_due_before_casting(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = template_copy(tmp)
            write(folder, "03_cast/cast.json", {"video": "001-example", "characters": [
                {"id": "CH01", "label": "the driver", "story": {"archetype": "a", "temperament": "b", "real_person": False}}]})
            r = {x["id"]: x for x in checks.validate_video(folder, gate="03").results}
            self.assertIsNone(r["CA1"]["pass"])
            self.assertIn("not due yet", r["CA1"]["note"])
            r = {x["id"]: x for x in checks.validate_video(folder, gate="04").results}
            self.assertFalse(r["CA1"]["pass"])

    def test_ca4_counts_sheets_and_ca1_skips_voices_of_silent_roles(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = template_copy(tmp)
            look = {"style": "base D-30", "sheet": "cast/CH01_sheet.png", "poses": ["idle", "point", "shrug", "hips"],
                    "mouths": ["smile", "o", "talk"], "status": "locked"}
            story = {"archetype": "a", "temperament": "b", "real_person": False, "tier": "key", "speech": "free"}
            silent = {"archetype": "c", "temperament": "d", "real_person": False, "tier": "tertiary", "speech": "none"}
            voice = {"brief": "x", "sample": "cast/CH01_sample.mp3", "licence_ref": "LIC-EL-0001", "fallback": "y", "status": "locked"}
            cast = {"video": "001-example", "characters": [
                {"id": "CH01", "label": "a", "story": story, "voice": voice, "look": look},
                {"id": "CH02", "label": "b", "story": silent, "voice": {"brief": "no voice", "status": "not_needed"},
                 "look": dict(look, poses=["idle", "think"], sheet="cast/CH02_sheet.png")}]}
            write(folder, "03_cast/cast.json", cast)
            report = checks.validate_video(folder, gate="06")
            r = {x["id"]: x for x in report.results}
            self.assertNotIn("CA4", r)                                # ex CA4: a lint warning (evaluation v2)
            self.assertTrue(any("model sheet: CH02: 2 poses" in w for w in report.warnings))
            self.assertTrue(r["CA1"]["pass"])                         # CH02 never speaks: no voice to lock
            cast["characters"][1]["story"] = dict(silent, speech="free")
            write(folder, "03_cast/cast.json", cast)
            r = {x["id"]: x for x in checks.validate_video(folder, gate="06").results}
            self.assertFalse(r["CA1"]["pass"])                        # a speaking role must lock its voice


if __name__ == "__main__":
    unittest.main()
