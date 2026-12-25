"""spoken.py: numbers as the narrator says them (stage 07 --spoken-numbers). Offline."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "sound"))
import spoken  # noqa: E402


class SpokenNumbers(unittest.TestCase):
    def test_wer_ignores_notation_not_figures(self):
        from final_voice import wer
        self.assertEqual(wer("valued it at eight hundred and fifty-two billion.", "valued it at $852 billion."), 0)
        self.assertEqual(wer("A hundred and twenty-three million a day.", "123 million a day."), 0)
        self.assertEqual(wer("We spent two sixty.", "We spent $2.60."), 0)
        self.assertGreater(wer("eight hundred and fifty-two billion", "$825 billion"), 0)
        self.assertGreater(wer("forty-five billion", "$45 million"), 0)

    def test_day_before_month(self):
        self.assertEqual(spoken.numbers_in_words("30 November 2022."), "The thirtieth of November twenty twenty-two.")
        self.assertEqual(spoken.numbers_in_words("Friday, 17 November 2023."), "Friday, the seventeenth of November twenty twenty-three.")
        self.assertEqual(spoken.numbers_in_words("21 May"), "The twenty-first of May")

    def test_trailing_zero_decimal_is_dropped(self):
        self.assertEqual(spoken.numbers_in_words("another $26.0 billion of shares"),
                         "Another twenty-six billion dollars of shares")

    def test_other_decimals_kept(self):
        self.assertEqual(spoken.numbers_in_words("sold $81.34 billion"),
                         "Sold eighty-one point three four billion dollars")

    def test_share_price_in_dollars_and_cents(self):
        self.assertEqual(spoken.numbers_in_words("it touched $73.85."),
                         "It touched seventy-three dollars and eighty-five cents.")

    def test_singular_advance(self):
        self.assertEqual(spoken.numbers_in_words("a $200 million advance"), "A two hundred million dollar advance")

    def test_money_range_has_one_unit(self):  # 008: was 'thirty dollars to forty billion dollars'
        self.assertEqual(spoken.numbers_in_words("roughly $30 to $40 billion, on paper"),
                         "Roughly thirty to forty billion dollars, on paper")


class LineTiming(unittest.TestCase):
    """Per-line pauses and word times (Franco, 2026-12-24)."""

    def test_sentences(self):
        from final_voice import sentences
        self.assertEqual(sentences('It eats so much… you lose. Yes? "No." OK'), ["It eats so much… you lose.", "Yes?", '"No."', "OK"])

    def test_word_times_fill_a_missed_word(self):
        from final_voice import word_times
        self.assertEqual(word_times("One big box.", [("one", 0.0, 0.2), ("box", 0.6, 1.0)], 1.2),
                         [["One", 0.0, 0.2], ["big", 0.2, 0.6], ["box.", 0.6, 1.0]])

    def test_script_timing_line(self):
        sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
        from wdlib.convert import convert
        md = ("## S01 · A\n### B01.01 · x\n> where: a\n> who: NARRATOR\n> intent: b\n> recon: no\n> hook: no\n"
              "> timing L01.01.01: breaks 0.8; pause 1; rate 0.95\n\nNARRATOR (calm): One. Two.\nNARRATOR (calm): Three.\n")
        doc, errs = convert(md, video="001-test", facts={"facts": []}, cast={"characters": []})
        self.assertEqual(errs, [])
        a, b = doc["sections"][0]["blocks"][0]["lines"]
        self.assertEqual((a["breaks"], a["pause_s"], a["rate"]), ([0.8], 1.0, 0.95))
        self.assertNotIn("pause_s", b)


if __name__ == "__main__":
    unittest.main()
