import copy
import unittest

from helpers import formats_examples, formats_script_md
from wdlib import schemas
from wdlib.convert import convert
from wdlib.rules import script_rules

EX = formats_examples()
CAST = copy.deepcopy(EX["cast"])
CAST["characters"].append({"id": "CH02", "label": "council member"})
CAST["characters"].append({"id": "CH03", "label": "the real CEO", "story": {"archetype": "x", "temperament": "y", "real_person": True}})
QFACT = {"id": "F900", "type": "opinion", "claim": "the CEO's lesson", "value": None, "unit": None, "as_of": "2023-05-27",
         "source": "SRC01", "locator": "p1", "status": "verified", "risk": "sensitive", "wording": None, "calc": None,
         "quote": "Confronting our mistake and, with humility, asking for help saved the company,"}
FACTS_Q = copy.deepcopy(EX["facts"]); FACTS_Q["facts"].append(QFACT)
CAST_Q = copy.deepcopy(CAST)
CAST_Q["characters"].append({"id": "CH04", "label": "the real founder", "story": {"archetype": "x", "temperament": "y",
    "real_person": True, "tier": "key", "speech": "quotes_only", "quote_facts": ["F900"]}})
CAST_Q["characters"].append({"id": "CH05", "label": "diner", "story": {"archetype": "x", "temperament": "y",
    "real_person": False, "tier": "extra", "speech": "none", "lines": 0}})

HEAD = """## S01 · Test
### B01.01 · Test block
> where: a room
> who: NARRATOR, CH01, CH03
> intent: test
> recon: no
> hook: yes
"""


def run(body):
    return convert(HEAD + body, video="001-example", facts=EX["facts"], cast=CAST)


class ConverterTests(unittest.TestCase):
    def test_formats_example_converts_and_passes_schema(self):
        doc, errs = convert(formats_script_md(), video="001-example", facts=EX["facts"], cast=CAST, version=7)
        self.assertEqual([str(e) for e in errs], [])
        self.assertEqual(schemas.validate("script", doc), [])
        want = EX["script"]["sections"][0]["blocks"][0]["lines"][0]
        got = doc["sections"][0]["blocks"][0]["lines"][0]
        for k in ("id", "speaker", "tone", "text", "facts", "keywords"):
            self.assertEqual(got[k], want[k], k)
        block = doc["sections"][0]["blocks"][0]
        self.assertEqual(block["who"], ["NARRATOR", "CH01", "CH02"])
        self.assertTrue(block["recon"])
        self.assertEqual(block["beats"], [{"line": "L02.03.03", "action": "CH01 slides the pay slip across the table"}])
        self.assertTrue(doc["sections"][0]["blocks"][0]["lines"][1]["relaunch"])

    def assertRefused(self, body, code, fragment):
        doc, errs = run(body)
        self.assertIsNone(doc)
        self.assertTrue(any(e.code == code and fragment in e.message for e in errs), [str(e) for e in errs])
        self.assertTrue(all(e.line > 0 for e in errs if e.code == code))

    def test_refusals(self):
        self.assertRefused("NARRATOR (angry): Hello.\n", "TONE", "unknown tone 'angry'")
        self.assertRefused("NARRATOR (calm): It cost {{$9.3 billion}} [F999].\n", "S1", "unknown fact id [F999]")
        self.assertRefused("NARRATOR (calm): It cost 9 billion dollars.\n", "S1", "figure without")
        self.assertRefused("NARRATOR (calm): Revenue fell by half a billion.\n", "S1", "figure without")
        self.assertRefused("CH09 (calm): Hello.\n", "SPEAKER", "CH09")
        self.assertRefused("NARRATOR (calm): Wait [PAUSE] for it.\n", "TAG", "[PAUSE]")
        self.assertRefused("CH03 (calm): I built this.\n", "REAL_PERSON", "real person")
        self.assertRefused("NARRATOR (calm): Buckle up, this is wild.\n", "PHRASE", "buckle up")
        self.assertRefused("NARRATOR (calm, shouted): Hello.\n", "TONE", "line flag 'shouted'")
        self.assertRefused("NARRATOR (calm): Hello.\nThis line is loose prose.\n", "SYNTAX", "unrecognised line")

    def runq(self, body, recon="yes"):
        head = HEAD.replace("> who: NARRATOR, CH01, CH03", "> who: NARRATOR, CH04, CH05").replace("> recon: no", f"> recon: {recon}")
        return convert(head + body, video="001-example", facts=FACTS_Q, cast=CAST_Q)

    def test_real_person_own_words_d48(self):
        doc, errs = self.runq("CH04 (calm): Confronting our mistake and, with humility, asking for help saved the company. [F900]\n")
        self.assertEqual([str(e) for e in errs], [])
        doc, errs = self.runq("CH04 (calm): Confronting our mistake… asking for help saved the company. [F900]\n")
        self.assertEqual([str(e) for e in errs], [])
        QFACT["quote"] = "\u201cYou know the phrase \u201930 days from going out of business,\u2019 I\u2019ve used for 33 years,\u201d"
        try:
            doc, errs = self.runq("CH04 (tension): 30 days from going out of business [F900].\n")
            self.assertEqual([str(e) for e in errs], [])
        finally:
            QFACT["quote"] = "Confronting our mistake and, with humility, asking for help saved the company,"

    def test_real_person_refusals_d48(self):
        def refused(body, fragment, recon="yes"):
            doc, errs = self.runq(body, recon)
            self.assertIsNone(doc)
            self.assertTrue(any(e.code == "REAL_PERSON" and fragment in e.message for e in errs), [str(e) for e in errs])
        refused("CH04 (calm): We will win this market, believe me. [F900]\n", "not their own documented words")
        refused("CH04 (calm): Asking for help saved the company, and confronting our mistake. [F900]\n", "not their own documented words")
        refused("CH04 (calm): Confronting our mistake saved us.\n", "must cite a fact of quote_facts")
        refused("CH04 (calm): Confronting our mistake and, with humility, asking for help saved the company. [F900]\n", "recon: yes", recon="no")
        refused("CH05 (calm): One coffee please.\n", "never speaks")

    def test_v3_real_person_free_speech_and_idea_tags(self):  # D-90, D-91: overview rule 3
        cast = copy.deepcopy(CAST_Q); cast["system"] = "v3"
        cast["characters"].append({"id": "CH06", "label": "the real CEO (v3)", "story": {"archetype": "x", "temperament": "y",
            "real_person": True, "tier": "key", "speech": "free"}})
        body = HEAD.replace("CH01, CH03", "CH06, CH05") + "> show: (L07) a badge flips twice\nCH06 (irony): Then we'd better order breakfast.\n"
        doc, errs = convert(body, video="003-x", facts=FACTS_Q, cast=cast)
        self.assertEqual([str(e) for e in errs], [])
        doc, errs = convert(body + "CH05 (calm): One coffee please.\n", video="003-x", facts=FACTS_Q, cast=cast)
        self.assertTrue(any(e.code == "REAL_PERSON" for e in errs))  # extras stay silent
        cast["system"] = None  # outside v3, speech free does not lift D-48
        doc, errs = convert(body.replace("> show: (L07) a badge flips twice\n", ""), video="003-x", facts=FACTS_Q, cast=cast)
        self.assertTrue(any(e.code == "REAL_PERSON" for e in errs))

    def test_sentence_level_fact_rule(self):
        doc, errs = run("NARRATOR (calm): In 2018 it raised {{$9.3 billion}} [F012]. Nobody asked why.\n")
        self.assertEqual(errs, [])
        self.assertEqual(doc["sections"][0]["blocks"][0]["lines"][0]["text"], "In 2018 it raised $9.3 billion. Nobody asked why.")

    def test_missing_block_fields_and_bad_numbering(self):
        doc, errs = convert("## S01 · T\n### B02.01 · X\nNARRATOR (calm): Hi.\n", video="001-example", facts=EX["facts"], cast=CAST)
        msgs = " | ".join(str(e) for e in errs)
        self.assertIn("must start with B01", msgs)
        self.assertIn("has no '> where:' line", msgs)

    def test_silent_block(self):  # D-40
        doc, errs = convert("## S01 · T\n### B01.01 · Night\n> where: street\n> who: NARRATOR\n> intent: let it sink in\n"
                            "> recon: no\n> hook: no\n> silence: 4.5\n> sound: rain only\n", video="001-example", facts=EX["facts"], cast=CAST)
        self.assertEqual(errs, [])
        self.assertEqual(doc["sections"][0]["blocks"][0]["silence_s"], 4.5)
        self.assertEqual(doc["stats"]["est_duration_s"], 4.5)
        self.assertEqual(schemas.validate("script", doc), [])

    def test_stats(self):
        doc, _ = run("NARRATOR (calm): One two three four.\nCH01 (irony): Five six.\n")
        self.assertEqual(doc["stats"]["words"], 6)
        self.assertAlmostEqual(doc["stats"]["dialogue_share"], 0.333)
        self.assertEqual(doc["stats"]["wpm_used"], script_rules()["wpm"])


if __name__ == "__main__":
    unittest.main()
