import copy
import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

from helpers import FILES, PLAN_MD, formats_examples, template_copy, valid_video, write
from wdlib import checks, cli
from wdlib.paths import REPO, SCHEMAS


def cli_out(*args):
    buf = io.StringIO()
    with redirect_stdout(buf):
        rc = cli.main(list(args))
    return rc, buf.getvalue()


def broken(kind, doc):
    """Remove the first required property (of the document, or of its first item for array files)."""
    schema = json.loads((SCHEMAS / f"{kind}.schema.json").read_text())
    doc = copy.deepcopy(doc)
    if schema["type"] == "array":
        item = schema["items"]
        doc[0].pop(item["required"][0])
        return doc, item["required"][0]
    doc.pop(schema["required"][0])
    return doc, schema["required"][0]


class TemplateTests(unittest.TestCase):
    def test_empty_template_validates(self):
        rc, out = cli_out("video", str(REPO / "videos" / "_template"))
        self.assertEqual(rc, 0, out)
        self.assertIn("OK", out)

    def test_one_broken_example_of_each_kind_fails_with_a_clear_message(self):
        ex = formats_examples()
        for kind, rel in FILES.items():
            with self.subTest(kind=kind), tempfile.TemporaryDirectory() as tmp:
                folder = template_copy(tmp)
                doc, prop = broken(kind, ex[kind])
                write(folder, rel, doc)
                rc, out = cli_out("video", str(folder))
                self.assertEqual(rc, 1, out)
                self.assertIn(rel, out)
                self.assertIn(f"'{prop}' is a required property", out)

    def test_broken_script_md_and_plan_md(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            md = folder / "02_story" / "script.md"
            md.write_text(md.read_text().replace("NARRATOR (tension)", "NARRATOR (angry)"))
            write(folder, "02_story/plan.md", PLAN_MD.replace("## Shape", "## Form"))
            rc, out = cli_out("video", str(folder))
            self.assertEqual(rc, 1)
            self.assertIn("02_story/script.md:", out)
            self.assertIn("unknown tone 'angry'", out)
            self.assertIn("missing heading '## Shape'", out)

    def test_other_refusals(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = template_copy(tmp, "bad_name")
            write(folder, "01_research/notes.json", [])            # wrong folder
            write(folder, "02_story/draft.json", {})                # no schema
            (folder / "state.json").write_text("{not json")         # invalid JSON
            rc, out = cli_out("video", str(folder))
            self.assertEqual(rc, 1)
            for frag in ("folder name must be NNN-slug", "wrong folder: notes.json belongs in the video root",
                         "no schema for this file", "invalid JSON at line 1"):
                self.assertIn(frag, out)


class FullVideoTests(unittest.TestCase):
    def test_all_examples_together_validate_and_link(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            report = checks.validate_video(folder)
            self.assertEqual(report.errors, [])
            self.assertEqual(len(report.checked), 23)

    def test_hand_edited_script_json_is_refused(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            p = folder / "02_story" / "script.json"
            doc = json.loads(p.read_text())
            doc["sections"][0]["blocks"][0]["lines"][0]["text"] = "Edited by hand."
            p.write_text(json.dumps(doc))
            report = checks.validate_video(folder)
            self.assertTrue(any("differs from script.md" in e for e in report.errors))

    def test_cross_reference_errors(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            shots = json.loads((folder / "05_production/shots.json").read_text())
            shots["shots"][0]["block"] = "B09.09"
            shots["shots"][0]["layers"][0]["asset"] = "A0999"
            write(folder, "05_production/shots.json", shots)
            report = checks.validate_video(folder)
            self.assertIn("05_production/shots.json: $.shots[0].block: B09.09 is not in script.json", report.errors)
            self.assertIn("05_production/shots.json: $.shots[0].layers[0].asset: A0999 is not in assets.json", report.errors)


class BlockingCriteriaTests(unittest.TestCase):
    def results(self, folder, gate=None):
        report = checks.validate_video(folder, gate=gate)
        return report, {r["id"]: r for r in report.results}

    def test_the_gate_criteria_on_the_examples(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            report, r = self.results(folder)
            self.assertEqual(sorted(k for k, v in r.items() if v["blocking"]),
                             sorted(["R1", "K1", "CA1", "S1", "PI1", "SO1", "SO4", "PU1"]))  # + CA5 when a real person is cast
            for cid in ("R1", "S1", "PI1", "SO1", "PU1"):
                self.assertTrue(r[cid]["pass"], cid)
            self.assertFalse(r["K1"]["pass"])        # F031 is in the central question but has no verdict
            self.assertIn("F031", r["K1"]["note"])
            self.assertFalse(r["CA1"]["pass"])       # CH02 has no story/voice/look
            self.assertFalse(r["SO4"]["pass"])       # example tracks are not in channel/licences.json
            self.assertEqual(report.errors, [])      # without --gate, criteria inform only

    def test_gate_makes_criteria_fatal_up_to_its_stage(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            report, _ = self.results(folder, gate="01")
            self.assertEqual(report.errors, [])      # R1, R2 pass; K1 belongs to stage 02
            report, _ = self.results(folder, gate="02")
            self.assertTrue(any("K1 fails at gate 02" in e for e in report.errors))

    def test_r1_detects_a_wrong_stored_calc_value(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            write(folder, "01_research/calc/F031.py", "print(0.61)\n")
            _, r = self.results(folder)
            self.assertFalse(r["R1"]["pass"])           # R1 includes ex R2 (evaluation v2)
            self.assertIn("computed 0.61, stored 0.58", r["R1"]["note"])

    def test_pi1_refuses_hard_coded_numbers(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            shots = json.loads((folder / "05_production/shots.json").read_text())
            shots["shots"][0]["layers"][2]["props"]["label"] = "$9.3B"
            write(folder, "05_production/shots.json", shots)
            _, r = self.results(folder)
            self.assertFalse(r["PI1"]["pass"])

    def test_write_evals(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            rc, out = cli_out("video", str(folder), "--write-evals")
            doc = json.loads((folder / "evals.json").read_text())
            ids = [x["id"] for x in doc["results"]]
            self.assertIn("R1", ids)
            self.assertNotIn("R2", ids)
            self.assertIn("S2", ids)                 # the example result is kept
            rc, out = cli_out("video", str(folder), "--write-evals")
            self.assertEqual(len(json.loads((folder / "evals.json").read_text())["results"]), len(doc["results"]))


class ReelCriteriaTests(unittest.TestCase):
    """T2r (card 06) and the reel coverage log (ex T1r): from storyreel.json and table_read.json, else T2r from script.json's estimate."""

    def results(self, folder):
        report = checks.validate_video(folder)
        return report, {r["id"]: r for r in report.results + report.logs}

    def test_t1r_t2r_on_the_examples(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            report, r = self.results(folder)
            self.assertEqual(report.errors, [])
            self.assertEqual(r["T1r"]["value"], 1.0)          # the script example has one block, B02.03, with a still
            self.assertTrue(r["T1r"]["pass"])
            self.assertEqual(r["T2r"]["value"], 655.2)        # measured on the table read
            self.assertTrue(r["T2r"]["pass"])
            self.assertIn("measured on the table read", r["T2r"]["note"])
            self.assertIn("script is now v7", r["T2r"]["note"])  # the example table read is of script v3

    def test_t1r_counts_blocks_without_a_time_or_still(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            reel = json.loads((folder / "05_production/storyreel.json").read_text())
            reel["blocks"][0]["to_s"] = reel["blocks"][0]["from_s"]
            write(folder, "05_production/storyreel.json", reel)
            _, r = self.results(folder)
            self.assertEqual(r["T1r"]["value"], 0.0)
            self.assertFalse(r["T1r"]["pass"])
            self.assertEqual(r["T1r"]["evidence"], ["B02.03"])

    def test_t2r_out_of_range_and_estimate_without_table_read(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            tr = json.loads((folder / "04_audio/table_read.json").read_text())
            tr["running_time_s"] = 1060.0  # above 17 min (D-88)
            write(folder, "04_audio/table_read.json", tr)
            _, r = self.results(folder)
            self.assertFalse(r["T2r"]["pass"])
            (folder / "04_audio/table_read.json").unlink()
            _, r = self.results(folder)
            self.assertIn("estimated from script.json", r["T2r"]["note"])
            self.assertEqual(r["T2r"]["value"], json.loads((folder / "02_story/script.json").read_text())["stats"]["est_duration_s"])

    def test_unknown_line_in_table_read_is_refused(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            tr = json.loads((folder / "04_audio/table_read.json").read_text())
            tr["lines"][0]["id"] = "L09.09.09"
            write(folder, "04_audio/table_read.json", tr)
            report, _ = self.results(folder)
            self.assertIn("04_audio/table_read.json: $.lines[0].id: L09.09.09 is not in script.json", report.errors)


if __name__ == "__main__":
    unittest.main()


class VoiceCriteriaTests(unittest.TestCase):
    """Voice logs, ex VO1 VO2 VO3 VO5 (card 07): from lines.json and blocks.json (session 07)."""

    def test_vo_criteria(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = valid_video(tmp)
            line = {"id": "L02.03.01", "speaker": "NARRATOR", "tone": "tension", "spoken": "The council voted.", "file": "audio/lines/L02.03.01.wav",
                    "take": 1, "duration_s": 1.2, "wer": 0.0, "heard": "The council voted.", "retake": False, "status": "ok"}
            bad = dict(line, id="L02.03.02", wer=0.2, heard="The council voter.", retake=True, status="flagged")
            write(folder, "04_audio/lines.json", {"video": "001-example", "script_version": 7, "vo1_max_wer": 0.03, "first_seed": 1235,
                                                  "throughput": {"takes": 6, "compute_s": 7200, "audio_s": 900, "x_real_time": 8.0, "where": "test"},
                                                  "lines": [line, bad]})
            write(folder, "04_audio/blocks.json", {"video": "001-example", "sample_rate": 48000, "blocks": [
                {"id": "B02.03", "file": "audio/blocks/B02.03.wav", "start": 0.0, "end": 3.0,
                 "lines": [{"id": "L02.03.01", "start": 0.0, "end": 1.2}, {"id": "L02.03.02", "start": 1.7, "end": 3.0}], "lufs": -17.2, "gap_after_s": 0.5}]})
            report = checks.validate_video(folder)
            self.assertFalse(any(x["id"].startswith("VO") for x in report.results))  # tool loops and logs (evaluation v2)
            r = {x["id"]: x for x in report.logs}
            self.assertEqual(r["VO1"]["value"], 0.5)
            self.assertFalse(r["VO1"]["pass"])
            self.assertIn("L02.03.02", r["VO1"]["evidence"][0])
            self.assertEqual(r["VO3"]["value"], 0.5)
            self.assertFalse(r["VO3"]["pass"])
            self.assertEqual(r["VO5"]["value"], 2.0)
            self.assertTrue(r["VO5"]["pass"])
            self.assertEqual(r["VO2"]["value"], 0.0)
            self.assertFalse(r["VO2"]["pass"])
