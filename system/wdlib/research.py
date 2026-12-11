"""Stage 01 research helpers (wd-research): source copies with sha256, primary-data fetchers, quote finder, calc writer.

Standard library only. Every network call declares a generic User-Agent (SEC asks for one; no personal data in it).
Source copies are cached in .cache/sources/<video>/ (git-ignored, D-17: heavy files live in Drive
WhoseDime/videos/<video>/sources/). Their sha256 is stored in facts.json, so any later copy can be checked.
"""
import hashlib
import html
import json
import re
import time
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

from .paths import REPO, VIDEOS

USER_AGENT = "WhoseDime-research/0.1 research-bot@whosedime.invalid"
CACHE = REPO / ".cache" / "sources"
_last_sec_call = [0.0]


# ---------------------------------------------------------------- network

def http_get(url, accept=None, retries=3):
    """GET with the declared User-Agent; SEC hosts are throttled to < 10 requests/s (SEC fair-access rule)."""
    host = urllib.parse.urlparse(url).netloc
    if host.endswith("sec.gov"):
        wait = 0.15 - (time.time() - _last_sec_call[0])
        if wait > 0:
            time.sleep(wait)
        _last_sec_call[0] = time.time()
    headers = {"User-Agent": USER_AGENT, "Accept-Encoding": "identity"}
    if accept:
        headers["Accept"] = accept
    for attempt in range(retries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=60) as r:
                return r.read(), r.headers.get_content_type()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503) and attempt < retries - 1:
                time.sleep(2 ** attempt)
                continue
            raise
        except urllib.error.URLError:
            if attempt < retries - 1:
                time.sleep(2 ** attempt)
                continue
            raise


def sha256_bytes(data):
    return hashlib.sha256(data).hexdigest()


def sha256_file(path):
    return sha256_bytes(Path(path).read_bytes())


# ---------------------------------------------------------------- primary data

def cik10(cik):
    return f"{int(cik):010d}"


def edgar_filings(cik, forms=None):
    """All filings of a company (recent + older pages), newest first: dicts form, date, accession, doc, url."""
    sub = json.loads(http_get(f"https://data.sec.gov/submissions/CIK{cik10(cik)}.json")[0])
    pages = [sub["filings"]["recent"]] + [json.loads(http_get(f"https://data.sec.gov/submissions/{f['name']}")[0])
                                          for f in sub["filings"].get("files", [])]
    out = []
    for p in pages:
        for form, date, acc, doc in zip(p["form"], p["filingDate"], p["accessionNumber"], p["primaryDocument"]):
            if forms and form not in forms:
                continue
            folder = f"https://www.sec.gov/Archives/edgar/data/{int(cik)}/{acc.replace('-', '')}"
            out.append({"form": form, "date": date, "accession": acc, "doc": doc,
                        "url": f"{folder}/{doc}" if doc else f"{folder}/{acc}.txt"})
    return out


def xbrl_companyfacts_url(cik):
    return f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik10(cik)}.json"


def xbrl_annual(companyfacts, concept, taxonomy="us-gaap", unit="USD"):
    """Annual (full fiscal year) values of one concept, as filed in 10-K reports, one per fiscal-year end date.
    The latest filing wins when a value was restated. Returns dicts end, start, val, accn, form, filed."""
    rows = companyfacts["facts"][taxonomy][concept]["units"][unit]
    by_end = {}
    for r in rows:
        if r.get("form") not in ("10-K", "10-K405", "10-KT") or "start" not in r:
            continue
        days = (_date(r["end"]) - _date(r["start"])).days
        if not 350 <= days <= 375:
            continue
        if r["end"] not in by_end or r["filed"] > by_end[r["end"]]["filed"]:
            by_end[r["end"]] = r
    return [by_end[k] for k in sorted(by_end)]


def _date(s):
    import datetime
    return datetime.date.fromisoformat(s)


def fred_csv_url(series):
    return f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={urllib.parse.quote(series)}"


def courtlistener_search_url(query, kind="r"):
    """kind: o = opinions, r = RECAP dockets (CourtListener REST v4 search, no key needed for search)."""
    return "https://www.courtlistener.com/api/rest/v4/search/?" + urllib.parse.urlencode({"q": query, "type": kind})


def archive_availability(url, timestamp=None):
    q = {"url": url}
    if timestamp:
        q["timestamp"] = timestamp
    data = json.loads(http_get("https://archive.org/wayback/available?" + urllib.parse.urlencode(q))[0])
    snap = data.get("archived_snapshots", {}).get("closest")
    return snap["url"] if snap and snap.get("available") else None


# ---------------------------------------------------------------- facts.json and source copies

def research_dir(video):
    return VIDEOS / video / "01_research"


def facts_path(video):
    return research_dir(video) / "facts.json"


def load_facts(video):
    return json.loads(facts_path(video).read_text(encoding="utf-8"))


def save_facts(video, doc):
    facts_path(video).write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def init_facts(video, question):
    p = facts_path(video)
    if p.exists():
        raise SystemExit(f"{p} already exists")
    p.parent.mkdir(parents=True, exist_ok=True)
    save_facts(video, {"video": video, "version": 1, "sources": [], "facts": [], "colour": [], "timeline": [],
                       "central_question": {"question": question, "answer": "Not researched yet.", "facts": [],
                                            "confidence": "unknown"}})


def _ext(url, ctype):
    path = urllib.parse.urlparse(url).path
    suffix = Path(path).suffix.lower()
    if suffix in (".htm", ".html", ".txt", ".pdf", ".json", ".csv", ".xml"):
        return suffix
    return {"text/html": ".html", "application/pdf": ".pdf", "application/json": ".json",
            "text/csv": ".csv", "text/plain": ".txt"}.get(ctype, ".bin")


def add_source(video, url, kind, title, publisher, accessed, read_in_full=True, sid=None, local_file=None, paid=False):
    """Fetch (or take a local copy), store it in the cache as sources/SRCnn_<slug>.<ext>, hash it, upsert the entry."""
    doc = load_facts(video)
    if sid is None:
        same = [s for s in doc["sources"] if s.get("url") == url]
        nums = [int(m.group(1)) for s in doc["sources"] if (m := re.fullmatch(r"SRC(\d+)", s.get("id", "")))]
        # next free number after the highest (ids can have gaps: count + 1 could reuse an existing id)
        sid = same[0]["id"] if same else f"SRC{max(nums, default=0) + 1:02d}"
    if local_file:
        data, ctype = Path(local_file).read_bytes(), None
        ext = Path(local_file).suffix.lower() or ".bin"
    else:
        data, ctype = http_get(url)
        ext = _ext(url, ctype)
    slug = re.sub(r"[^a-z0-9]+", "_", title.lower()).strip("_")[:40]
    rel = f"sources/{sid}_{slug}{ext}"
    dest = CACHE / video / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)
    entry = {"id": sid, "kind": kind, "title": title, "publisher": publisher, "url": url, "accessed": accessed,
             "file": rel, "sha256": sha256_bytes(data), "read_in_full": read_in_full}
    if paid:
        entry["paid"] = True
    doc["sources"] = [s for s in doc["sources"] if s["id"] != sid] + [entry]
    doc["sources"].sort(key=lambda s: s["id"])
    save_facts(video, doc)
    return entry, dest


def source_copy(video, source):
    return CACHE / video / source["file"]


# ---------------------------------------------------------------- text and quotes

class _Text(HTMLParser):
    BLOCK = {"p", "div", "br", "tr", "li", "h1", "h2", "h3", "h4", "h5", "h6", "table", "section", "td"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts, self.skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip += 1
        elif tag in self.BLOCK:
            self.parts.append("\n")

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip -= 1
        elif tag in self.BLOCK:
            self.parts.append("\n")

    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)


def text_of(path):
    """Plain text of a source copy: HTML stripped, PDF via pdftotext (poppler), JSON/CSV/TXT as is."""
    path = Path(path)
    raw = path.read_bytes()
    if path.suffix == ".pdf":
        import subprocess
        return subprocess.run(["pdftotext", "-layout", str(path), "-"], capture_output=True, text=True, check=True).stdout
    txt = raw.decode("utf-8", errors="replace")
    if path.suffix in (".htm", ".html") or re.search(r"<html|<HTML|<body|<BODY|<TEXT>", txt[:5000]):
        p = _Text()
        p.feed(txt)
        txt = "".join(p.parts)
    txt = html.unescape(txt).replace("\xa0", " ")
    return re.sub(r"[ \t]+", " ", txt)


def paragraphs(text):
    """Paragraphs of a text copy: blank-line separated blocks, inner line breaks joined (fixed-width EDGAR .txt)."""
    return [re.sub(r"\s*\n\s*", " ", b).strip() for b in re.split(r"\n\s*\n", text) if b.strip()]


def norm(s):
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"').replace("—", "-").replace("–", "-")
    return re.sub(r"\s+", " ", s).strip().lower()


_HEADING = re.compile(r"^\s*(item\s+\d+[a-z]?\.?.*|part\s+[ivx]+.*|note\s+\d+.*|[A-Z][A-Za-z ,&'-]{3,70})\s*$", re.I)


def find(path, phrase, width=0):
    """Every passage containing the phrase (case/space/quote-insensitive): (sentence, locator)."""
    lines = paragraphs(text_of(path))
    target = norm(phrase)
    hits, heading, page = [], "start of document", None
    for i, line in enumerate(lines):
        st = line.strip()
        if re.fullmatch(r"(page\s+)?\d{1,3}|\d{1,3}\s*<PAGE>|<PAGE>\s*\d{1,3}", st, re.I):
            page = st
        elif _HEADING.match(st) and len(st) < 90 and not st.endswith("."):
            heading = st
        if target in norm(line):
            sentences = re.split(r"(?<=[.!?])\s+(?=[A-Z\"(])", line.strip())
            sent = next((s for s in sentences if target in norm(s)), line.strip())
            loc = f"{heading}" + (f", after page {page}" if page else "") + f", paragraph {i + 1} of text copy"
            hits.append((sent if not width else line.strip()[:width], loc))
    return hits


def quote_in_source(path, quote):
    q = norm(quote.strip("…. "))
    return q in norm(text_of(path))


# ---------------------------------------------------------------- calc scripts

CALC_TEMPLATE = '''"""{fid}: {formula}
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {{f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}}
{assign}
value = {expr}
print(round(value, {ndigits}))
'''


def write_calc(video, fid, formula, inputs, expr, ndigits):
    """Write calc/Fnnn.py, run it, store value + calc on the fact. Variables in expr are the input ids (F012…)."""
    import subprocess
    import sys
    rdir = research_dir(video)
    code = f"calc/{fid}.py"
    assign = "\n".join(f'{i} = facts["{i}"]["value"]' for i in inputs)
    (rdir / "calc").mkdir(exist_ok=True)
    (rdir / code).write_text(CALC_TEMPLATE.format(fid=fid, formula=formula, assign=assign, expr=expr, ndigits=ndigits),
                             encoding="utf-8")
    out = subprocess.run([sys.executable, "-I", code], cwd=rdir, capture_output=True, text=True, check=True)
    value = float(out.stdout.strip().splitlines()[-1])
    if ndigits == 0:
        value = int(value)
    doc = load_facts(video)
    fact = next(f for f in doc["facts"] if f["id"] == fid)
    fact["value"] = value
    fact["calc"] = {"formula": formula, "inputs": list(inputs), "code": code}
    save_facts(video, doc)
    return value


# ---------------------------------------------------------------- self-check (before handing to stage 02)

def verify(video):
    """Checks the cache against facts.json: every copy present with the stored sha256; every quote found in its copy;
    every calc input listed exists. Returns a list of problems (empty = clean)."""
    doc = load_facts(video)
    problems = []
    src = {s["id"]: s for s in doc["sources"]}
    for s in doc["sources"]:
        if "file" not in s:
            continue
        p = source_copy(video, s)
        if not p.exists():
            problems.append(f"{s['id']}: no local copy at {p.relative_to(REPO)} (fetch it again: hash {s['sha256'][:12]}…)")
        elif sha256_file(p) != s["sha256"]:
            problems.append(f"{s['id']}: local copy does not match the stored sha256")
    for f in doc["facts"]:
        if f["source"] not in src:
            problems.append(f"{f['id']}: unknown source {f['source']}")
            continue
        q = f.get("quote")
        p = source_copy(video, src[f["source"]]) if "file" in src[f["source"]] else None
        if q and p and p.exists() and not quote_in_source(p, q):
            problems.append(f"{f['id']}: quote not found in {f['source']} copy")
    return problems


# ---------------------------------------------------------------- Drive (rclone, D-25)

def drive_sync(video, direction, rclone="rclone", remote="wddrive:"):
    """push: cache -> Drive videos/<video>/sources ; pull: Drive -> cache. The remote is configured only through the
    RCLONE_CONFIG_WDDRIVE_* environment variables (never in the repo). Returns verify() problems after a pull."""
    import subprocess
    local = CACHE / video / "sources"
    target = f"{remote}videos/{video}/sources"
    src, dst = (str(local), target) if direction == "push" else (target, str(local))
    local.mkdir(parents=True, exist_ok=True)
    subprocess.run([rclone, "copy", src, dst], check=True)
    return verify(video)
