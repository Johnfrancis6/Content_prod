import importlib.machinery
import importlib.util
import math
import unittest
from pathlib import Path

BIN = Path(__file__).resolve().parents[1] / "bin" / "wd-camera"
loader = importlib.machinery.SourceFileLoader("wd_camera", str(BIN))
wd = importlib.util.module_from_spec(importlib.util.spec_from_loader("wd_camera", loader))
loader.exec_module(wd)


def ease(a, b, t0, t1, n):
    """A value at 30 images a second that goes from a to b between t0 and t1, soft at both ends."""
    out = []
    for i in range(n):
        u = max(0, min(1, (i / 30 - t0) / (t1 - t0)))
        out.append(a + (b - a) * u * u * (3 - 2 * u))
    return out


def shot(k, x=None):
    x = x or [960] * len(k)
    return [[a, b, 540] for a, b in zip(k, x)]


CALM = shot(ease(1, 1.5, 1, 3, 180))          # 6 s: still, comes closer, still
CLOSE = shot([2.4] * 150)


def track(*shots):
    cuts, all_ = [], []
    for s in shots:
        cuts.append(len(all_) / 30)
        all_ += s
    return {"cuts": cuts, "end": len(all_) / 30, "track": all_}


def entry(at, **k):
    return {"at": at, "chapter": 1, "from": "street", "to": "street", "type": "cut", "why": "closer to the face",
            "eye_out": [.5, .5], "eye_in": [.55, .5], **k}


OPEN = entry(0, type="open")


class Camera(unittest.TestCase):
    def points(self, tr, plan=None):
        s = wd.measure(tr)
        return wd.check_shots(s, plan) + (wd.check_plan(s, plan) if plan is not None else [])

    def has(self, points, text):
        self.assertTrue(any(text in p for p in points), points)

    def test_calm_camera_passes(self):
        self.assertEqual(self.points(track(CALM, CLOSE), [OPEN, entry(6)]), [])

    def test_too_fast(self):
        self.has(self.points(track(shot(ease(1, 3, 1, 1.5, 180)))), "zooms at")
        self.has(self.points(track(shot([1] * 180, ease(200, 1700, 1, 1.6, 180)))), "slides at")

    def test_zoom_back_and_forth(self):
        self.has(self.points(track(shot(ease(1, 1.3, .5, 2, 60) + ease(1.3, 1, 0, 1.5, 60) + ease(1, 1.3, 0, 1.5, 90)))), "changes direction")

    def test_cut_while_moving(self):
        p = self.points(track(shot([1 * 1.1 ** (i / 30) for i in range(180)])))
        self.has(p, "moving at the cut")

    def test_shake_is_not_a_move(self):
        x = [960 + (8 if i % 4 < 2 else -8) * (30 < i < 40) for i in range(180)]
        self.assertFalse([p for p in self.points(track(shot([1.5] * 180, x))) if "direction" in p or "zooms" in p])

    def test_strong_move_needs_reason_and_is_rare(self):
        fast = shot(ease(1, 2, .5, 1.5, 180))
        self.assertEqual(self.points(track(fast), [entry(0, type="open", strong=True)]), [])
        self.has(self.points(track(fast), [entry(0, type="open", strong=True, why="")]), "without a reason")
        self.has(self.points(track(fast, fast), [entry(0, type="open", strong=True), entry(6, strong=True)]), "after the last one")

    def test_reading_time(self):
        self.has(self.points(track(CALM), [entry(0, type="open", hold=[[1.5, 2.5]])]), "something to notice")
        self.assertEqual(self.points(track(CALM), [entry(0, type="open", hold=[[3.2, 5.5]])]), [])

    def test_no_floating_during_a_hold(self):
        hold = [entry(0, type="open", hold=[[2, 4]])]
        self.assertEqual(self.points(track(shot([1.5] * 180)), hold), [])
        float_ = [960 + 12 * math.sin(i / 20) for i in range(180)]
        self.has(self.points(track(shot([1.5] * 180, float_)), hold), "something to notice")
        self.has(self.points(track(shot([1.5 * 1.01 ** (i / 30) for i in range(180)])), hold), "something to notice")

    def test_transitions(self):
        tr = track(CALM, CLOSE)
        self.has(self.points(tr, [OPEN]), "not in the plan")
        self.has(self.points(tr, [OPEN, entry(6, to="market")]), "plain cut to another place")
        self.has(self.points(tr, [OPEN, entry(6, to="market", type="match")]), "without its link")
        self.has(self.points(tr, [OPEN, entry(6, eye_in=[.95, .5])]), "the eye jumps")
        self.has(self.points(tr, [OPEN, entry(6, chapter=2)]), "new chapter")
        self.has(self.points(tr, [OPEN, entry(6, **{"from": "kitchen", "to": "kitchen"})]), "the shot before was in")
        self.assertEqual(self.points(tr, [OPEN, entry(6, to="market", chapter=2, type="page", link="the page turns")]), [])

    def test_same_size_same_place(self):
        self.has(self.points(track(CALM, shot([1.5] * 150)), [OPEN, entry(6)]), "nearly the same size")
        self.assertEqual(self.points(track(CALM, shot([1.5] * 150)), [OPEN, entry(6, angle="from behind Leo")]), [])

    def test_calm_is_not_frozen(self):
        fixed, slow = shot([1.5] * 90), shot(ease(1, 1.1, 0, 5, 150))
        self.assertEqual(self.points(track(fixed, fixed, slow)), [])
        self.has(self.points(track(fixed, fixed, fixed)), "in a row")
        self.has(self.points(track(*([fixed, fixed, slow] * 4))), "moves in 33%")


if __name__ == "__main__":
    unittest.main()
