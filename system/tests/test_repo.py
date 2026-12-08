import re
import unittest

from wdlib import checks, criteria
from wdlib.paths import EVALUATION_MD, REPO, RUBRICS, SYSTEM
from wdlib.rules import bible_sync_errors

SKILLS = ["producer", "research", "factcheck", "script", "production", "sound", "braintrust", "publish", "judge", "validate"]


class RepoTests(unittest.TestCase):
    def test_ci_passes_on_the_repository(self):
        errors = [e for r in checks.validate_repo() for e in r.errors]
        self.assertEqual(errors, [])

    def test_rules_and_bible_copy_are_in_sync(self):
        self.assertEqual(bible_sync_errors(), [])

    def test_criteria_registry_reads_every_stage_card(self):
        reg = criteria.registry()
        self.assertEqual(sorted({c["stage"] for c in reg.values()}), [f"{i:02d}" for i in range(1, 11)] + ["SY"])
        self.assertEqual(criteria.blocking_ids(), sorted(["R1", "K1", "CA1", "CA5", "S1", "PI1", "SO1", "SO4", "PU1"]))

    def test_skill_stubs(self):
        for name in SKILLS:
            with self.subTest(skill=name):
                path = SYSTEM / "skills" / f"wd-{name}" / "SKILL.md"
                text = path.read_text(encoding="utf-8")
                if "Status: stub" in text:  # a stage session replaces the stub with the working logic
                    self.assertLessEqual(len(text.splitlines()), 40)
                links = re.findall(r"\]\(([^)]+\.md)\)", text)
                self.assertTrue(any("stages/" in l or l.endswith(("orchestration.md", "evaluation.md", "formats.md")) for l in links))
                for link in links:
                    self.assertTrue((path.parent / link).resolve().exists(), link)
                for heading in ("## Purpose", "## Inputs", "## Outputs", "## Prohibited"):
                    self.assertIn(heading, text)

    def test_judge_rubrics_copy_the_anchors_of_evaluation_md(self):
        ev = EVALUATION_MD.read_text(encoding="utf-8")
        for rid in ("J-U",):  # evaluation v2 (D-84 Q2): one judge row, PU4
            with self.subTest(rubric=rid):
                rubric = (RUBRICS / f"{rid}.md").read_text(encoding="utf-8")
                block = re.search(rf"- \*\*{rid}, .*?(?=\n- \*\*J-|\n\n)", ev, re.S).group(0)
                anchors = re.findall(r"  - [135]: (.+)", block)
                self.assertEqual(len(anchors), 3)
                for a in anchors:
                    self.assertIn(a, rubric)

    def test_every_folder_has_a_readme(self):
        for base in ("system", "channel", "videos"):
            for d in [REPO / base, *(p for p in (REPO / base).rglob("*") if p.is_dir())]:
                if "__pycache__" in d.parts or "node_modules" in d.parts or "out" in d.parts or d.name in ("fixtures",) or d.parent.name == "skills" or d.name == "rubrics" \
                        or d.name in ("wdlib", "bin", "config", "tests", "narrator"):
                    continue
                with self.subTest(folder=str(d.relative_to(REPO))):
                    self.assertTrue((d / "README.md").exists())


if __name__ == "__main__":
    unittest.main()
