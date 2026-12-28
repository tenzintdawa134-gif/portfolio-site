"""Makes the pictures and the clip in this folder, the share picture, and the speed numbers.

  uv run --no-project --with playwright python showcase/capture.py

Needs Chrome and ffmpeg. Everything shown is the site as visitors see it.
"""
import functools
import http.server
import pathlib
import subprocess
import sys
import tempfile
import threading
import time

from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT / "scripts"))
from serve import Handler  # noqa: E402

CARD = """<!doctype html><link rel="stylesheet" href="/assets/css/styles.css"><body class="og-card">
<p class="logo"><span class="logo-mark">TD</span> Tenzin Dawa</p>
<h1>I find the business problem, then <mark>build the AI</mark> that fixes it.</h1>
<p class="lede">AI business analyst in New York. Tested prototypes, failures included.</p>"""


def main():
    quiet = type("Quiet", (Handler,), {"log_message": lambda *a: None})
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}"
    see = "?view=public"
    (HERE / "screenshots").mkdir(exist_ok=True)
    (HERE / "demo").mkdir(exist_ok=True)

    with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
        browser = pw.chromium.launch(channel="chrome")

        page = browser.new_page(viewport={"width": 375, "height": 812}, device_scale_factor=2)
        page.goto(f"{base}/index.html{see}", wait_until="networkidle")
        page.screenshot(path=HERE / "screenshots/1-home-phone.png")
        page.click('label[for="attack-1"]')
        page.locator("#try").scroll_into_view_if_needed()
        page.wait_for_timeout(3000)
        page.locator("#try").screenshot(path=HERE / "screenshots/2-try-to-break-it-phone.png")
        page.close()
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        page.goto(f"{base}/skills.html{see}", wait_until="networkidle")
        page.locator(".skills").screenshot(path=HERE / "screenshots/3-skills-table.png")
        page.close()

        page = browser.new_page(viewport={"width": 1200, "height": 430}, device_scale_factor=2)
        page.goto((HERE / "architecture.svg").as_uri())
        page.screenshot(path=HERE / "architecture.png")
        page.close()

        context = browser.new_context(viewport={"width": 1200, "height": 627}, bypass_csp=True)
        page = context.new_page()
        page.goto(f"{base}/privacy.html")
        page.set_content(CARD)
        page.add_style_tag(content=".og-card{padding:56px 70px;display:block;min-height:0}.og-card .logo{font-size:38px;gap:20px;margin:0 0 40px}"
                           ".og-card .logo-mark{width:72px;height:72px;font-size:28px}.og-card h1{font-size:92px;max-width:none}.og-card .lede{font-size:32px;max-width:none}")
        page.wait_for_timeout(600)
        page.screenshot(path=ROOT / "assets/img/og-image.png")
        context.close()

        # Speed: a slow phone on slow 4G, nothing saved from before. Middle of three runs.
        loads = []
        for _ in range(3):
            context = browser.new_context(viewport={"width": 375, "height": 812})
            page = context.new_page()
            cdp = context.new_cdp_session(page)
            cdp.send("Network.enable")
            cdp.send("Network.emulateNetworkConditions", {"offline": False, "latency": 150, "downloadThroughput": 200_000, "uploadThroughput": 94_000})
            cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})
            page.goto(f"{base}/index.html{see}", wait_until="load")
            loads.append(page.evaluate("""() => new Promise(done => new PerformanceObserver(l => done([
              l.getEntries().at(-1).startTime,
              performance.getEntriesByType('resource').reduce((n, r) => n + r.transferSize, performance.getEntriesByType('navigation')[0].transferSize)]))
              .observe({type: 'largest-contentful-paint', buffered: true}))"""))
            context.close()
        ms, size = sorted(loads)[1]
        print(f"Home page, slow phone and slow 4G: main content after {ms / 1000:.1f} s, {size / 1000:.0f} KB downloaded")

        # The clip: home, one attack, the skills table, a project page. Eight pictures a second.
        page = browser.new_page(viewport={"width": 960, "height": 640})
        count = 0

        def film(seconds):
            nonlocal count
            for _ in range(round(seconds * 8)):
                start = time.monotonic()
                page.screenshot(path=f"{tmp}/{count:04}.jpg", type="jpeg", quality=90)
                count += 1
                page.wait_for_timeout(max(0, 125 - (time.monotonic() - start) * 1000))

        def scroll(selector, seconds):
            page.evaluate("s => document.querySelector(s).scrollIntoView({behavior: 'smooth', block: 'start'})", selector)
            film(seconds)

        page.goto(f"{base}/index.html{see}", wait_until="networkidle")
        film(2)
        scroll("#projects", 2.5)
        scroll("#try", 1)
        page.click('label[for="attack-2"]')
        page.click('label[for="attack-1"]')
        film(4.5)
        page.goto(f"{base}/skills.html{see}", wait_until="networkidle")
        film(1)
        scroll(".skills", 3)
        page.goto(f"{base}/fantasy-agent.html{see}", wait_until="networkidle")
        film(1.5)
        scroll("#results", 3)
        browser.close()
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "8", "-i", f"{tmp}/%04d.jpg", "-vf",
                        "scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=none",
                        str(HERE / "demo/demo.gif")], check=True)


if __name__ == "__main__":
    main()
