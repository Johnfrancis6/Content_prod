"""Generated images (D-102): Gemini image API, sharpness gate, Drive upload, media.json + licences.json.

Network calls go through `http_post` and rclone through `run`, both injectable so the tests stay offline.
The API key is never read here: the agent proxy authenticates generativelanguage.googleapis.com; the header
carries a dummy value that the proxy replaces.
"""
import base64
import datetime
import hashlib
import io
import json
import subprocess
import time
import urllib.error
import urllib.request
from pathlib import Path

API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
DEFAULT_MODEL = "gemini-3.1-flash-image"
# Minimum size after any upscale (brief v3.2, D-102).
MIN_SIZE = {"bg": (1920, 1080), "thumb": (1280, 720), "ref": (1024, 1024)}
# Blur check: 99.5th percentile of |Laplacian| on the grey image resized to 1280 px wide.
# Calibrated 2026-12-20 on 12 images Franco accepted (004 backgrounds + T1 draft): 127-208.
# Degraded copies of the same images: Gaussian blur sigma 2 -> 14-33, 1/3-resolution upscale -> 39-82,
# 1/2-resolution upscale -> 65-145. Threshold 110 keeps every accepted image and rejects blur and 1/3 upscales.
BLUR_WIDTH = 1280
BLUR_MIN = 110.0
LICENCE_ID = "LIC-GEMAPI-0001"


class QuotaError(RuntimeError):
    """The API refused for quota (HTTP 429). Fallback: prompts for Franco (overview rule 4)."""


def sharpness(img):
    """99.5th percentile of |4-neighbour Laplacian| at BLUR_WIDTH px wide (higher = sharper)."""
    import numpy as np
    from PIL import Image
    g = img.convert("L")
    g = g.resize((BLUR_WIDTH, max(1, round(g.height * BLUR_WIDTH / g.width))), Image.LANCZOS)
    a = np.asarray(g, dtype=np.float32)
    lap = -4 * a[1:-1, 1:-1] + a[:-2, 1:-1] + a[2:, 1:-1] + a[1:-1, :-2] + a[1:-1, 2:]
    return float(np.percentile(np.abs(lap), 99.5))


def gate(img, kind, upscale=True):
    """Return (image, report). Upscales (Lanczos, keeps aspect) to the kind's minimum if allowed, then checks
    size and blur. report = {"ok", "size", "upscaled_from", "sharpness", "threshold", "problems"}."""
    from PIL import Image
    mw, mh = MIN_SIZE[kind]
    rep = {"upscaled_from": None, "threshold": BLUR_MIN, "problems": []}
    w, h = img.size
    if upscale and (w < mw or h < mh):
        f = max(mw / w, mh / h)
        rep["upscaled_from"] = [w, h]
        img = img.resize((round(w * f), round(h * f)), Image.LANCZOS)
    rep["size"] = list(img.size)
    if img.size[0] < mw or img.size[1] < mh:
        rep["problems"].append(f"size {img.size[0]}x{img.size[1]} < {mw}x{mh} ({kind})")
    rep["sharpness"] = round(sharpness(img), 1)
    if rep["sharpness"] < BLUR_MIN:
        rep["problems"].append(f"blurry: sharpness {rep['sharpness']} < {BLUR_MIN}")
    rep["ok"] = not rep["problems"]
    return img, rep


def http_post(url, body, timeout=300):
    req = urllib.request.Request(url, data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json", "x-goog-api-key": "proxy-injected"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return 200, json.load(r)
    except urllib.error.HTTPError as e:
        try:
            return e.code, json.loads(e.read())
        except ValueError:
            return e.code, {}


def generate(prompt, model=DEFAULT_MODEL, ref=None, aspect="16:9", size=None, post=http_post):
    """Call the image model once. Returns (png_bytes, info). Raises QuotaError on 429, RuntimeError otherwise."""
    parts = [{"text": prompt}]
    for r in ([ref] if isinstance(ref, (str, Path)) else ref or []):
        mime = "image/jpeg" if str(r).lower().endswith((".jpg", ".jpeg")) else "image/png"
        parts.append({"inline_data": {"mime_type": mime, "data": base64.b64encode(Path(r).read_bytes()).decode()}})
    ic = {"aspectRatio": aspect}
    if size:
        ic["imageSize"] = size
    body = {"contents": [{"parts": parts}], "generationConfig": {"responseModalities": ["IMAGE", "TEXT"], "imageConfig": ic}}
    t = time.time()
    code, data = post(API.format(model=model), body)
    secs = round(time.time() - t, 1)
    if code == 429:
        raise QuotaError(f"{model}: HTTP 429 quota: {data.get('error', {}).get('message', '')[:300]}")
    if code != 200:
        raise RuntimeError(f"{model}: HTTP {code}: {data.get('error', {}).get('message', '')[:300]}")
    text = []
    for c in data.get("candidates", []):
        for p in c.get("content", {}).get("parts", []):
            d = p.get("inlineData") or p.get("inline_data")
            if d:
                return base64.b64decode(d["data"]), {"model": model, "secs": secs, "text": " ".join(text)}
            if "text" in p:
                text.append(p["text"])
    raise RuntimeError(f"{model}: no image in the answer ({' '.join(text)[:200]})")


def run(cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout


def upload(local, drive_path, remote="wddrive:", runner=run):
    """rclone copyto local -> remote:drive_path; returns the Drive file id (or None)."""
    runner(["rclone", "copyto", str(local), f"{remote}{drive_path}"])
    try:
        out = json.loads(runner(["rclone", "lsjson", f"{remote}{drive_path}"]) or "[]")
        return out[0].get("ID") if out else None
    except (ValueError, IndexError):
        return None


def record(repo, video, rel_path, png_bytes, drive_id, by, model, decision="D-102", today=None):
    """Upsert videos/<video>/media.json (by path) and make sure channel/licences.json has the API licence entry."""
    today = today or datetime.date.today().isoformat()
    mpath = Path(repo) / "videos" / video / "media.json"
    media = json.loads(mpath.read_text(encoding="utf-8")) if mpath.exists() else []
    entry = {"path": rel_path, "sha256": hashlib.sha256(png_bytes).hexdigest(), "drive_id": drive_id, "added": today, "by": by}
    media = [m for m in media if m["path"] != rel_path] + [entry]
    mpath.write_text(json.dumps(media, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    lpath = Path(repo) / "channel" / "licences.json"
    lic = json.loads(lpath.read_text(encoding="utf-8"))
    if not any(e["id"] == LICENCE_ID for e in lic["entries"]):
        lic["entries"].append({
            "id": LICENCE_ID, "kind": "image",
            "item": "Images generated by the agent through the Gemini API (system/bin/wd-image); each file listed in its video's media.json",
            "source": f"Gemini API generateContent, image models (first: {model})",
            "url": "https://ai.google.dev/gemini-api/terms", "checked": None, "status": "to_check",
            "licence": "Gemini API Additional Terms of Service: Google does not claim ownership of generated content (to re-read before first publish); SynthID watermark",
            "decision": decision, "notes": "added by wd-image on first API generation"})
        lpath.write_text(json.dumps(lic, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    return entry


def to_png(img):
    buf = io.BytesIO()
    img.save(buf, format="PNG", optimize=True)
    return buf.getvalue()
