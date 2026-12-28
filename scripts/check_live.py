"""Check the real site after it goes online. It only reads pages.

Run:  python3 scripts/check_live.py https://your-address.pages.dev
Looks for: pages that don't load or don't match this folder, missing pictures and
clips, planning files that open, missing safety settings, a broken "not found" page.
"""
import concurrent.futures
import pathlib
import subprocess
import sys
import urllib.error
import urllib.request
from urllib.parse import urlparse

ROOT = pathlib.Path(__file__).resolve().parent.parent
HEADERS = [line.strip().split(": ", 1) for line in (ROOT / "_headers").read_text(encoding="utf-8").splitlines()
           if line.startswith("  ") and ": " in line]
RULES = [line.split()[0] for line in (ROOT / "_redirects").read_text(encoding="utf-8").splitlines()
         if line.strip() and not line.startswith("#")]


def get(url):
    """(status, final address, headers, body)"""
    request = urllib.request.Request(url, headers={"User-Agent": "site-check"})
    try:
        with urllib.request.urlopen(request, timeout=20) as r:
            return r.status, r.url, r.headers, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.url, e.headers, e.read()
    except OSError as e:
        return 0, url, {}, str(e).encode()


def same(live, name):
    here = (ROOT / name).read_bytes()
    # Windows can save line endings differently, which is fine.
    return live == here or live.replace(b"\r\n", b"\n") == here.replace(b"\r\n", b"\n")


def check_public(base, name):
    address = f"{base}/" if name == "index.html" else f"{base}/{name}"
    status, _, headers, body = get(address)
    if status != 200:
        return [f"{name} doesn't load ({status or body.decode(errors='replace')})"]
    found = [] if same(body, name) else [f"{name} is different from the copy in this folder: old version online, or the host changed it"]
    if name.endswith(".html"):
        found += [f"{name} is missing the safety setting {k}" for k, v in HEADERS if headers.get(k) != v]
    return found


def check_hidden(base, name):
    status, final, _, body = get(f"{base}/{name}")
    if status == 200 and urlparse(final).path not in ("", "/"):
        return [f"{name} can be opened by anyone"]
    return [] if status in (200, 404) else [f"{name}: unexpected answer {status}"]


def main():
    if len(sys.argv) != 2 or not sys.argv[1].startswith("http"):
        sys.exit("Add the address: python3 scripts/check_live.py https://your-address.pages.dev")
    base = sys.argv[1].rstrip("/")
    files = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True,
                           encoding="utf-8", check=True).stdout.splitlines()
    hidden = [f for f in files if any("/" + f == r or (r.endswith("*") and ("/" + f).startswith(r[:-1])) for r in RULES)]
    public = [f for f in files if f not in hidden and f != "404.html"
              and (f.endswith(".html") or f.startswith(("assets/", "data/")) or f in ("sitemap.xml", "robots.txt"))]
    jobs = [(check_public, f) for f in public] + [(check_hidden, f) for f in hidden]
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        found = [p for ps in pool.map(lambda j: j[0](base, j[1]), jobs) for p in ps]
    status, _, _, body = get(f"{base}/no/such-page")
    if status != 404 or not same(body, "404.html"):
        found.append(f"a bad link doesn't show the 'not found' page ({status})")
    for p in found:
        print("  FIX  ", p)
    print(f"{len(public)} public files, {len(hidden)} hidden files: {f'{len(found)} to fix' if found else 'all good'}.")
    sys.exit(bool(found))


if __name__ == "__main__":
    main()
