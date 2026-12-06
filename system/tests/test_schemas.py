import json
import unittest

from helpers import formats_examples
from jsonschema import Draft202012Validator
from wdlib import schemas
from wdlib.paths import CHANNEL, SCHEMAS


class SchemaTests(unittest.TestCase):
    def test_every_schema_is_valid_draft_2020_12(self):
        for path in SCHEMAS.glob("*.schema.json"):
            with self.subTest(schema=path.name):
                Draft202012Validator.check_schema(json.loads(path.read_text(encoding="utf-8")))

    def test_every_format_has_a_schema(self):
        for kind in set(schemas.FILE_KINDS.values()) | set(schemas.JSONL_KINDS.values()):
            with self.subTest(kind=kind):
                self.assertTrue((SCHEMAS / f"{kind}.schema.json").exists())
        self.assertEqual(set(schemas.kinds()), set(schemas.FILE_KINDS.values()) | set(schemas.JSONL_KINDS.values())
                         | set(schemas.DIR_KINDS.values()))

    def test_every_formats_md_example_passes_its_schema(self):
        for kind, doc in formats_examples().items():
            with self.subTest(kind=kind):
                self.assertEqual(schemas.validate(kind, doc), [])

    def test_contract_rules_inside_the_schemas(self):
        ex = formats_examples()
        f = json.loads(json.dumps(ex["facts"]))
        del f["facts"][0]["quote"]  # sensitive fact without a quote (R1)
        self.assertTrue(any("quote" in e for e in schemas.validate("facts", f)))
        n = json.loads(json.dumps(ex["notes"]))
        n[0]["severity"], n[0]["author"] = "blocking", "braintrust"  # only fact-check, legal, validators block
        self.assertTrue(schemas.validate("notes", n))
        a = json.loads(json.dumps(ex["facts"]))
        a["facts"][1]["wording"] = None  # an allegation must be attributed
        self.assertTrue(schemas.validate("facts", a))
        s = json.loads(json.dumps(ex["facts"]))
        s["sources"][0]["sha256"] = "9f2c…"  # abbreviated hashes are refused
        self.assertTrue(schemas.validate("facts", s))

    def test_seeded_channel_files(self):
        self.assertEqual(schemas.validate("licences", json.loads((CHANNEL / "licences.json").read_text())), [])
        self.assertEqual(schemas.validate("narrator", json.loads((CHANNEL / "narrator" / "narrator.json").read_text())), [])


if __name__ == "__main__":
    unittest.main()
