"""Do the numbers on the site still match the projects they came from?

  python3 scripts/check_numbers.py

Reads each project's showcase/metrics.md, takes the current number out of its row,
and looks for it on that project's page or requirements page. check.py runs this too.
A project folder that isn't on this computer is skipped, and the check says so.
"""
import html
import re
import sys

import build
from sync_skills import ROOT, SOURCES, render

N = r"([\d.,]+%?)"
# slug: [(what it is, where to find it in metrics.md, how the site writes it)]
ROWS = {
    "mcp-ai-business-tool": [
        ("attacks blocked", r"\| Blocked \| (\d+) of (\d+)", "{} of {}"),
        ("scripted conversations", r"\| Straight to the tools \| (\d+) of (\d+)", "{} of {}"),
        ("missed people", r"Needed a person: missed\*\* \|[^|]*\| \**(\d+) of (\d+)", "{} of {}"),
        ("sent to a person", r"Needed a person: sent to one \|[^|]*\| \**(\d+) of", "{} went to"),
        ("offered a person", r"answered, and offered one \|[^|]*\| \**(\d+) of", "{} were offered one"),
        ("right label", r"\| Right label \|[^|]*\| \**(\d+) of (\d+)", "{} of {} right"),
        ("emergencies recognized", r"\*\*Emergencies seen as an emergency\*\* \|.*\| (\d+) of (\d+) \|", "{} of {} emergencies"),
        ("document search", r"\| Heading \(used\) \| (\d+) of (\d+)", "{} of {} questions"),
    ],
    "fantasy-agent": [
        ("lead over a sensible manager", rf"Number to quote: \+{N} points a week", "+{}"),
        ("likely range", rf"Likely range: \+{N} to \+{N}", "{} to {}"),
        ("pickups that helped", rf"pickup helped {N} of the time", "{}"),
        ("pickups that hurt", rf"of the time and hurt {N}", "{} hurt"),
        ("strong calls", rf"\| Points, locked weekly \| \*\*{N}\*\*", "{}"),
        ("other calls", rf"\| Points, locked weekly \|[^|]*\| {N}", "{}"),
    ],
    "kaizen": [
        ("automatic tests", rf"\| Automatic tests \| {N}", "{}"),
        ("database tests", rf"\| Database security tests \| {N}", "{} database tests"),
        ("quitters found", rf"\(recall\) \| {N}", "{}"),
        ("quitters, simple rule", rf"\(recall\) \|[^|]*, {N} simple rule", "{}"),
        ("quitters, equal flags", rf"flagging as many as the rule \| {N} neural network, [\d.]+% gradient boosting, {N}", "{} against {}"),
        ("bandit", rf"\| Bandit \(Thompson sampling\) \| \+{N}", "+{}"),
        ("timing alone", rf"\| Good timing alone, no learning \| \+{N}", "{}"),
        ("learning model", rf"\| PPO \| {N}", "{}"),
        ("hand-written rule", rf"\| Hand-written rule \| {N}", "{}"),
    ],
    "seller-business-plan": [
        ("price miss", rf"\| Price model, typical miss \| {N}", "{}"),
        ("price list miss", rf"\| Plain price list, typical miss \| {N}", "{}"),
        ("straight-line miss", rf"\| Plain straight-line model, typical miss \| {N}", "{}"),
        ("emails right", rf"\| Lead labels right \| {N}", "{}"),
        ("groups flagged", r"\| Fairness \| (\d+) of (\d+)", "{} of {}"),
        ("discount rule", rf"Repricer score, today's rule \| {N}", "{}"),
        ("learning discount", rf"Repricer score, bandit \| {N}", "{}"),
        ("rows", rf"\| Pipeline \| {N} rows in, {N} kept", "{} rows in, {} kept"),
    ],
    "concert-ticket-alerts": [
        ("reminders in time", r"got a reminder in time \| (\d+) of (\d+)", "{} of {}"),
        ("pairs found", rf"Matching: true pairs found \| {N}\.", "{}"),
        ("exact names", rf"Exact names only: {N}", "{}"),
        ("clean listings", rf"\| Data quality pass rate \| {N}", "{}"),
    ],
    "content-repurposing": [
        ("speech written down", rf"\| Transcribing 69s of speech, processor \| {N}s", "{}s"),
        ("browser checks", r"\| Browser checks [^|]*\| (\d+) of (\d+)", "{} of {}"),
        ("automatic tests", rf"\| Automatic tests [^|]*\| {N} pass", "{}"),
    ],
}


def compare(metrics, page, rows):
    """Problems for one project. Both arguments are plain text."""
    bad = []
    for what, find, shape in rows:
        hit = re.search(find, metrics)
        if not hit:
            bad.append(f"can't find '{what}' in metrics.md. Was the row renamed? Fix scripts/check_numbers.py")
            continue
        want = shape.format(*(g.rstrip(".,") for g in hit.groups()))
        # Not part of a longer number: "12.0%" must not match "112.0%".
        if not re.search(r"(?<![\d.,])" + re.escape(want) + r"(?![\d%])", page):
            bad.append(f"{what} is now '{want}', but the page doesn't say that")
    return bad


def run():
    """(problems, notes)"""
    fails, notes = [], []
    headlines = {p["slug"]: [r["value"] for r in p.get("results") or [] if r.get("value")] for p in build.load()[1]}
    for slug, rows in ROWS.items():
        folders, skills = SOURCES[slug]
        paths = [ROOT.parent / f / skills.replace("skills.json", "metrics.md") for f in folders]
        source = next((p for p in paths if p.is_file()), None)
        if not source:
            notes.append(f"{slug}: numbers not compared, its folder isn't on this computer")
            continue
        page = ""
        for name in (f"{slug}.html", f"{slug}-requirements.html"):
            if (ROOT / name).is_file():
                page += re.sub(r"<[^>]+>", "", html.unescape((ROOT / name).read_text(encoding="utf-8")))
        metrics = source.read_text(encoding="utf-8")
        fails += [f"{slug}: {b}" for b in compare(metrics, page, rows)]
        # The big numbers must be in metrics.md as written, even if the right one also appears further down the page.
        fails += [f"{slug}: the headline '{v}' isn't in metrics.md" for v in headlines.get(slug, [])
                  if not re.search(r"(?<![\d.,])" + re.escape(v) + r"(?![\d%]|\.\d)", metrics)]
    try:
        if render() != (ROOT / "data/skills.js").read_text(encoding="utf-8"):
            fails.append("the skills table is older than the projects. Run scripts/sync_skills.py, then scripts/build.py")
    except SystemExit:
        notes.append("skills table not compared, a project folder isn't on this computer")
    return fails, notes


if __name__ == "__main__":
    sys.stdout.reconfigure(errors="replace")
    problems, skipped = run()
    for line in skipped:
        print("  note  " + line)
    for line in problems:
        print("  FIX   " + line)
    print(f"{len(problems)} to fix." if problems else "Every number that could be compared still matches.")
    sys.exit(1 if problems else 0)
