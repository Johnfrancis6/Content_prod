"""S2–S5 (stage card 05), computed from script.json by wdlib.script_eval."""
import unittest

from wdlib import script_eval as se


def line(lid, speaker, words, tone="calm", relaunch=False, text=None):
    text = text or " ".join(["word"] * words)
    return {"id": lid, "speaker": speaker, "tone": tone, "thought": False, "relaunch": relaunch, "text": text,
            "facts": [], "keywords": [], "words": len(text.split())}


def script(blocks, wpm=60):
    words = sum(l["words"] for b in blocks for l in b["lines"])
    dia = sum(l["words"] for b in blocks for l in b["lines"] if l["speaker"] != "NARRATOR")
    return {"sections": [{"id": "S01", "title": "T", "blocks": blocks}],
            "stats": {"words": words, "dialogue_share": round(dia / words, 3), "est_duration_s": 0, "wpm_used": wpm}}


def block(bid, lines, hook=False, silence=None):
    b = {"id": bid, "hook": hook, "lines": lines}
    if silence:
        b["silence_s"] = silence
    return b


class ScriptEvalTests(unittest.TestCase):
    def test_s2_range(self):
        s = script([block("B01.01", [line("L01.01.01", "NARRATOR", 8), line("L01.01.02", "CH01", 2)])])
        value, ok, _ = se.s2(s)
        self.assertEqual(value, 0.2)
        self.assertTrue(ok)
        s = script([block("B01.01", [line("L01.01.01", "NARRATOR", 6), line("L01.01.02", "CH01", 4)])])
        self.assertFalse(se.s2(s)[1])

    def test_s3_tipping_point_and_hook(self):  # 60 wpm: one word = 1 s
        s = script([block("B01.01", [line("L01.01.01", "NARRATOR", 10, tone="hook"), line("L01.01.02", "NARRATOR", 25)], hook=True),
                    block("B01.02", [line("L01.02.01", "NARRATOR", 30)])])
        value, ok, note = se.s3(s)
        self.assertEqual(value, 10.0)
        self.assertTrue(ok, note)
        s["sections"][0]["blocks"][0]["lines"][1]["words"] = 31   # hook ends at 41 s
        self.assertFalse(se.s3(s)[1])
        s["sections"][0]["blocks"][0]["lines"][0]["tone"] = "calm"
        self.assertEqual(se.s3(s)[0], None)

    def test_s4_counts_to_the_end_and_silences(self):
        s = script([block("B01.01", [line("L01.01.01", "NARRATOR", 50, relaunch=True)]),
                    block("B01.02", [line("L01.02.01", "NARRATOR", 60)], silence=20.0),
                    block("B01.03", [line("L01.03.01", "NARRATOR", 5, relaunch=True)])])
        value, ok, _ = se.s4(s)
        self.assertEqual(value, 85.0)     # 50 → 135 s (60 words + 20 s silence + 5 words)
        self.assertTrue(ok)
        s["sections"][0]["blocks"][1]["silence_s"] = 30.0
        self.assertFalse(se.s4(s)[1])

    def test_s5_figures_ignore_years_and_names(self):
        self.assertEqual(se.figures("In 1995, Diamond brought in 86% of revenue."), ["86"])
        self.assertEqual(se.figures("Its A100 and H100 chips, the NV1 and 3D graphics."), [])
        self.assertEqual(se.figures("Revenue fell from $4.1 billion to $3.4 billion."), ["$4.1", "$3.4"])
        self.assertEqual(se.figures("It paid $2000 in 1999."), ["$2000"])   # an amount that looks like a year (05b)
        s = script([block("B01.01", [line("L01.01.01", "NARRATOR", 0, text="It fell from $4.1 billion to $3.4 billion. In 2009 it lost $30 million.")])])
        value, ok, note, bad = se.s5(s)
        self.assertEqual(value, 1)
        self.assertFalse(ok)
        self.assertIn("L01.01.01", bad[0])


if __name__ == "__main__":
    unittest.main()
