"""wd-image and wd-yt helpers (D-102, D-103): offline, HTTP and rclone mocked."""
import base64
import io
import json
import tempfile
import unittest
from pathlib import Path
from urllib.parse import parse_qs, urlparse

import helpers  # noqa: F401  (puts system/ on sys.path)
from wdlib import image as wi, yt


def sharp_image(w=1920, h=1080):
    """Cartoon-like test card: flat fills with thick dark outlines (sharp edges)."""
    from PIL import Image, ImageDraw
    im = Image.new("RGB", (w, h), (245, 235, 210))
    d = ImageDraw.Draw(im)
    for i in range(12):
        x, y = 60 + i * (w // 13), 80 + (i % 3) * (h // 4)
        d.rectangle([x, y, x + w // 16, y + h // 5], fill=(60 + i * 15, 120, 200 - i * 10), outline=(30, 20, 10), width=6)
        d.ellipse([x, y + h // 4, x + w // 18, y + h // 4 + w // 18], fill=(230, 80, 40), outline=(30, 20, 10), width=6)
    return im


class ImageGateTests(unittest.TestCase):
    def test_sharp_passes_blur_fails(self):
        from PIL import ImageFilter
        im = sharp_image()
        _, ok = wi.gate(im, "bg")
        self.assertTrue(ok["ok"], ok)
        _, bad = wi.gate(im.filter(ImageFilter.GaussianBlur(3)), "bg")
        self.assertFalse(bad["ok"])
        self.assertIn("blurry", bad["problems"][0])

    def test_small_upscaled_or_refused(self):
        im = sharp_image(1344, 756)
        out, rep = wi.gate(im, "bg")
        self.assertEqual(rep["upscaled_from"], [1344, 756])
        self.assertEqual(out.size, (1920, 1080))
        _, rep2 = wi.gate(im, "bg", upscale=False)
        self.assertFalse(rep2["ok"])
        self.assertTrue(any("size" in p for p in rep2["problems"]))
        _, thumb = wi.gate(sharp_image(1280, 720), "thumb", upscale=False)
        self.assertTrue(thumb["ok"], thumb)

    def test_generate_ok_quota_and_no_image(self):
        buf = io.BytesIO()
        sharp_image(64, 36).save(buf, format="PNG")
        seen = {}

        def ok(url, body):
            seen["url"], seen["body"] = url, body
            return 200, {"candidates": [{"content": {"parts": [{"text": "here"}, {"inlineData": {"mimeType": "image/png",
                         "data": base64.b64encode(buf.getvalue()).decode()}}]}}]}
        png, info = wi.generate("a mill", "m-1", aspect="16:9", size="2K", post=ok)
        self.assertEqual(png, buf.getvalue())
        self.assertIn("/models/m-1:generateContent", seen["url"])
        self.assertEqual(seen["body"]["generationConfig"]["imageConfig"], {"aspectRatio": "16:9", "imageSize": "2K"})
        self.assertNotIn("key", seen["url"])
        with self.assertRaises(wi.QuotaError):
            wi.generate("x", post=lambda u, b: (429, {"error": {"message": "limit: 0"}}))
        with self.assertRaises(RuntimeError):
            wi.generate("x", post=lambda u, b: (200, {"candidates": [{"content": {"parts": [{"text": "no"}]}}]}))

    def test_cloudflare_ok_and_allocation(self):
        buf = io.BytesIO()
        sharp_image(64, 36).save(buf, format="PNG")
        with tempfile.TemporaryDirectory() as t:
            ref = Path(t) / "ref.png"
            ref.write_bytes(buf.getvalue())
            seen = {}

            def ok(url, body, ctype):
                seen.update(url=url, body=body, ctype=ctype)
                return 200, {"result": {"image": base64.b64encode(buf.getvalue()).decode()}, "errors": []}
            png, info = wi.generate_cf("RULE #1", ref=str(ref), width=1280, height=720, seed=7, account="acc", post=ok)
            self.assertEqual(png, buf.getvalue())
            self.assertTrue(seen["url"].endswith("/accounts/acc/ai/run/" + wi.DEFAULT_MODEL))
            self.assertIn(b'name="input_image_0"', seen["body"])
            self.assertIn(b'name="width"\r\n\r\n1280', seen["body"])
            self.assertIn("multipart/form-data; boundary=", seen["ctype"])
            with self.assertRaises(wi.QuotaError):
                wi.generate_cf("x", account="acc", post=lambda u, b, c: (400, {"errors": [{"code": 4006, "message": "daily free allocation"}]}))
            with self.assertRaises(RuntimeError):
                wi.generate_cf("x", account="acc", post=lambda u, b, c: (500, {"errors": [{"code": 1}]}))

    def test_upload_and_record(self):
        calls = []

        def runner(cmd):
            calls.append(cmd)
            return json.dumps([{"ID": "drive123"}]) if cmd[1] == "lsjson" else ""
        self.assertEqual(wi.upload("/tmp/a.png", "videos/004-buffett/x.png", runner=runner), "drive123")
        self.assertEqual(calls[0], ["rclone", "copyto", "/tmp/a.png", "wddrive:videos/004-buffett/x.png"])
        with tempfile.TemporaryDirectory() as t:
            root = Path(t)
            (root / "videos" / "004-buffett").mkdir(parents=True)
            (root / "channel").mkdir()
            (root / "channel" / "licences.json").write_text('{"entries": []}')
            for _ in range(2):  # upsert: second call replaces, licence added once
                e = wi.record(root, "004-buffett", "07_publish/thumbnails/T1_a.png", b"png", "drive123", "agent", "m-1", today="2026-12-20")
            media = json.loads((root / "videos" / "004-buffett" / "media.json").read_text())
            self.assertEqual(len(media), 1)
            self.assertEqual(media[0], e)
            lic = json.loads((root / "channel" / "licences.json").read_text())["entries"]
            self.assertEqual([x["id"] for x in lic], [wi.LICENCE_ID])
            wi.record(root, "004-buffett", "x.png", b"p", None, "agent", wi.DEFAULT_MODEL, today="2026-12-20")
            wi.record(root, "004-buffett", "y.png", b"p", None, "Franco", "external", today="2026-12-20")
            lic = json.loads((root / "channel" / "licences.json").read_text())["entries"]
            self.assertEqual([x["id"] for x in lic], [wi.LICENCE_ID, wi.CF_LICENCE_ID])
            from wdlib import schemas
            self.assertEqual(schemas.validate("licences", {"entries": lic}), [])


def fake_youtube(url):
    u = urlparse(url)
    ep, q = u.path.rsplit("/", 1)[1], {k: v[0] for k, v in parse_qs(u.query).items()}
    assert "key" in q
    if ep == "search":
        return {"items": [{"id": {"videoId": "A"}}, {"id": {"videoId": "B"}}, {"id": {"videoId": "S"}}]}
    if ep == "channels":
        return {"items": [{"id": c, "contentDetails": {"relatedPlaylists": {"uploads": "UU" + c}},
                           "statistics": {"subscriberCount": "1000"}} for c in q["id"].split(",")]}
    if ep == "playlistItems":
        c = q["playlistId"][2:]
        return {"items": [{"contentDetails": {"videoId": f"{c}{i}"}} for i in range(5)]}
    if ep == "videos":
        views = {"A": 50000, "B": 900, "S": 10**7}
        items = []
        for vid in q["id"].split(","):
            ch = "c1" if vid in ("A", "S") or vid.startswith("c1") else "c2"
            v = views.get(vid, 1000 if ch == "c1" else 1000)
            items.append({"id": vid, "snippet": {"title": f"T {vid}", "channelId": ch, "channelTitle": ch.upper(),
                          "publishedAt": "2026-01-01T00:00:00Z", "thumbnails": {"high": {"url": f"https://i/{vid}.jpg"}}},
                          "statistics": {"viewCount": str(v)}, "contentDetails": {"duration": "PT45S" if vid == "S" else "PT12M3S"}})
        return {"items": items}
    raise AssertionError(ep)


class YouTubeTests(unittest.TestCase):
    def test_iso_seconds(self):
        self.assertEqual(yt.iso_seconds("PT1H2M3S"), 3723)
        self.assertEqual(yt.iso_seconds("PT45S"), 45)
        self.assertEqual(yt.iso_seconds("P1DT1S"), 86401)

    def test_outliers_scores_quota_and_report(self):
        cl = yt.Client(get=fake_youtube, key="dummy")
        rows = yt.outliers("Warren Buffett", cl)
        self.assertEqual([r["id"] for r in rows], ["A", "B"])  # the Short (45 s) is dropped
        self.assertEqual(rows[0]["channel_median"], 1000)
        self.assertEqual(rows[0]["score"], 50.0)
        self.assertEqual(rows[1]["score"], 0.9)
        self.assertEqual(cl.calls["search"], 1)
        self.assertEqual(cl.units, 100 + cl.calls["videos"] + cl.calls["channels"] + cl.calls["playlistItems"])
        md = yt.report_md("Warren Buffett", rows, cl.units, "2026-12-20")
        self.assertIn("| 1 | 50.0 **outlier** | 50,000 |", md)
        self.assertNotIn("dummy", md)
        with tempfile.TemporaryDirectory() as t:
            rec = yt.log_quota(Path(t) / "q.jsonl", "Warren Buffett", cl, "2026-12-20")
            self.assertEqual(json.loads((Path(t) / "q.jsonl").read_text()), rec)
            self.assertNotIn("dummy", json.dumps(rec))

    def test_slug(self):
        self.assertEqual(yt.slug("Warren Buffett!"), "warren-buffett")


if __name__ == "__main__":
    unittest.main()
