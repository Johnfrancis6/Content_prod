"""Launch skill /wd-video and wd-next (lot U7b): skill file parses, next block follows block_prompt.md §1."""
import json
import tempfile
import unittest
from pathlib import Path

from wdlib.launch import next_block
from wdlib.paths import REPO

READY_LINE = "Readiness: production may start (gate U7 signed off by Franco, 2026-12-10)"
SKILL = REPO / ".claude" / "skills" / "wd-video" / "SKILL.md"
GATE = {"date": "2026-12-09", "verdict": "approved", "versions": {"script": 1},
        "franco_notes": [], "notes_decided": [], "scores": []}


def front_matter(text):
    head, sep, _ = text.partition("\n---\n")
    if not text.startswith("---\n") or not sep:
        return None
    fields = {}
    for line in head.splitlines()[1:]:
        key, colon, value = line.partition(":")
        if colon and key.strip():
            fields[key.strip()] = value.strip()
    return fields


class LaunchSkill(unittest.TestCase):
    def test_skill_file_and_front_matter(self):
        fm = front_matter(SKILL.read_text(encoding="utf-8"))
        self.assertIsNotNone(fm, "SKILL.md must start with a --- front matter block")
        self.assertEqual(fm.get("name"), "wd-video")
        self.assertTrue(fm.get("description"))
        self.assertIn("block_prompt.md", SKILL.read_text(encoding="utf-8"))

    def _repo(self, tmp, ready=True):
        root = Path(tmp)
        (root / "docs").mkdir()
        mark = READY_LINE if ready else "- upgrade running"
        (root / "docs" / "STATE.md").write_text(f"# State\n## Where we are\n{mark}\n## Open points\n- x\n")
        (root / "videos").mkdir()
        return root

    def _video(self, root, brief=True, facts=None, gates=(), stage="block_B_ready"):
        v = root / "videos" / "002-acme"
        (v / "00_brief").mkdir(parents=True)
        if brief:
            (v / "00_brief" / "brief.md").write_text("subject")
        state = {"video": "002-acme", "stage": stage, "locks": {"facts": facts, "script": None, "audio": None,
                 "picture": None, "mix": None}}
        (v / "state.json").write_text(json.dumps(state))
        (v / "validations.json").write_text(json.dumps([dict(GATE, gate=g) for g in gates]))
        return v

    def test_next_block_follows_the_gates(self):
        cases = [
            (dict(brief=False), "A"), (dict(), "A"), (dict(facts=1), "B"), (dict(facts=1, gates=["G1"]), "C"),
            (dict(facts=1, gates=["G1", "G2"]), "D"), (dict(facts=1, gates=["G1", "G2", "G3"]), "E"),
            (dict(facts=1, gates=["G1", "G2", "G3", "G4"], stage="published"), None),
        ]
        for kwargs, expected in cases:
            with self.subTest(**{k: str(v) for k, v in kwargs.items()}), tempfile.TemporaryDirectory() as tmp:
                root = self._repo(tmp)
                self._video(root, **kwargs)
                res = next_block("002", repo=root)
                self.assertEqual(res["block"], expected, res["reason"])
                self.assertTrue(res["ready"])

    def test_no_folder_explicit_block_and_readiness(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = self._repo(tmp, ready=False)
            res = next_block("002", repo=root)
            self.assertEqual(res["block"], "A")
            self.assertFalse(res["ready"])
            self.assertTrue(any("readiness line" in w for w in res["warnings"]))
            res = next_block("002", "c", repo=root)
            self.assertEqual(res["block"], "C")
            self.assertTrue(any("G1 not approved" in w for w in res["warnings"]))

    def test_readiness_needs_the_exact_line(self):
        mentions = [
            '- U7b: on "go", STATE must say "upgrade done, 002 may start".',
            f'- On "go", the coordinator writes `{READY_LINE}`.',
            f'  {READY_LINE}', "Readiness: production may start (gate U7 signed off by Franco, <date>)",
        ]
        for text in mentions:
            with self.subTest(text=text), tempfile.TemporaryDirectory() as tmp:
                root = self._repo(tmp, ready=False)
                (root / "docs" / "STATE.md").write_text(f"# State\n## Where we are\n{text}\n")
                self.assertFalse(next_block("002", repo=root)["ready"])
        with tempfile.TemporaryDirectory() as tmp:
            self.assertTrue(next_block("002", repo=self._repo(tmp))["ready"])

    def test_repository_is_not_ready_before_gate_u7(self):
        if "U7 Closeout: done, waiting for Franco" in (REPO / "docs" / "STATE.md").read_text(encoding="utf-8"):
            self.assertFalse(next_block("002")["ready"])

    def test_rejected_gate_does_not_count(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = self._repo(tmp)
            v = self._video(root, facts=1)
            (v / "validations.json").write_text(json.dumps([dict(GATE, gate="G1", verdict="rejected")]))
            self.assertEqual(next_block("002-acme", repo=root)["block"], "B")

    def test_video_001_is_published(self):
        res = next_block("001")
        self.assertIsNone(res["block"])
        self.assertIn("nothing to start", res["reason"])


if __name__ == "__main__":
    unittest.main()
