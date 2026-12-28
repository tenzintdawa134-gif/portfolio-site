"""Opens every page in a real browser, phone and desktop size, and looks for trouble.

  uv run --no-project --with playwright python scripts/verify_site.py
  add --prove to also plant bugs and make sure this test notices them

Uses the Chrome already on the computer (Edge on Windows works too). Needs uv:
https://docs.astral.sh/uv/. Nothing gets installed in the project.
It can't tell if a page looks good, only if it is broken.
"""
import concurrent.futures
import functools
import http.server
import pathlib
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from serve import Handler  # noqa: E402

SIZES = {"phone": (375, 812), "desktop": (1280, 800)}

# Runs inside the page and returns a list of problems.
LOOK = """() => {
  const bad = [], seen = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  if (document.documentElement.scrollWidth > innerWidth) bad.push('scrolls sideways because of: ' +
    [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 3)
      .map(e => e.tagName.toLowerCase() + '.' + e.className).join(', '));
  if (document.querySelectorAll('h1').length !== 1) bad.push('needs exactly one h1');
  let last = 0;
  document.querySelectorAll('h1,h2,h3').forEach(h => { const n = +h.tagName[1];
    if (n > last + 1) bad.push('heading level skipped at: ' + h.textContent); last = n; });
  document.querySelectorAll('a,button,summary,.attacks label').forEach(e => {
    if (!seen(e) || e.matches('.skip-link')) return;
    if (!e.textContent.trim() && !e.getAttribute('aria-label')) bad.push('link with no name: ' + e.outerHTML.slice(0, 80));
    // Links inside a sentence may be shorter, standalone ones may not.
    const inline = getComputedStyle(e).display === 'inline';
    if (!inline && e.getBoundingClientRect().height < 43.5) bad.push('tap target too small: ' + e.textContent.trim().slice(0, 40)); });
  document.querySelectorAll('img').forEach(i => { if (!i.hasAttribute('alt')) bad.push('no alt text: ' + i.src); });
  if (/YOUR-HANDLE|example\\.com|undefined|\\[object/.test(document.body.innerHTML)) bad.push('placeholder on the page');
  const rgb = s => (s.match(/[\\d.]+/g) || []).map(Number);
  const lum = c => { const f = c.slice(0, 3).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  document.querySelectorAll('main *, header *, footer *').forEach(e => {
    if (!seen(e) || ![...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())) return;
    let b = e, bg; while (b && (bg = rgb(getComputedStyle(b).backgroundColor), bg.length === 4 && bg[3] === 0)) b = b.parentElement;
    const st = getComputedStyle(e), a = lum(rgb(st.color)), c = lum(b ? bg : [255, 255, 255]);
    const ratio = (Math.max(a, c) + .05) / (Math.min(a, c) + .05), big = parseFloat(st.fontSize) >= 24;
    if (ratio < (big ? 3 : 4.5)) bad.push('hard to read (' + ratio.toFixed(1) + '): ' + e.textContent.trim().slice(0, 40)); });
  return [...new Set(bad)];
}"""


def visit(page, base, name, size, plant=None):
    """Problems found on one page at one size."""
    bad = []
    on_console = lambda m: m.type == "error" and "404 (" not in m.text and bad.append("console: " + m.text[:160])
    on_crash = lambda e: bad.append("script crashed: " + str(e)[:160])
    on_response = lambda r: r.status >= 400 and r.request.resource_type != "document" and bad.append(f"missing file: {r.url}")
    on_request = lambda r: not r.url.startswith((base, "data:")) and bad.append("contacts another site: " + r.url)
    for event, f in (("console", on_console), ("pageerror", on_crash), ("response", on_response), ("request", on_request)):
        page.on(event, f)
    page.set_viewport_size({"width": SIZES[size][0], "height": SIZES[size][1]})
    page.goto(f"{base}/{name}?view=public", wait_until="networkidle")
    if plant:
        page.evaluate(plant)
    page.evaluate("document.querySelectorAll('details').forEach(d => d.open = true); document.querySelectorAll('img').forEach(i => i.loading = 'eager')")
    # Wait for each picture to load or fail. Checking too early calls a slow one broken.
    page.evaluate("""() => Promise.all([...document.images].filter(i => !i.complete).map(i =>
      new Promise(done => { i.onload = i.onerror = done; setTimeout(done, 5000); })))""")
    bad += page.evaluate(LOOK)
    bad += page.evaluate("[...document.images].filter(i => !i.naturalWidth).map(i => 'broken picture: ' + i.src)")
    for event, f in (("console", on_console), ("pageerror", on_crash), ("response", on_response), ("request", on_request)):
        page.remove_listener(event, f)
    return bad


def journeys(page, base):
    """The things a visitor does."""
    bad = []

    def expect(ok, what):
        if not ok:
            bad.append(what)

    page.set_viewport_size({"width": 375, "height": 812})
    page.goto(f"{base}/index.html?view=public", wait_until="networkidle")
    top = page.evaluate("document.querySelector('.rows h3').getBoundingClientRect().top + scrollY")
    expect(top < 1000, f"home: the first project starts {top:.0f}px down on a phone")
    for n, words in ((2, "BK-1001"), (3, "8 bookings"), (1, "$0")):
        page.click(f'label[for="attack-{n}"]')
        shown = page.locator(".run:visible")
        expect(shown.count() == 1 and words in shown.inner_text(), f"home: attack {n} doesn't show its own replay")
    expect(page.locator('[data-projects="featured"] .row').count() in (2, 3), "home: feature two or three projects")
    page.focus("#attack-1")
    page.keyboard.press("ArrowDown")
    expect(page.locator(".run--2").is_visible(), "home: arrow keys don't switch attacks")
    page.goto(f"{base}/index.html?view=public", wait_until="networkidle")
    page.keyboard.press("Tab")
    expect(page.evaluate("document.activeElement.className") == "skip-link", "home: Tab doesn't reach the skip link first")
    page.click(".rows a >> nth=0")
    page.wait_for_load_state("networkidle")
    expect(page.locator("#results").is_visible(), "the first project doesn't open")
    seconds = page.evaluate("""async () => { const v = document.querySelector('video'); v.preload = 'auto'; v.load();
      await new Promise(r => { v.onloadedmetadata = v.onerror = r; setTimeout(r, 5000); }); return v.duration || 0; }""")
    expect(seconds > 1, "the first project's video doesn't load")
    page.goto(f"{base}/no/such-page", wait_until="networkidle")
    expect("doomscrolling" in page.inner_text("h1"), "a bad link doesn't show the 404 page")
    expect(page.locator(".logo").count() == 1, "the 404 page loses its header on nested addresses")
    return bad


def without_js(browser, base):
    page = browser.new_context(java_script_enabled=False).new_page()
    page.goto(f"{base}/kaizen.html")
    ok = page.locator("#results").is_visible()
    page.goto(f"{base}/index.html")
    ok = ok and page.locator("noscript a, .rows a").count() >= 4
    page.goto(f"{base}/skills.html")
    ok = ok and page.locator(".skills tbody tr").count() > 10
    return [] if ok else ["the project or skills pages don't work without JavaScript"]


PLANTS = {
    "sideways scroll": ("scrolls sideways", "document.body.insertAdjacentHTML('beforeend', '<div class=\"flow\"><img alt=\"\" width=\"900\" src=\"assets/img/og-image.png\"></div>'); document.styleSheets[0].insertRule('img{max-width:none !important;width:900px !important}', 0)"),
    "small tap target": ("tap target too small", "document.querySelector('.site-nav a').firstChild.data = 'x'; document.styleSheets[0].insertRule('.site-nav a{min-height:20px !important;height:20px}', 0)"),
    "unreadable text": ("hard to read", "document.styleSheets[0].insertRule('main p{color:#cfcabd !important}', 0)"),
    "missing alt text": ("no alt text", "document.querySelector('.rows img').removeAttribute('alt')"),
    "script error": ("script crashed", "setTimeout(() => { throw new Error('planted') }, 0)"),
    "broken picture": ("broken picture", "document.querySelector('.rows img').src = 'nope.webp'"),
    "skipped heading": ("heading level skipped", "document.querySelector('h2').remove()"),
}


def launch(pw):
    for channel in ("chrome", "msedge"):
        try:
            return pw.chromium.launch(channel=channel)
        except Exception:
            continue
    raise RuntimeError("Chrome or Edge is needed for this test.")


def in_browser(job):
    """Run one part in its own browser, so the parts can run side by side."""
    with sync_playwright() as pw:
        browser = launch(pw)
        try:
            return job(browser)
        finally:
            browser.close()


def main():
    sys.stdout.reconfigure(errors="replace")
    quiet = type("Quiet", (Handler,), {"log_message": lambda *a: None})
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}"
    pages = sorted(p.name for p in ROOT.glob("*.html") if not p.name.startswith("draft-"))

    def look(size, some):
        def job(browser):
            page = browser.new_page()
            return [f"{n} ({size}): {b}" for n in some for b in visit(page, base, n, size)]
        return job

    def prove(some):
        def job(browser):
            page, out = browser.new_page(), []
            clean = visit(page, base, "index.html", "phone")
            for what in some:
                alarm, plant = PLANTS[what]
                # Only the right alarm counts, and only if it wasn't already ringing.
                new = [b for b in visit(page, base, "index.html", "phone", plant) if alarm in b and b not in clean]
                print(f"  {'caught' if new else 'MISSED'}  {what}" + (f"  ({new[0][:80]})" if new else ""))
                out += [] if new else [f"--prove: the test didn't notice a planted {what}"]
            return out
        return job

    # Small parts, four browsers at a time: quick without swamping an 8 GB laptop.
    jobs = [look(size, pages[i::2]) for size in SIZES for i in (0, 1)]
    jobs.append(lambda b: journeys(b.new_page(), base) + without_js(b, base))
    if "--prove" in sys.argv:
        jobs += [prove(list(PLANTS)[i::2]) for i in (0, 1)]
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        problems = [p for part in pool.map(in_browser, jobs) for p in part]
    for problem in problems:
        print("  FIX   " + problem)
    print(f"\n{len(pages)} pages at {len(SIZES)} sizes: " + (f"{len(problems)} to fix." if problems else "all good."))
    return len(problems)


if __name__ == "__main__":
    sys.exit(1 if main() else 0)
