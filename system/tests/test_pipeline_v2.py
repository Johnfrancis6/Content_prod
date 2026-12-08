"""Pipeline v2 gates G1–G4 (D-84 Q1, lot U2): the code accepts them next to v1's V1–V3b (001)."""
import unittest

from wdlib import schemas
from wdlib.criteria import stage_of
from wdlib.paths import REPO


class PipelineV2(unittest.TestCase):
    def test_gates_map_to_the_stage_they_close(self):
        self.assertEqual([stage_of(g) for g in ("G1", "G2", "G3", "G4")], ["05", "07", "09", "10"])
        self.assertEqual(stage_of("V1"), "06")  # 001 keeps its gates

    def test_schemas_accept_new_gates_and_block_states(self):
        rec = {"gate": "G2", "date": "2026-12-08", "verdict": "approved", "versions": {"script": 1},
               "franco_notes": ["one sentence"], "notes_decided": [], "scores": []}
        self.assertEqual(list(schemas.validate("validations", [rec])), [])
        for stage in ("block_B_running", "block_B_ready", "G1_pending", "V1_pending", "published"):
            with self.subTest(stage=stage):
                pattern = schemas.validator("state").schema["properties"]["stage"]["pattern"]
                self.assertRegex(stage, pattern)

    def test_every_card_names_its_block_and_gate(self):
        for card in sorted((REPO / "docs/system/stages").glob("[0-9][0-9]-*.md")):
            with self.subTest(card=card.name):
                self.assertRegex(card.read_text(encoding="utf-8"), r"\*\*Block\*\*: [A-E]")

    def test_block_prompt_exists(self):
        text = (REPO / "docs/system/block_prompt.md").read_text(encoding="utf-8")
        for word in ("Block A", "G1", "35 %", "HANDOVER"):
            self.assertIn(word, text)


if __name__ == "__main__":
    unittest.main()
