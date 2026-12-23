"""Copies each project's skills.json into data/skills.js for the Skills page.

  python3 scripts/sync_skills.py

Run it on Billy's computer after a project's skills change. It reads the project
folders that sit next to this one and only writes data/skills.js. File paths are
left out, because those repos are private.
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCES = {  # slug in data/projects.js: where its skills.json lives
    "mcp-ai-business-tool": "barbershop-mcp/showcase/skills.json",
    "kaizen": "kaizen/showcase/skills.json",
    "concert-ticket-alerts": "ConcertAlerts/showcase/skills.json",
    "seller-business-plan": "SellItForYou/seller/showcase/skills.json",
}


def clean(text):
    """Drop pointers to private files, like "(metrics.md)"."""
    return re.sub(r"\s*\([^()]*(?:\.(?:md|py|mjs)|/)[^()]*\)", "", text).strip()


out = {}
for slug, source in SOURCES.items():
    skills = json.loads((ROOT.parent / source).read_text(encoding="utf-8"))["skills"]
    out[slug] = [{"skill": s["skill"], "category": s["category"], "status": s["status"],
                  "proof": clean(s["proof"])} for s in skills]
    print(f"{slug}: {len(skills)} skills")

(ROOT / "data/skills.js").write_text(
    "/* Made by scripts/sync_skills.py from each project's skills.json. Don't edit by hand. */\n"
    "window.SKILLS = " + json.dumps(out, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")
