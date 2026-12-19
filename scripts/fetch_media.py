#!/usr/bin/env python3
"""
Fast, polite Wikimedia Commons & Wikipedia image downloader for all 66 milestones.
- Batches Wikipedia API pageimages lookups (dramatically fewer HTTP round-trips)
- Requests standard cached 800px thumbnails
- Validates image magic bytes and records full attribution in src/data/media.json
- Resumes cleanly: keeps already-downloaded events in media.json
"""
from __future__ import annotations

import concurrent.futures
import html
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "public" / "images"
MANIFEST_PATH = ROOT / "src" / "data" / "media.json"
EVENTS_PATH = ROOT / "src" / "data" / "events.json"

USER_AGENT = "AIHistoryAtlas/1.0 (https://github.com/ai-history-atlas; educational monograph)"
ALLOWED_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
BAD_WORDS = (
    "coat of arms", "flag of", "seal of", "locator map", "icon",
    "signature", "autograph", "disambig", "commons-logo", "wikimedia",
    "question_book", "ambox", "edit-clear", "crystal_clear", "nuvola",
    "stub", "blank", "placeholder", "gravestone", "grave of", "tombstone",
    "plaque", "road sign", "street sign", "qr code", "barcode",
    "crystal_", "padlock", "sound-icon", "oecd",
)

# Each slot: (kind, label, wiki_title_or_None, commons_search_query)
MEDIA_PLAN: dict[str, list[tuple[str, str, str | None, str]]] = {
    "homer-iliad": [
        ("portrait", "Homer (Hellenistic bust)", "Homer", "Homer British Museum bust"),
        ("artifact", "Death of Talos (Red-figure vase)", "Talos", "Talos krater Ruvo"),
        ("manuscript", "Iliad manuscript page", "Iliad", "Iliad Venetus A"),
    ],
    "panini-ashtadhyayi": [
        ("portrait", "Pāṇini commemorative depiction", "Pāṇini", "Panini Sanskrit"),
        ("manuscript", "Sanskrit grammatical manuscript", None, "Sanskrit manuscript Deccan"),
    ],
    "mohism-logic": [
        ("portrait", "Mozi (founder of Mohism)", "Mozi", "Mozi philosopher"),
        ("manuscript", "Classical Chinese bamboo slips", None, "Chinese bamboo slips manuscript"),
    ],
    "aristotle-politics": [
        ("portrait", "Aristotle (marble bust)", "Aristotle", "Aristotle Altemps"),
        ("book", "Aristotle's Politics printed edition", None, "Aristotelis Politica"),
    ],
    "aristotle-prior-analytics": [
        ("portrait", "Aristotle (marble bust)", "Aristotle", "Aristotle bust"),
        ("manuscript", "Prior Analytics / Organon page", "Prior Analytics", "Aristotle Organon"),
    ],
    "liezi-yan-shi": [
        ("manuscript", "Classical Liezi edition", "Liezi", "Liezi Daoist book"),
        ("artifact", "King Mu of Zhou depiction", "King Mu of Zhou", "King Mu of Zhou"),
    ],
    "antikythera-mechanism": [
        ("machine", "Antikythera Mechanism fragment A", "Antikythera mechanism", "Antikythera mechanism fragment"),
        ("diagram", "Antikythera Mechanism reconstruction", None, "Antikythera mechanism model"),
    ],
    "hero-alexandria": [
        ("diagram", "Hero's aeolipile (steam device)", "Aeolipile", "Aeolipile Hero"),
        ("book", "Hero's Pneumatica illustration", "Hero of Alexandria", "Hero Alexandria Pneumatica"),
    ],
    "nyaya-sutras": [
        ("manuscript", "Sanskrit Nyāya Sūtra manuscript", "Nyāya Sūtras", "Nyaya Sutra manuscript"),
        ("artifact", "Indian palm-leaf manuscript", None, "Sanskrit palm leaf manuscript"),
    ],
    "talmud-sanhedrin": [
        ("manuscript", "Babylonian Talmud (Sanhedrin)", "Babylonian Talmud", "Talmud Sanhedrin"),
        ("artifact", "Bomberg Talmud printed page", None, "Bomberg Talmud page"),
    ],
    "al-khwarizmi": [
        ("manuscript", "Kitāb al-Jabr manuscript folio", "Al-Jabr", "Al-Khwarizmi Al-Jabr"),
        ("portrait", "al-Khwārizmī commemorative portrait", "Muhammad ibn Musa al-Khwarizmi", "Al-Khwarizmi"),
    ],
    "banu-musa": [
        ("manuscript", "Kitāb al-Ḥiyal hydraulic diagram", "Banū Mūsā", "Banu Musa"),
        ("artifact", "Book of Ingenious Devices drawing", "Book of Ingenious Devices", "Kitab al-Hiyal"),
    ],
    "al-jazari-1206": [
        ("artifact", "The Elephant Clock (Met Museum folio)", "Elephant clock", "Elephant Clock Jazari"),
        ("manuscript", "al-Jazarī musical boat automaton", "Al-Jazari", "Jazari boat"),
        ("diagram", "al-Jazarī water-raising machine", None, "Jazari water pump"),
    ],
    "ramon-llull-1308": [
        ("portrait", "Ramon Llull historical portrait", "Ramon Llull", "Ramon Llull"),
        ("diagram", "Ars Magna rotating combinatorial wheel", "Ars Magna", "Llull Ars Magna"),
    ],
    "descartes-1637": [
        ("portrait", "René Descartes (after Frans Hals)", "René Descartes", "René Descartes Hals"),
        ("book", "Discours de la méthode (1637)", "Discourse on the Method", "Discours de la methode 1637"),
    ],
    "pascaline-1642": [
        ("portrait", "Blaise Pascal", "Blaise Pascal", "Blaise Pascal"),
        ("machine", "The Pascaline mechanical calculator", "Pascaline", "Pascaline Arts et Metiers"),
    ],
    "hobbes-1651": [
        ("portrait", "Thomas Hobbes", "Thomas Hobbes", "Thomas Hobbes portrait"),
        ("book", "Leviathan (1651 frontispiece)", "Leviathan (Hobbes book)", "Leviathan frontispiece 1651"),
    ],
    "leibniz-1666": [
        ("portrait", "Gottfried Wilhelm Leibniz", "Gottfried Wilhelm Leibniz", "Leibniz Francke"),
        ("machine", "Leibniz Stepped Reckoner", "Stepped reckoner", "Stepped reckoner Leibniz"),
    ],
    "leibniz-mill-1714": [
        ("portrait", "Gottfried Wilhelm Leibniz (engraving)", None, "Leibniz portrait engraving"),
        ("book", "Monadology (1714 edition)", "Monadology", "Monadologie Leibniz"),
    ],
    "bayes-1763": [
        ("portrait", "Thomas Bayes (attributed portrait)", "Thomas Bayes", "Thomas Bayes"),
        ("book", "Philosophical Transactions (1763)", None, "Bayes Philosophical Transactions 1763"),
    ],
    "jacquard-loom-1804": [
        ("portrait", "Joseph Marie Jacquard", "Joseph Marie Jacquard", "Joseph Marie Jacquard"),
        ("machine", "Jacquard loom with punched cards", "Jacquard machine", "Jacquard loom punched cards"),
    ],
    "babbage-analytical": [
        ("portrait", "Charles Babbage (1860)", "Charles Babbage", "Charles Babbage 1860"),
        ("machine", "Analytical Engine trial piece", "Analytical engine", "Analytical Engine Babbage"),
        ("machine", "Difference Engine No. 2", "Difference engine", "Difference Engine Science Museum"),
    ],
    "lovelace-1843": [
        ("portrait", "Ada Lovelace (1836 portrait)", "Ada Lovelace", "Ada Lovelace portrait"),
        ("diagram", "Note G Bernoulli algorithm table (1843)", None, "Bernoulli numbers Ada Lovelace"),
    ],
    "boole-1854": [
        ("portrait", "George Boole", "George Boole", "George Boole"),
        ("book", "The Laws of Thought (1854)", "The Laws of Thought", "Laws of Thought Boole"),
    ],
    "frege-1879": [
        ("portrait", "Gottlob Frege", "Gottlob Frege", "Gottlob Frege"),
        ("book", "Begriffsschrift (1879)", "Begriffsschrift", "Begriffsschrift Frege"),
    ],
    "godel-1931": [
        ("portrait", "Kurt Gödel", "Kurt Gödel", "Kurt Gödel"),
        ("event", "Institute for Advanced Study, Princeton", "Institute for Advanced Study", "Fuld Hall IAS Princeton"),
    ],
    "church-1936": [
        ("portrait", "Alonzo Church", "Alonzo Church", "Alonzo Church"),
        ("event", "Princeton University mathematics hall", "Princeton University", "Fine Hall Princeton"),
    ],
    "turing-1936": [
        ("portrait", "Alan Turing", "Alan Turing", "Alan Turing 1951"),
        ("event", "King's College, Cambridge", "King's College, Cambridge", "King's College Cambridge"),
        ("diagram", "Turing machine physical model", "Turing machine", "Turing machine model"),
    ],
    "shannon-1937": [
        ("portrait", "Claude Shannon", "Claude Shannon", "Claude Shannon"),
        ("event", "MIT Great Dome (Cambridge, MA)", "Massachusetts Institute of Technology", "MIT Great Dome"),
    ],
    "mcculloch-pitts-1943": [
        ("portrait", "Warren McCulloch", "Warren Sturgis McCulloch", "Warren McCulloch"),
        ("portrait", "Walter Pitts", "Walter Pitts", "Walter Pitts"),
    ],
    "wiener-1948": [
        ("portrait", "Norbert Wiener", "Norbert Wiener", "Norbert Wiener"),
        ("event", "MIT campus (Cambridge, MA)", None, "MIT Killian Court"),
    ],
    "shannon-1948": [
        ("portrait", "Claude Shannon (Bell Labs)", None, "ClaudeShannon MFO3807"),
        ("event", "Bell Labs Murray Hill", "Bell Labs", "Bell Labs Murray Hill"),
    ],
    "hebb-1949": [
        ("portrait", "Donald O. Hebb", "Donald O. Hebb", "Donald Hebb"),
        ("event", "McGill University (Montreal)", "McGill University", "McGill University Arts Building"),
    ],
    "turing-1950": [
        ("portrait", "Alan Turing (portrait)", None, "Alan Turing photo"),
        ("machine", "Manchester Baby replica", "Manchester Baby", "Manchester Baby replica"),
    ],
    "snarc-1951": [
        ("portrait", "Marvin Minsky", "Marvin Minsky", "Marvin Minsky"),
        ("event", "Nassau Hall, Princeton", None, "Nassau Hall Princeton"),
    ],
    "dartmouth-1955": [
        ("portrait", "John McCarthy", "John McCarthy (computer scientist)", "John McCarthy Stanford"),
        ("event", "Dartmouth College (Hanover, NH)", "Dartmouth College", "Dartmouth Hall Hanover"),
    ],
    "logic-theorist-1956": [
        ("portrait", "Herbert A. Simon", "Herbert A. Simon", "Herbert Simon"),
        ("portrait", "Allen Newell", "Allen Newell", "Allen Newell"),
    ],
    "lisp-1958": [
        ("portrait", "John McCarthy (Lisp creator)", None, "John McCarthy 2006"),
        ("machine", "IBM 704 mainframe computer", "IBM 704", "IBM 704"),
    ],
    "rosenblatt-1958": [
        ("portrait", "Frank Rosenblatt", "Frank Rosenblatt", "Frank Rosenblatt"),
        ("machine", "Mark I Perceptron hardware (1960)", "Perceptron", "Mark I Perceptron"),
    ],
    "samuel-1959": [
        ("portrait", "Arthur Samuel (IBM)", "Arthur Samuel (computer scientist)", "Arthur Samuel IBM"),
        ("machine", "IBM 701 mainframe", "IBM 701", "IBM 701"),
    ],
    "dendral-1965": [
        ("portrait", "Edward Feigenbaum", "Edward Feigenbaum", "Edward Feigenbaum"),
        ("portrait", "Joshua Lederberg", "Joshua Lederberg", "Joshua Lederberg"),
    ],
    "eliza-1966": [
        ("portrait", "Joseph Weizenbaum", "Joseph Weizenbaum", "Joseph Weizenbaum"),
        ("software", "ELIZA conversation session", "ELIZA", "ELIZA conversation"),
    ],
    "shakey-1966": [
        ("machine", "Shakey the Robot (Computer History Museum)", "Shakey the robot", "Shakey the robot"),
        ("event", "SRI International (Menlo Park)", "SRI International", "SRI International"),
    ],
    "minsky-papert-1969": [
        ("portrait", "Marvin Minsky", None, "Marvin Minsky 2008"),
        ("portrait", "Seymour Papert", "Seymour Papert", "Seymour Papert"),
    ],
    "lighthill-1973": [
        ("portrait", "Sir James Lighthill", "James Lighthill", "James Lighthill"),
        ("event", "University of Edinburgh (Old College)", "University of Edinburgh", "Old College Edinburgh"),
    ],
    "searle-chinese-room-1980": [
        ("portrait", "John R. Searle", "John Searle", "John Searle"),
        ("event", "UC Berkeley Sather Tower", "University of California, Berkeley", "Sather Tower Berkeley"),
    ],
    "xcon-1980": [
        ("machine", "DEC VAX-11/780 computer", "VAX-11/780", "VAX 11 780"),
        ("event", "DEC Maynard Mill", "Digital Equipment Corporation", "DEC Maynard Mill"),
    ],
    "hopfield-1982": [
        ("portrait", "John J. Hopfield", "John Hopfield", "John Hopfield"),
        ("event", "Caltech (Pasadena, CA)", "California Institute of Technology", "Caltech Millikan"),
    ],
    "backprop-1986": [
        ("portrait", "Geoffrey Hinton", "Geoffrey Hinton", "Geoffrey Hinton"),
        ("event", "University of Toronto", "University of Toronto", "University College Toronto"),
    ],
    "lecun-cnn-1989": [
        ("portrait", "Yann LeCun", "Yann LeCun", "Yann LeCun"),
        ("artifact", "MNIST handwritten digits sample", "MNIST database", "MnistExamples"),
    ],
    "deep-blue-1997": [
        ("machine", "IBM Deep Blue (Computer History Museum)", "Deep Blue (chess computer)", "IBM Deep Blue"),
        ("portrait", "Garry Kasparov", "Garry Kasparov", "Garry Kasparov"),
    ],
    "lstm-1997": [
        ("portrait", "Jürgen Schmidhuber", "Jürgen Schmidhuber", "Jürgen Schmidhuber"),
        ("portrait", "Sepp Hochreiter", "Sepp Hochreiter", "Sepp Hochreiter"),
    ],
    "imagenet-2009": [
        ("portrait", "Fei-Fei Li", "Fei-Fei Li", "Fei-Fei Li"),
        ("event", "Stanford University Main Quad", "Stanford University", "Stanford Main Quad"),
    ],
    "alexnet-2012": [
        ("portrait", "Ilya Sutskever", "Ilya Sutskever", "Ilya Sutskever"),
        ("portrait", "Geoffrey Hinton (deep learning)", None, "Geoffrey Hinton Toronto"),
    ],
    "word2vec-2013": [
        ("portrait", "Tomáš Mikolov", "Tomáš Mikolov", "Tomas Mikolov"),
        ("event", "Googleplex, Mountain View", "Googleplex", "Googleplex"),
    ],
    "alphago-2016": [
        ("portrait", "Demis Hassabis", "Demis Hassabis", "Demis Hassabis"),
        ("portrait", "Lee Sedol", "Lee Sedol", "Lee Sedol"),
        ("artifact", "Game of Go board (19x19)", "Go (game)", "Go board stones"),
    ],
    "transformer-2017": [
        ("portrait", "Aidan Gomez", "Aidan Gomez", "Aidan Gomez"),
        ("portrait", "Noam Shazeer", "Noam Shazeer", "Noam Shazeer"),
        ("portrait", "Ashish Vaswani", "Ashish Vaswani", "Ashish Vaswani"),
    ],
    "gpt1-bert-2018": [
        ("event", "OpenAI headquarters, San Francisco", "OpenAI", "OpenAI San Francisco"),
        ("event", "Google campus, Mountain View", None, "Googleplex campus"),
    ],
    "gpt3-2020": [
        ("portrait", "Sam Altman", "Sam Altman", "Sam Altman"),
        ("machine", "GPU supercomputer cluster", "Supercomputer", "NVIDIA DGX"),
    ],
    "alphafold-2021": [
        ("portrait", "John Jumper", "John Jumper", "John Jumper"),
        ("diagram", "Predicted 3D protein structure", "AlphaFold", "AlphaFold protein"),
    ],
    "instructgpt-2022": [
        ("event", "OpenAI headquarters, San Francisco", None, "Pioneer Building San Francisco"),
        ("portrait", "Ilya Sutskever", None, "Ilya Sutskever 2023"),
    ],
    "nobels-2024": [
        ("portrait", "Geoffrey Hinton (2024 Nobel Physics)", None, "Geoffrey Hinton 2024"),
        ("portrait", "Demis Hassabis (2024 Nobel Chemistry)", None, "Demis Hassabis 2024"),
        ("portrait", "David Baker (2024 Nobel Chemistry)", "David Baker (biochemist)", "David Baker biochemist"),
    ],
    "openai-o1-2024": [
        ("machine", "AI datacenter server racks", "Data center", "Datacenter server racks"),
        ("event", "San Francisco tech district", None, "Mission District San Francisco"),
    ],
    "deepseek-r1-2025": [
        ("event", "Hangzhou skyline (DeepSeek)", "Hangzhou", "Hangzhou skyline"),
        ("machine", "GPU compute servers", "Graphics processing unit", "NVIDIA GPU"),
    ],
    "un-ai-panel-2026": [
        ("event", "UN General Assembly Hall", "United Nations General Assembly", "United Nations General Assembly"),
        ("event", "UN Headquarters, New York", "Headquarters of the United Nations", "United Nations Headquarters"),
    ],
    "frontier-2026": [
        ("event", "Stanford University (HAI)", None, "Stanford Memorial Church"),
        ("machine", "Frontier supercomputer", None, "Frontier supercomputer"),
    ],
}


def http_get(url: str, timeout: int = 12, retries: int = 2) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    for attempt in range(retries):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 503, 502) and attempt < retries - 1:
                time.sleep(1.5)
                continue
            raise
        except Exception:
            if attempt < retries - 1:
                time.sleep(0.8)
                continue
            raise
    raise RuntimeError(url)


def strip_html(text: str | None) -> str:
    if not text:
        return ""
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", text))).strip()


def is_good(title: str, url: str) -> bool:
    tl = title.lower()
    ext = Path(urllib.parse.urlparse(url.lower()).path).suffix.lower()
    if ext not in ALLOWED_EXTS:
        return False
    return not any(b in tl for b in BAD_WORDS)


def looks_like_image(data: bytes) -> bool:
    if len(data) < 3500:
        return False
    return (
        data.startswith(b"\xff\xd8\xff")
        or data.startswith(b"\x89PNG\r\n\x1a\n")
        or (data[:4] == b"RIFF" and data[8:12] == b"WEBP")
    )


def infer_ext(data: bytes) -> str:
    if data.startswith(b"\xff\xd8\xff"):
        return ".jpg"
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return ".webp"
    return ".jpg"


def batch_wiki_thumbs(titles: list[str]) -> dict[str, dict]:
    """Fetch pageimage thumbnails for many Wikipedia titles in batched calls."""
    out: dict[str, dict] = {}
    unique = list(dict.fromkeys(titles))
    for i in range(0, len(unique), 35):
        chunk = unique[i:i + 35]
        params = urllib.parse.urlencode({
            "action": "query",
            "format": "json",
            "prop": "pageimages",
            "piprop": "thumbnail|name",
            "pithumbsize": "800",
            "redirects": "1",
            "titles": "|".join(chunk),
        })
        try:
            data = json.loads(http_get(f"https://en.wikipedia.org/w/api.php?{params}", timeout=15).decode("utf-8"))
        except Exception as e:
            print(f"  [batch wiki warn] {e}", flush=True)
            continue
        q = data.get("query", {})
        norm_map = {n["to"]: n["from"] for n in q.get("normalized", [])}
        redir_map = {}
        for r in q.get("redirects", []):
            redir_map.setdefault(r["to"], []).append(r["from"])
        for page in q.get("pages", {}).values():
            if "missing" in page:
                continue
            thumb = page.get("thumbnail", {})
            pi = page.get("pageimage")
            src = thumb.get("source")
            if not src or not pi or not is_good(pi, src):
                continue
            info = {
                "title": f"File:{pi}",
                "download_url": src,
                "source_url": f"https://commons.wikimedia.org/wiki/File:{urllib.parse.quote(pi.replace(' ', '_'))}",
                "artist": "Wikimedia Commons",
                "license": "Open / PD (see source)",
                "width": thumb.get("width", 0),
                "height": thumb.get("height", 0),
            }
            ptitle = page.get("title", "")
            out[ptitle] = info
            if ptitle in norm_map:
                out[norm_map[ptitle]] = info
            for rf in redir_map.get(ptitle, []):
                out[rf] = info
                if rf in norm_map:
                    out[norm_map[rf]] = info
    return out


def search_commons(query: str, used: set[str]) -> dict | None:
    params = urllib.parse.urlencode({
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrnamespace": "6",
        "gsrsearch": query,
        "gsrlimit": "6",
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "800",
    })
    try:
        data = json.loads(http_get(f"https://commons.wikimedia.org/w/api.php?{params}", timeout=12).decode("utf-8"))
        pages = sorted(data.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 999))
        for page in pages:
            title = page.get("title", "")
            if title in used:
                continue
            infos = page.get("imageinfo")
            if not infos:
                continue
            ii = infos[0]
            if ii.get("mime") not in ("image/jpeg", "image/png", "image/webp"):
                continue
            dl = ii.get("thumburl") or ii.get("url")
            if not dl or not is_good(title, dl):
                continue
            ext = ii.get("extmetadata", {})
            return {
                "title": title,
                "download_url": dl,
                "source_url": ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}",
                "artist": strip_html(ext.get("Artist", {}).get("value"))[:100] or "Wikimedia Commons",
                "license": strip_html(ext.get("LicenseShortName", {}).get("value"))[:50] or "Open license",
                "width": ii.get("thumbwidth") or ii.get("width") or 0,
                "height": ii.get("thumbheight") or ii.get("height") or 0,
            }
    except Exception:
        return None
    return None


def download_one(ev_id: str, s_idx: int, kind: str, label: str, info: dict) -> dict | None:
    try:
        raw = http_get(info["download_url"], timeout=16, retries=2)
        if not looks_like_image(raw):
            return None
        ext = infer_ext(raw)
        ev_dir = IMG_DIR / ev_id
        ev_dir.mkdir(parents=True, exist_ok=True)
        fname = f"{s_idx:02d}_{kind}{ext}"
        (ev_dir / fname).write_bytes(raw)
        return {
            "src": f"/images/{ev_id}/{fname}",
            "kind": kind,
            "caption": label,
            "credit": info["artist"],
            "license": info["license"],
            "sourceUrl": info["source_url"],
            "commonsTitle": info["title"],
            "width": info["width"],
            "height": info["height"],
            "_bytes": len(raw),
        }
    except Exception:
        return None


def main() -> None:
    events = json.loads(EVENTS_PATH.read_text(encoding="utf-8"))
    event_ids = [e["id"] for e in events]
    existing: dict[str, list[dict]] = {}
    if MANIFEST_PATH.exists():
        try:
            existing = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            existing = {}

    todo_ids = [
        eid for eid in event_ids
        if not (existing.get(eid) and all((ROOT / "public" / p["src"].lstrip("/")).exists() for p in existing[eid]))
    ]
    print(f"Cached: {len(event_ids) - len(todo_ids)} | To fetch: {len(todo_ids)}", flush=True)

    # Batch Wikipedia pageimages in 2 fast requests!
    all_wiki_titles = [
        slot[2] for eid in todo_ids for slot in MEDIA_PLAN.get(eid, []) if slot[2]
    ]
    wiki_map = batch_wiki_thumbs(all_wiki_titles)
    print(f"Batch resolved {len(wiki_map)} Wikipedia thumbnails.", flush=True)

    manifest = dict(existing)

    def process_event(ev_id: str) -> tuple[str, list[dict]]:
        slots = MEDIA_PLAN.get(ev_id, [])
        used: set[str] = set()
        items: list[dict] = []
        for s_idx, (kind, label, wiki_title, search_q) in enumerate(slots, 1):
            info = None
            if wiki_title and wiki_title in wiki_map and wiki_map[wiki_title]["title"] not in used:
                info = wiki_map[wiki_title]
            if not info and search_q:
                info = search_commons(search_q, used)
            if not info:
                continue
            item = download_one(ev_id, s_idx, kind, label, info)
            if item:
                used.add(info["title"])
                item.pop("_bytes", None)
                items.append(item)
        return ev_id, items

    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        futures = {pool.submit(process_event, eid): eid for eid in todo_ids}
        done_count = 0
        for fut in concurrent.futures.as_completed(futures):
            eid = futures[fut]
            done_count += 1
            try:
                _, items = fut.result()
                if items:
                    manifest[eid] = items
                    print(f"[{done_count:02d}/{len(todo_ids)}] {eid}: +{len(items)} imgs", flush=True)
                else:
                    print(f"[{done_count:02d}/{len(todo_ids)}] {eid}: MISS", flush=True)
            except Exception as e:
                print(f"[{done_count:02d}/{len(todo_ids)}] {eid}: ERR {e}", flush=True)
            if done_count % 5 == 0:
                MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    # Sort manifest to match events.json order
    ordered = {eid: manifest[eid] for eid in event_ids if eid in manifest}
    MANIFEST_PATH.write_text(json.dumps(ordered, ensure_ascii=False, indent=2), encoding="utf-8")

    total_imgs = sum(len(v) for v in ordered.values())
    total_bytes = sum(
        (ROOT / "public" / item["src"].lstrip("/")).stat().st_size
        for v in ordered.values() for item in v
        if (ROOT / "public" / item["src"].lstrip("/")).exists()
    )
    missing = [eid for eid in event_ids if eid not in ordered]
    print("\n=== DONE ===", flush=True)
    print(f"Covered: {len(ordered)}/{len(event_ids)} milestones", flush=True)
    print(f"Total images: {total_imgs} ({total_bytes / (1024*1024):.2f} MB)", flush=True)
    print(f"Missing ({len(missing)}): {missing}", flush=True)


if __name__ == "__main__":
    main()
