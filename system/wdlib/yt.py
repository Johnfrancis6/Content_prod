"""YouTube outlier research (D-103, brief v3.2): which videos on a subject beat their own channel's median.

YouTube Data API v3 with the key in the YOUTUBE_API_KEY environment variable (never printed or logged).
Quota costs (Google docs, units): search.list 100; videos.list, channels.list, playlistItems.list 1 per call.
Every run appends its cost to the quota log. `get` is injectable so the tests stay offline.
"""
import datetime
import json
import os
import re
import statistics
import urllib.parse
import urllib.request
from pathlib import Path

BASE = "https://www.googleapis.com/youtube/v3/"
COST = {"search": 100, "videos": 1, "channels": 1, "playlistItems": 1}
RECENT = 30  # channel median over its last 30 uploads (brief)


class Client:
    def __init__(self, get=None, key=None):
        self.key = key if key is not None else os.environ.get("YOUTUBE_API_KEY", "")
        self._get = get or self._http
        self.units = 0
        self.calls = {}

    def _http(self, url):
        with urllib.request.urlopen(url, timeout=60) as r:
            return json.load(r)

    def call(self, endpoint, **params):
        self.units += COST[endpoint]
        self.calls[endpoint] = self.calls.get(endpoint, 0) + 1
        q = urllib.parse.urlencode({**params, "key": self.key})
        return self._get(f"{BASE}{endpoint}?{q}")


def iso_seconds(d):
    """ISO 8601 duration (PT1H2M3S) -> seconds."""
    m = re.fullmatch(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d or "")
    if not m:
        return 0
    dd, h, mi, s = (int(x or 0) for x in m.groups())
    return dd * 86400 + h * 3600 + mi * 60 + s


def _chunks(xs, n=50):
    for i in range(0, len(xs), n):
        yield xs[i:i + n]


def video_stats(cl, ids):
    out = {}
    for ch in _chunks(list(ids)):
        for it in cl.call("videos", part="snippet,statistics,contentDetails", id=",".join(ch), maxResults=50).get("items", []):
            st, sn = it.get("statistics", {}), it["snippet"]
            th = sn.get("thumbnails", {})
            best = next((th[k]["url"] for k in ("maxres", "standard", "high", "medium", "default") if k in th), None)
            out[it["id"]] = {"id": it["id"], "title": sn["title"], "channel_id": sn["channelId"], "channel": sn["channelTitle"],
                             "published": sn["publishedAt"][:10], "views": int(st.get("viewCount", 0)),
                             "likes": int(st.get("likeCount", 0)), "comments": int(st.get("commentCount", 0)),
                             "seconds": iso_seconds(it.get("contentDetails", {}).get("duration")), "thumbnail": best}
    return out


def channel_medians(cl, channel_ids, recent=RECENT):
    """{channel_id: {"median": int, "n": int, "subscribers": int|None}} from each channel's last `recent` long uploads."""
    info = {}
    for ch in _chunks(list(channel_ids)):
        for it in cl.call("channels", part="contentDetails,statistics", id=",".join(ch), maxResults=50).get("items", []):
            subs = it.get("statistics", {})
            info[it["id"]] = {"uploads": it["contentDetails"]["relatedPlaylists"]["uploads"],
                              "subscribers": None if subs.get("hiddenSubscriberCount") else int(subs.get("subscriberCount", 0))}
    out = {}
    for cid, c in info.items():
        items = cl.call("playlistItems", part="contentDetails", playlistId=c["uploads"], maxResults=50).get("items", [])
        vids = [i["contentDetails"]["videoId"] for i in items]
        st = video_stats(cl, vids)
        longs = [v["views"] for v in (st[i] for i in vids if i in st) if v["seconds"] > 60][:recent]
        out[cid] = {"median": int(statistics.median(longs)) if longs else 0, "n": len(longs), "subscribers": c["subscribers"]}
    return out


def outliers(subject, cl, max_results=50, min_seconds=61, published_after=None, order="relevance", lang="en"):
    """Search `subject`, keep long videos (> 60 s), score = views / channel median of its last 30 long uploads."""
    params = {"part": "id", "q": subject, "type": "video", "maxResults": max_results, "order": order,
              "relevanceLanguage": lang}
    if published_after:
        params["publishedAfter"] = f"{published_after}T00:00:00Z"
    ids = [i["id"]["videoId"] for i in cl.call("search", **params).get("items", []) if i["id"].get("videoId")]
    vids = {k: v for k, v in video_stats(cl, ids).items() if v["seconds"] >= min_seconds}
    meds = channel_medians(cl, {v["channel_id"] for v in vids.values()})
    rows = []
    for v in vids.values():
        m = meds.get(v["channel_id"], {})
        v["channel_median"] = m.get("median", 0)
        v["channel_n"] = m.get("n", 0)
        v["subscribers"] = m.get("subscribers")
        v["score"] = round(v["views"] / v["channel_median"], 2) if v["channel_median"] else None
        rows.append(v)
    rows.sort(key=lambda r: (r["score"] is None, -(r["score"] or 0), -r["views"]))
    return rows


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def report_md(subject, rows, units, today, outlier_min=2.0, thumbs_dir=None):
    lines = [f"# YouTube outliers: \"{subject}\" ({today})", "",
             f"Score = views / median views of the channel's last {RECENT} long uploads. Outlier = score >= {outlier_min}.",
             f"Long videos only (> 60 s). Quota used: {units} units (log: research_notes/yt/quota_log.jsonl).", ""]
    if thumbs_dir:
        lines += [f"Thumbnails: Drive `{thumbs_dir}` (`<rank>_<videoId>.jpg`) and contact sheet `contact_sheet.jpg`.", ""]
    lines += ["| # | Score | Views | Channel median | Subs | Length | Published | Channel | Title |", "|---|---|---|---|---|---|---|---|---|"]
    for n, r in enumerate(rows, 1):
        mark = " **outlier**" if (r["score"] or 0) >= outlier_min else ""
        subs = f"{r['subscribers']:,}" if r["subscribers"] is not None else "hidden"
        lines.append(f"| {n} | {r['score'] if r['score'] is not None else '–'}{mark} | {r['views']:,} | {r['channel_median']:,} | {subs} | "
                     f"{r['seconds'] // 60}:{r['seconds'] % 60:02d} | {r['published']} | {r['channel']} | "
                     f"[{r['title'].replace('|', '/')}](https://youtu.be/{r['id']}) |")
    return "\n".join(lines) + "\n"


def log_quota(path, subject, cl, today=None):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    rec = {"date": today or datetime.date.today().isoformat(), "subject": subject, "units": cl.units, "calls": cl.calls}
    with path.open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec) + "\n")
    return rec


def contact_sheet(paths, out, cols=4, w=480):
    from PIL import Image, ImageDraw
    ims = [Image.open(p).convert("RGB") for p in paths]
    if not ims:
        return None
    h = round(w * 9 / 16)
    rows = (len(ims) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * w, rows * (h + 24)), "white")
    d = ImageDraw.Draw(sheet)
    for i, (p, im) in enumerate(zip(paths, ims)):
        x, y = (i % cols) * w, (i // cols) * (h + 24)
        sheet.paste(im.resize((w, h)), (x, y + 24))
        d.text((x + 4, y + 4), Path(p).stem[:40], fill="black")
    sheet.save(out, quality=88)
    return out
