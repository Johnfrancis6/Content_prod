import importlib.machinery
import importlib.util
import io
import contextlib
import tempfile
import unittest
from pathlib import Path

BIN = Path(__file__).resolve().parents[1] / "bin" / "wd-reading"
loader = importlib.machinery.SourceFileLoader("wd_reading", str(BIN))
wd = importlib.util.module_from_spec(importlib.util.spec_from_loader("wd_reading", loader))
loader.exec_module(wd)

SCRIPT = """# Test
## S01 · A · Secret plan
### B01.01 · Block
> intent: hidden note
> show: a phone [F001]
NARRATOR (hook): Who runs this phone [F001]? Not you.
CH01 (calm): Really?
"""


class Reading(unittest.TestCase):
    def run_on(self, text):
        with tempfile.TemporaryDirectory() as d:
            story = Path(d) / "02_story"; story.mkdir()
            (story / "script.md").write_text(text, encoding="utf-8")
            with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
                code = wd.main([d, "--title", "T"])
            pack = story / "reader_pack.md"
            return code, pack.read_text(encoding="utf-8") if pack.exists() else ""

    def test_pack_hides_the_dossier(self):
        code, pack = self.run_on(SCRIPT)
        self.assertEqual(code, 0)
        for hidden in ("F001", "Secret plan", "hidden note"):
            self.assertNotIn(hidden, pack)
        self.assertIn("Who runs this phone? Not you.", pack)
        self.assertIn("CH01: Really?", pack)

    def test_too_many_questions_in_the_first_minute(self):
        self.assertEqual(self.run_on(SCRIPT + "NARRATOR (question): Why? How?\n")[0], 1)

    def test_questions_are_split_at_one_minute(self):
        m = wd.measure([("line", "word " * 170 + "end. Why? How?", "NARRATOR")], wpm=160)
        self.assertEqual((m["q_first_min"], m["questions"]), (0, 2))

    def test_no_line_is_an_error(self):
        self.assertEqual(self.run_on("# empty\n")[0], 2)


if __name__ == "__main__":
    unittest.main()
