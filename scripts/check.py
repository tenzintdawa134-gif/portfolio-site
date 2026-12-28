"""Quality check for the site. Plain Python, nothing to install.

  python3 scripts/check.py            problems that should never be committed
  python3 scripts/check.py --launch   also: is it ready to show a recruiter?
  python3 scripts/check.py --staged   scan exactly what is about to be committed

Exits with 1 if anything fails. It can't judge how a page looks: still open it
at 375px and 1280px.
"""
import pathlib
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from urllib.parse import urlparse

import build
import check_numbers

ROOT = pathlib.Path(__file__).resolve().parent.parent
LAUNCH = "--launch" in sys.argv
STAGED = "--staged" in sys.argv
SELF = "scripts/check.py"
fails, warns = [], []

# What must never reach a public repo.
PRIVATE = {
    "pay figure": r"\$\s?\d{2,3}(?:,\d{3}\b|\s?[kK]\b)|\b\d{2,3}[kK]\s*(?:-|to)\s*\$?\d{2,3}[kK]\b",
    "API key or token": r"\b(?:sk-[\w-]{16,}|gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|AIza[\w-]{30,}|xox[abprs]-[\w-]{10,})",
    "private key": r"-----BEGIN [A-Z ]*PRIVATE KEY-----",
    "phone number": r"(?<![\w.])(?:\+?1[ .-])?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?!\w)",
    "personal email": r"[\w.+-]+@(?:gmail|yahoo|outlook|hotmail|icloud|proton|umich|pitt)\.\w+",
}


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, check=True).stdout


def file_list():
    if STAGED:
        raw = git("diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z")
    else:
        raw = git("ls-files", "-z", "--cached", "--others", "--exclude-standard")
    return [f for f in raw.decode().split("\0") if f and (STAGED or (ROOT / f).is_file())]


def content(name):
    return git("show", ":" + name) if STAGED else (ROOT / name).read_bytes()


def load_data():
    """The data files, plus: are the generated pages and the numbers up to date?"""
    if not shutil.which("node"):
        warns.append("Node isn't installed, so data/*.js was not checked.")
        return None, None
    try:
        site, projects, _, _ = build.load()
        for name in build.stale():
            fails.append(f"{name} is out of date. Run: python3 scripts/build.py")
    except RuntimeError as problem:
        fails.append(str(problem))
        return None, None
    wrong, skipped = check_numbers.run()
    fails.extend(wrong)
    warns.extend(skipped)
    return site, projects


def scan_text(site):
    public_email = (site or {}).get("email", "")
    for name in file_list():
        raw = content(name)
        if b"\0" in raw[:4096] or name.endswith(".pdf"):
            continue
        for n, line in enumerate(raw.decode("utf-8", "replace").splitlines(), 1):
            if "\u2014" in line:
                fails.append(f"{name}:{n} has an em dash")
            if name == SELF:
                continue
            for label, pattern in PRIVATE.items():
                for hit in re.finditer(pattern, line):
                    if hit.group() != public_email:
                        # Don't print the value: this output can end up in public logs.
                        fails.append(f"{name}:{n} looks like a private {label}")


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs, self.ids, self.tags, self.title, self.desc = [], [], [], "", ""
        self.no_alt, self._in_title = 0, False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.tags.append(tag)
        self._in_title = tag == "title"
        if a.get("id"):
            self.ids.append(a["id"])
        if tag == "img" and "alt" not in a:
            self.no_alt += 1
        if tag == "meta" and a.get("name") == "description":
            self.desc = a.get("content", "")
        for key in ("href", "src"):
            if a.get(key):
                self.refs.append(a[key])

    def handle_data(self, data):
        if self._in_title:
            self.title += data
            self._in_title = False


def is_file(ref):
    path = urlparse(ref).path
    return not path or (ROOT / path.lstrip("/")).exists()


def check_pages():
    for path in sorted(ROOT.glob("*.html")):
        if path.name.startswith("draft-"):
            continue
        text = path.read_text(encoding="utf-8")
        page = Page()
        page.feed(text)
        name = path.name
        for ref in page.refs:
            if urlparse(ref).scheme or ref.startswith(("#", "//")):
                continue
            if not is_file(ref):
                fails.append(f"{name} links to a missing file: {ref}")
        if not page.title:
            fails.append(f"{name} has no <title>")
        if not page.desc and name != "404.html":
            fails.append(f"{name} has no description")
        if page.no_alt:
            fails.append(f"{name} has {page.no_alt} image(s) without alt text")
        if len(page.ids) != len(set(page.ids)):
            fails.append(f"{name} uses the same id twice")
        if page.tags.count("h1") != 1:
            fails.append(f"{name} should have exactly one <h1>")
        if LAUNCH and name != "404.html" and not re.search(
                r'property="og:image"\s+content="https://', text):
            warns.append(f"{name} has no share picture yet. Set url in data/site.js, then run scripts/build.py")


def gaps(p):
    """Everything still missing before a project page can go live."""
    built, out = p.get("built") or {}, []
    results = p.get("results") or []
    if not 1 <= len(results) <= 3 or any(r.get("value") in (None, "") for r in results):
        out.append("1 to 3 real results")
    demo = p.get("demo") or {}
    if not (demo.get("embed") or demo.get("video")):
        out.append("demo video")
    for key in ("problem", "learned", "next"):
        if not p.get(key):
            out.append(key)
    if not built.get("summary"):
        out.append("what I built")
    if not built.get("screenshots"):
        out.append("screenshots")
    if not p.get("process") or any(not s.get("body") for s in p["process"]):
        out.append("process")
    if not any(l.get("url") for l in p.get("links") or []) and not p.get("linksNote"):
        out.append("a link, or a linksNote saying why there isn't one")
    return out


def check_projects(projects):
    seen_slug, seen_order = set(), set()
    for p in projects:
        slug = p.get("slug", "")
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
            fails.append(f"project slug '{slug}' must be lowercase words with dashes")
        if slug in seen_slug:
            fails.append(f"two projects share the slug '{slug}'")
        if p.get("order") in seen_order:
            warns.append(f"two projects share order {p.get('order')}")
        seen_slug.add(slug)
        seen_order.add(p.get("order"))
        if p.get("status") not in ("live", "draft"):
            fails.append(f"{slug}: status must be live or draft")
        for field in ("title", "pitch"):
            if not p.get(field):
                fails.append(f"{slug}: missing {field}")
        if p.get("status") == "live" and gaps(p):
            fails.append(f"{slug} is live but still needs: " + ", ".join(gaps(p)))
        for r in p.get("results") or []:
            if r.get("value") not in (None, "") and r.get("data") not in ("real", "mock", "simulated"):
                fails.append(f"{slug}: result '{r['value']}' must say data: real, mock or simulated")
        demo = p.get("demo") or {}
        if demo.get("video"):
            for key in ("video", "poster"):
                if not demo.get(key) or not (ROOT / demo[key]).is_file():
                    fails.append(f"{slug}: demo.{key} file not found")
            if not demo.get("alt"):
                fails.append(f"{slug}: the demo video needs alt text")
        embed = demo.get("embed")
        if embed and not re.match(
                r"https://(?:www\.youtube-nocookie\.com|www\.loom\.com)/embed/", embed):
            fails.append(f"{slug}: demo.embed must be a youtube-nocookie or loom embed link")
        for shot in (p.get("built") or {}).get("screenshots") or []:
            image = ROOT / shot.get("src", "")
            if not image.is_file():
                fails.append(f"{slug}: screenshot not found: {shot.get('src')}")
            elif image.stat().st_size > 300_000:
                warns.append(f"{slug}: {image.name} is over 300 KB, shrink it")
            if not shot.get("alt"):
                fails.append(f"{slug}: a screenshot needs alt text")


def check_resume(site):
    """An empty link hides the buttons. A stand-in PDF would reach a recruiter."""
    link = site.get("links", {}).get("resume")
    if link and (not (ROOT / link).is_file() or (ROOT / link).stat().st_size < 5000):
        fails.append('the resume PDF is a placeholder. Set resume: "" in data/site.js until the real one is saved')


def check_launch(site, projects):
    links = site.get("links", {})
    if "example.com" in site.get("email", "") or "@" not in site.get("email", ""):
        fails.append("email in data/site.js is still a placeholder")
    for key in ("linkedin", "github"):
        if "YOUR-HANDLE" in links.get(key, ""):
            fails.append(f"{key} link in data/site.js is still a placeholder")
        elif not links.get(key):
            warns.append(f"launching without {key}, so its button is hidden. Fill it in in data/site.js when you have it")
    if not links.get("resume"):
        warns.append("launching without a resume, so its buttons are hidden. Fill in resume in data/site.js once you have the PDF")
    if not any(p.get("status") == "live" for p in projects):
        warns.append("no project is live yet")


def main():
    # Windows can't print every character. Show a "?" instead of crashing.
    sys.stdout.reconfigure(errors="replace")
    site, projects = load_data()
    scan_text(site)
    check_pages()
    if projects is not None:
        check_projects(projects)
        check_resume(site)
        if LAUNCH:
            check_launch(site, projects)
    for w in warns:
        print("  note  " + w)
    for f in fails:
        print("  FIX   " + f)
    print(f"\n{len(fails)} to fix, {len(warns)} notes." if fails or warns else "All checks passed.")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
