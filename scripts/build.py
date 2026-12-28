"""Makes one real page per project from the data files.

  python3 scripts/build.py           write the pages
  python3 scripts/build.py --check   change nothing, fail if a page is out of date

Run it after changing anything in data/. It writes <slug>.html and
<slug>-requirements.html, puts the share preview tags on every page once
data/site.js has the site's address, and makes sitemap.xml. Drafts become
draft-<slug>.html, which git ignores, so they never leave this computer.
It also writes the skills table into skills.html, and both tables in README.md.
Needs Node to read the data files, nothing else.
"""
import html
import json
import pathlib
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
ROOT_PAGES = ["index", "projects", "skills", "about", "resume", "privacy"]
DATA_LABEL = {"real": "Real", "mock": "Made-up data", "simulated": "Simulated"}
REQ_LABEL = {"met": "Met", "partly": "Partly met", "not met": "Not met", "not measured": "Not measured yet"}


def load():
    """Read the data files the way a browser would."""
    if not shutil.which("node"):
        raise RuntimeError("Node isn't installed, so the data files can't be read. See docs/TWO_COMPUTERS.md.")
    js = ("global.window={};for(const f of ['site','projects','requirements','skills'])require('./data/'+f+'.js');"
          "console.log(JSON.stringify([window.SITE,window.PROJECTS,window.REQUIREMENTS,window.SKILLS]))")
    run = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, encoding="utf-8")
    if run.returncode:
        raise RuntimeError("A file in data/ has a typo and won't load:\n" + run.stderr.strip()[:400])
    return json.loads(run.stdout)


def esc(value):
    return html.escape(str(value if value is not None else ""), quote=True).replace("&#x27;", "&#39;")


def page_name(p):
    return ("draft-" if p["status"] == "draft" else "") + p["slug"]


def size(path):
    """Width and height of a .webp, so the page doesn't jump while pictures load."""
    b = (ROOT / path).read_bytes()[:30]
    if b[12:16] == b"VP8 ":
        w, h = int.from_bytes(b[26:28], "little") & 0x3FFF, int.from_bytes(b[28:30], "little") & 0x3FFF
    elif b[12:16] == b"VP8L":
        n = int.from_bytes(b[21:25], "little")
        w, h = (n & 0x3FFF) + 1, (n >> 14 & 0x3FFF) + 1
    elif b[12:16] == b"VP8X":
        w, h = int.from_bytes(b[24:27], "little") + 1, int.from_bytes(b[27:30], "little") + 1
    else:
        return ""
    return f' width="{w}" height="{h}"'


def share_tags(site, name, title, desc):
    """Preview for LinkedIn and messages. Needs the full address, so it waits for site.url."""
    url = (site.get("url") or "").rstrip("/")
    if not url:
        return ""
    page = url + ("/" if name == "index" else "/" + name)
    image = url + "/assets/img/og-image.png"
    return "\n".join([
        f'  <link rel="canonical" href="{esc(page)}">',
        f'  <meta property="og:url" content="{esc(page)}">',
        f'  <meta property="og:title" content="{esc(title)}">',
        f'  <meta property="og:description" content="{esc(desc)}">',
        '  <meta property="og:type" content="website">',
        f'  <meta property="og:image" content="{esc(image)}">',
        '  <meta property="og:image:width" content="1200">',
        '  <meta property="og:image:height" content="627">',
        '  <meta name="twitter:card" content="summary_large_image">']) + "\n"


def shell(site, name, title, desc, main, draft=False):
    full = f"{title} · {site['name']}"
    robots = '  <meta name="robots" content="noindex">\n' if draft else ""
    return f"""<!doctype html>
<!-- Made by scripts/build.py from the data folder. Change the data, not this file. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{esc(full)}</title>
  <meta name="description" content="{esc(desc)}">
{robots}  <meta name="theme-color" content="#f5f2ea">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/styles.css">
  <!-- share -->
{share_tags(site, name, full, desc)}  <!-- /share -->
</head>
<body data-page="projects">
  <div id="site-header"></div>

  <main id="main" tabindex="-1">
{main}
  </main>

  <div id="site-footer"></div>

  <script src="data/site.js"></script>
  <script src="data/projects.js"></script>
  <script src="assets/js/site.js"></script>
</body>
</html>
"""


# ---------- project page ----------

def todo(text):
    return f'<div class="todo"><strong>TODO</strong><p>{esc(text)}</p></div>'


def text_or(value, missing):
    if not value:
        return todo(missing)
    return "".join(f"<p>{esc(v)}</p>" for v in (value if isinstance(value, list) else [value]))


def section(sid, label, inner):
    return f'<section class="ps" id="{sid}">\n<h2>{esc(label)}</h2>\n<div class="ps-body">{inner}</div>\n</section>'


def chip(kind):
    return f'<span class="chip chip--{kind}">{DATA_LABEL[kind]}</span>' if kind in DATA_LABEL else ""


def results(p):
    tiles = ""
    for r in p.get("results") or []:
        if r.get("value") in (None, ""):
            tiles += todo(r.get("todo") or f"Add the real number: {r.get('label', '')}")
            continue
        note = f'<p class="stat-note">{esc(r["note"])}</p>' if r.get("note") else ""
        tiles += (f'<li class="stat"><p class="stat-main"><strong>{esc(r["value"])}</strong> <span>{esc(r["label"])}</span></p>'
                  f'{note}{chip(r.get("data"))}</li>')
    return section("results", "Results", f'<ul class="stats">{tiles}</ul>' if tiles else todo("Add 1 to 3 real numbers."))


def demo(p):
    d = p.get("demo") or {}
    if d.get("video"):
        inner = (f'<figure class="clip{" clip--portrait" if d.get("portrait") else ""}">'
                 f'<video controls muted playsinline preload="none"{size(d["poster"])} poster="{esc(d["poster"])}" '
                 f'aria-label="{esc(d.get("alt"))}"><source src="{esc(d["video"])}" type="video/mp4"></video>'
                 f'<figcaption>{esc(d.get("caption"))}</figcaption></figure>')
    elif d.get("embed"):
        inner = (f'<div class="video"><iframe src="{esc(d["embed"])}" title="{esc(p["title"])} demo" loading="lazy" '
                 'allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>')
    else:
        inner = todo("Record a demo.")
    return section("demo", "See it work", inner)


def built(p):
    b = p.get("built") or {}
    out = text_or(b.get("summary"), "Say what you built.")
    if b.get("diagram"):
        out += '<h3>How it works</h3><ol class="flow">' + "".join(f"<li>{esc(s)}</li>" for s in b["diagram"]) + "</ol>"
    shots = ""
    for s in b.get("screenshots") or []:
        shots += (f'<figure{" class=" + chr(34) + "shot--portrait" + chr(34) if s.get("portrait") else ""}>'
                  f'<img src="{esc(s["src"])}"{size(s["src"])} alt="{esc(s.get("alt"))}" loading="lazy">'
                  f'<figcaption>{esc(s.get("caption"))}</figcaption></figure>')
    out += f'<div class="shots">{shots}</div>' if shots else todo("Add 2 or 3 screenshots.")
    return section("built", "What I built", out)


def project_page(site, p, projects, reqs, skills):
    name = page_name(p)
    has_req = p["slug"] in reqs
    tags = "".join(f"<li>{esc(t)}</li>" for t in p.get("proves") or [])
    stage = p.get("stage") or ("Draft" if p["status"] == "draft" else "Live")
    process = "".join(f'<div class="process-item"><h3>{esc(s["heading"])}</h3>{text_or(s.get("body"), "Write this part.")}</div>'
                      for s in p.get("process") or []) or todo("Requirements, decisions, tradeoffs.")
    if has_req:
        process += (f'<p><a class="link-arrow" href="{name}-requirements.html">Read the one-page requirements doc</a></p>')
    links = "".join(f'<a class="btn" href="{esc(l["url"])}" target="_blank" rel="noopener">{esc(l["label"])}</a>'
                    for l in p.get("links") or [] if l.get("url"))
    more = f'<p>{esc(p["linksNote"])}</p>' if p.get("linksNote") else ""
    more += f'<div class="link-row">{links}</div>' if links else ""
    if skills.get(p["slug"]):
        more += '<p><a class="link-arrow" href="skills.html">See the skills table</a></p>'
    live = sorted((q for q in projects if q["status"] == "live"), key=lambda q: q["order"])
    others = [q for q in live if q["slug"] != p["slug"]]
    after = [q for q in others if q["order"] > p["order"]] or others
    nxt = (f'<a class="next-project" href="{page_name(after[0])}.html"><span>Next project</span>'
           f'<strong>{esc(after[0]["title"])}</strong></a>') if after else ""
    main = f"""<article class="wrap project">
<header class="project-hero">
<a class="back" href="projects.html">All projects</a>
<h1>{esc(p["title"])}</h1>
<p class="lede">{esc(p["pitch"])}</p>
<p class="standing"><strong class="pill">{esc(stage)}</strong> {esc(p.get("dataNote"))}</p>
<p class="my-part"><strong>My part:</strong> {esc(site["myPart"])}</p>
<ul class="tags" aria-label="Skills">{tags}</ul>
</header>
{results(p)}
{demo(p)}
{section("problem", "The problem", text_or(p.get("problem"), "Who has it and why it matters."))}
{built(p)}
{section("process", "How I decided", process)}
{section("learned", "What I learned", text_or(p.get("learned"), "What you learned.") + "<h3>What's next</h3>" + text_or(p.get("next"), "What's next."))}
{section("links", "Look closer", more)}
{nxt}
</article>"""
    return shell(site, name, p["title"], p["pitch"], main, p["status"] == "draft")


def requirements_page(site, p, r):
    users = "".join(f'<div><dt>{esc(u["who"])}</dt><dd>{esc(u["wants"])}</dd></div>' for u in r["users"])
    items = "".join(
        f'<li class="req"><h3>{esc(i["need"])}</h3>'
        f'<p class="req-status req-status--{i["status"].replace(" ", "-")}">{REQ_LABEL[i["status"]]}</p>'
        f'<dl><div><dt>Test</dt><dd>{esc(i["check"])}</dd></div><div><dt>Result</dt><dd>{esc(i["result"])}</dd></div></dl></li>'
        for i in r["items"])
    lists = lambda rows: "<ul>" + "".join(f"<li>{esc(x)}</li>" for x in rows) + "</ul>"
    title = f'{p["title"]}: requirements'
    main = f"""<article class="wrap project">
<header class="project-hero">
<a class="back" href="{page_name(p)}.html">Back to {esc(p["title"])}</a>
<h1>{esc(title)}</h1>
<p class="lede">{esc(r["need"])}</p>
<p class="standing">Written up on December 24, 2026 from the project's decision log and tests. {esc(p.get("dataNote"))}</p>
</header>
<section class="ps"><h2>Who it's for</h2><div class="ps-body"><dl class="users">{users}</dl></div></section>
<section class="ps"><h2>What it has to do, and does it?</h2><div class="ps-body"><ol class="reqs">{items}</ol></div></section>
<section class="ps"><h2>What I left out, and why</h2><div class="ps-body">{lists(r["out"])}</div></section>
<section class="ps"><h2>Still open</h2><div class="ps-body">{lists(r["open"])}</div></section>
</article>"""
    return shell(site, page_name(p) + "-requirements", title, "What it has to do, how each part was tested, and what I left out.", main, p["status"] == "draft")


# ---------- skills table ----------

# Which skills to show, in order, by project and exact name in data/skills.js. Short on purpose:
# lead with the two roles that fit best instead of claiming everything.
SKILL_GROUPS = [
    ("AI business analysis", [
        ("seller-business-plan", "Business rules turned into tested requirements"),
        ("mcp-ai-business-tool", "Human approval before anything is final"),
        ("mcp-ai-business-tool", "Message triage and error analysis"),
        ("kaizen", "A/B testing, standard and Bayesian"),
        ("kaizen", "Reinforcement learning (Q-learning, PPO), tested against a simple rule and turned down"),
    ]),
    ("Applied AI", [
        ("mcp-ai-business-tool", "Evals for an AI product"),
        ("mcp-ai-business-tool", "Guardrails and red-teaming"),
        ("mcp-ai-business-tool", "MCP server and agent tools"),
        ("seller-business-plan", "Embedding search with a reranker"),
        ("mcp-ai-business-tool", "Cost routing between models, by rules"),
        ("content-repurposing", "Speech, video and text pipeline"),
        ("content-repurposing", "Fair evaluation against a random baseline"),
    ]),
    ("Data and machine learning", [
        ("fantasy-agent", "Backtesting without looking ahead"),
        ("fantasy-agent", "Confidence labels checked on held-back seasons"),
        ("seller-business-plan", "Price prediction with explanations"),
        ("concert-ticket-alerts", "Entity matching across sources"),
        ("concert-ticket-alerts", "Data quality checks"),
    ]),
]


def skill_rows(projects, reqs, skills):
    """[(group, [(skill, proof, status, project title, page, file)])]"""
    by_slug = {p["slug"]: p for p in projects}
    items = [i for r in reqs.values() for i in r["items"]]
    counts = ", ".join(f"{sum(i['status'] == k for i in items)} {label.lower()}" for k, label in REQ_LABEL.items())
    first = next(iter(reqs))
    out = []
    for group, picks in SKILL_GROUPS:
        rows = []
        if not out:
            rows.append(("Requirements with a pass or fail test", f"{len(items)} requirements across {len(reqs)} projects: {counts}",
                         "tested", by_slug[first]["title"] + ": requirements", first + "-requirements.html", "data/requirements.js"))
        for slug, name in picks:
            s = next((s for s in skills.get(slug, []) if s["skill"] == name), None)
            if not s:
                raise RuntimeError(f"'{name}' is no longer in {slug}'s skills. Fix SKILL_GROUPS in scripts/build.py")
            rows.append((name, s["proof"], s["status"], by_slug[slug]["title"], page_name(by_slug[slug]) + ".html", s["file"]))
        out.append((group, rows))
    return out


def skills_html(groups):
    # The roles keep it a real table for screen readers when the phone layout stacks it.
    head = "".join(f'<th scope="col" role="columnheader">{h}</th>' for h in ("Skill", "The number", "Status", "Proof"))
    body = ""
    for group, rows in groups:
        body += (f'<tbody role="rowgroup">\n<tr class="skills-group" role="row"><th colspan="4" scope="colgroup" role="columnheader">{esc(group)}</th></tr>\n')
        for name, proof, status, title, page, file in rows:
            body += (f'<tr role="row"><th scope="row" role="rowheader">{esc(name)}</th><td role="cell">{esc(proof)}</td>'
                     f'<td role="cell"><span class="chip chip--{status}">{status.capitalize()}</span></td>'
                     f'<td role="cell"><a href="{page}">{esc(title)}</a><code>{esc(file)}</code></td></tr>\n')
        body += "</tbody>\n"
    return (f'<table class="skills" role="table" aria-label="Skills, with the proof for each">\n<thead role="rowgroup"><tr role="row">{head}</tr></thead>\n{body}</table>\n')


def skills_markdown(site, groups):
    base = (site.get("url") or "").rstrip("/")
    out = "| Skill | The number | Status | Proof |\n| --- | --- | --- | --- |\n"
    for group, rows in groups:
        out += f"| **{group}** | | | |\n"
        for name, proof, status, title, page, file in rows:
            link = f"{base}/{page[:-5]}" if base else page
            out += f"| {name} | {proof} | {status} | [{title}]({link}), `{file}` |\n"
    return out


def projects_markdown(site, projects):
    base = (site.get("url") or "").rstrip("/")
    out = "| Project | What it does | One result | Data |\n| --- | --- | --- | --- |\n"
    for p in sorted((p for p in projects if p["status"] == "live"), key=lambda p: p["order"]):
        r, link = p["results"][0], f"{base}/{p['slug']}" if base else p["slug"] + ".html"
        out += f"| [{p['title']}]({link}) | {p['pitch']} | **{r['value']}** {r['label']} | {DATA_LABEL[r['data']]} |\n"
    return out


def between(text, marker, inner):
    return re.sub(rf"(<!-- {marker} -->\n).*?(<!-- /{marker} -->)", lambda m: m[1] + inner + m[2], text, flags=re.S)


# ---------- everything ----------

def outputs():
    """{file name: contents} for every file this script owns."""
    site, projects, reqs, skills = load()
    out = {}
    for p in projects:
        out[page_name(p) + ".html"] = project_page(site, p, projects, reqs, skills)
        if p["slug"] in reqs:
            out[page_name(p) + "-requirements.html"] = requirements_page(site, p, reqs[p["slug"]])
    for name in ROOT_PAGES:
        text = (ROOT / f"{name}.html").read_text(encoding="utf-8")
        title = html.unescape(re.search(r"<title>(.*?)</title>", text, re.S)[1])
        desc = html.unescape(re.search(r'name="description" content="(.*?)"', text, re.S)[1])
        tags = share_tags(site, name, title, desc)
        out[f"{name}.html"] = re.sub(r"  <!-- share -->\n.*?  <!-- /share -->",
                                     lambda _: f"  <!-- share -->\n{tags}  <!-- /share -->", text, flags=re.S)
    groups = skill_rows(projects, reqs, skills)
    out["skills.html"] = between(out["skills.html"], "skills", skills_html(groups))
    readme = between((ROOT / "README.md").read_text(encoding="utf-8"), "projects", projects_markdown(site, projects))
    out["README.md"] = between(readme, "skills", skills_markdown(site, groups))
    url = (site.get("url") or "").rstrip("/")
    if url:
        names = [n for n in ROOT_PAGES] + [f[:-5] for f in out if f.endswith(".html") and f[:-5] not in ROOT_PAGES and not f.startswith("draft-")]
        rows = "".join(f"  <url><loc>{esc(url)}/{'' if n == 'index' else n}</loc></url>\n" for n in names)
        out["sitemap.xml"] = ('<?xml version="1.0" encoding="UTF-8"?>\n'
                              f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{rows}</urlset>\n')
        out["robots.txt"] = f"User-agent: *\nAllow: /\nSitemap: {url}/sitemap.xml\n"
    return out


def stale():
    """Files that don't match the data. Used by check.py too."""
    return [f for f, text in outputs().items()
            if not (ROOT / f).is_file() or (ROOT / f).read_text(encoding="utf-8") != text]


if __name__ == "__main__":
    sys.stdout.reconfigure(errors="replace")
    try:
        old = stale()
        if "--check" in sys.argv:
            print("Out of date, run scripts/build.py: " + ", ".join(old) if old else "Every page matches the data.")
            sys.exit(1 if old else 0)
        made = outputs()
        for name in old:
            (ROOT / name).write_text(made[name], encoding="utf-8", newline="\n")
        print("Updated: " + ", ".join(old) if old else "Nothing to change.")
    except RuntimeError as problem:
        sys.exit(str(problem))
