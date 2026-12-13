"""mix_plan.py per-video rules and mix_render.py helpers (stage 09, block D s2 of 002). Offline: no audio decoded."""
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "sound"))
import mix_plan  # noqa: E402
import mix_render  # noqa: E402

RULES = {
    "kit_picks": {"KIT_DSP": "B"},
    "ambience": [{"match": "^desk ", "code": "KIT_WRK"}, {"match": "^park ", "code": "KIT_BRD"}],
    "spots": [{"kind": "dime", "match": "", "code": "KIT_DSP", "priority": 100},
              {"kind": "impact", "match": "^figure lands", "code": "KIT_TCK", "priority": 80},
              {"kind": "paper", "match": "", "code": "KIT_PAP", "priority": 5}],
    "spots_per_scene": 2, "min_gap_s": 2.0,
    "unspotted": {"highlight": "no marker sound in the kit", "foley:screen on": "no screen sound"},
    "gains": {"ambience": -12.0, "spot": -6.0, "KIT_DSP": -3.0},
    "music_gain_db": -3.0, "music_duck_db": -4.0,
    "music": [{"cue": "M1", "licence": "LIC-OV-0011", "from": 0.0, "to": 10.0, "fade_out_s": 0.1},
              {"cue": "M2", "licence": "LIC-XX-9999", "from": 10.0, "to": 20.0}],
}
EVENTS = [
    {"id": "E0001", "t": 0.0, "t_end": 10.0, "kind": "ambience", "what": "desk room tone (neutral)", "shot": "SH01.01.01"},
    {"id": "E0002", "t": 1.0, "kind": "paper", "what": "note in", "shot": "SH01.01.01"},
    {"id": "E0003", "t": 1.5, "kind": "impact", "what": "figure lands: $1", "shot": "SH01.01.01"},
    {"id": "E0004", "t": 6.0, "kind": "paper", "what": "note in", "shot": "SH01.01.02"},
    {"id": "E0005", "t": 8.0, "kind": "paper", "what": "card in: 2020", "shot": "SH01.01.03"},
    {"id": "E0006", "t": 9.0, "kind": "highlight", "what": "marker on the quote: X", "shot": "SH01.01.03"},
    {"id": "E0007", "t": 10.0, "t_end": 20.0, "kind": "ambience", "what": "park room tone (daylight)", "shot": "SH02.01.01"},
    {"id": "E0008", "t": 12.0, "kind": "dime", "what": "the dime spins", "shot": "SH02.01.01"},
    {"id": "E0009", "t": 14.0, "kind": "foley", "what": "screen on (app)", "shot": "SH02.01.02"},
    {"id": "E0010", "t": 15.0, "t_end": 18.0, "kind": "silence", "what": "B02.01 silent block (D-40)"},
]


def plan():
    with tempfile.TemporaryDirectory() as d:
        (Path(d) / "06_sound").mkdir()
        (Path(d) / "06_sound" / "events.json").write_text(json.dumps({"video": "002-anthropic", "events": EVENTS}))
        return mix_plan.plan_rules(Path(d), None, RULES)


class PlanRules(unittest.TestCase):
    def setUp(self):
        self.mix, self.codes, self.pending = plan()
        self.used = {i["event"]: i for i in self.mix["sfx"]}
        self.skipped = {s["event"]: s["why"] for s in self.mix["skipped"]}

    def test_every_event_used_or_skipped(self):
        self.assertEqual(set(self.used) | set(self.skipped), {e["id"] for e in EVENTS})
        self.assertFalse(set(self.used) & set(self.skipped))

    def test_spots_per_scene_by_priority_and_gap(self):
        # scene 01: figure (80) wins; note at 1.0 s is inside the 2 s gap; card (5, t=8) and note (5, t=6): cap 2 -> note at 6
        self.assertIn("E0003", self.used)
        self.assertIn("stronger spot still sounds", self.skipped["E0002"])
        self.assertIn("E0004", self.used)
        self.assertIn("not among the 2 spots of scene 01", self.skipped["E0005"])

    def test_one_spot_at_a_time_and_max_length(self):
        rules = dict(RULES, spot_max_s={"default": 2.0, "KIT_TCK": 5.0})
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / "06_sound").mkdir()
            (Path(d) / "06_sound" / "events.json").write_text(json.dumps({"video": "002-anthropic", "events": EVENTS}))
            mix = mix_plan.plan_rules(Path(d), None, rules)[0]
        used = {i["event"]: i for i in mix["sfx"]}
        skipped = {s["event"]: s["why"] for s in mix["skipped"]}
        self.assertEqual(used["E0003"]["max_s"], 5.0)
        self.assertIn("stronger spot still sounds", skipped["E0004"])   # 6.0 s < 1.5 + 5.0
        self.assertEqual(used["E0005"]["max_s"], 2.0)
        self.assertNotIn("max_s", used["E0001"])                        # beds are never cut

    def test_unspotted_kinds_and_prefixes(self):
        self.assertEqual(self.skipped["E0006"], "no marker sound in the kit")
        self.assertEqual(self.skipped["E0009"], "no screen sound")

    def test_kit_codes_resolve_with_picks(self):
        kit = json.loads((mix_plan.ROOT / "channel" / "sound_kit.json").read_text(encoding="utf-8"))["sounds"]
        b = next(s["licence"] for s in kit if s["code"] == "KIT_DSP" and s["candidate"] == "B")
        a = next(s["licence"] for s in kit if s["code"] == "KIT_WRK" and s["candidate"] == "A")
        self.assertEqual(self.used["E0008"]["sound"], b)
        self.assertEqual(self.used["E0008"]["gain_db"], -3.0)
        self.assertEqual(self.used["E0001"]["sound"], a)
        self.assertEqual(self.used["E0001"]["stem"], "ambience")

    def test_silence_adds_nothing(self):
        self.assertIn("D-40", self.skipped["E0010"])

    def test_unregistered_music_is_pending_not_written(self):
        self.assertEqual([m["cue"] for m in self.mix["music"]], ["M1"])
        self.assertEqual(self.mix["music"][0]["fade_out_s"], 0.1)
        self.assertIn("M2", self.pending)


class RenderHelpers(unittest.TestCase):
    def test_max_concurrent(self):
        layers = [(0, 10, "amb"), (0, 5, "M1"), (2, 3, "spot"), (2.5, 4, "spot2")]
        best, over = mix_render.max_concurrent(layers)
        self.assertEqual(best, 4)
        self.assertEqual(over, [2.5])
        self.assertEqual(mix_render.max_concurrent(layers[:3])[0], 3)

    def test_touching_layers_do_not_overlap(self):
        self.assertEqual(mix_render.max_concurrent([(0, 2, "a"), (2, 4, "b")])[0], 1)

    def test_voice_free(self):
        self.assertEqual(mix_render.voice_free([(0, 4), (10, 11), (20, 99)], 25.0), [(0, 4), (20, 25.0)])

    def test_audible_s(self):
        x = np.zeros((48000, 2), np.float32)
        x[:4800] = 0.5
        x[24000] = 0.001          # -54 dB under the peak: not audible
        self.assertAlmostEqual(mix_render.audible_s(x), 0.1)

    def test_sound_files_reads_kit(self):
        files = mix_render.sound_files(Path("/snd"))
        kit = json.loads((mix_plan.ROOT / "channel" / "sound_kit.json").read_text(encoding="utf-8"))["sounds"]
        s = kit[0]
        self.assertEqual(files[s["licence"]], (Path("/snd") / Path(s["file"]).name, s["code"]))

    def test_stem_of(self):
        self.assertEqual(mix_render.stem_of({"stem": "ambience"}, "KIT_WRK"), "ambience")
        self.assertEqual(mix_render.stem_of({}, "AMB_02"), "ambience")
        self.assertEqual(mix_render.stem_of({}, "SFX_07"), "sfx")


if __name__ == "__main__":
    unittest.main()
