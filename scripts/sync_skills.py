"""Copies each project's skills.json into data/skills.js for the Skills page.

  python3 scripts/sync_skills.py

Run it after a project's skills change, on a computer that has all four project
folders next to this one. If one is missing it stops and changes nothing. File paths are
left out, because those repos are private.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCES = {  # slug in data/projects.js: its folder names (Mac name, GitHub name), then the file
    "mcp-ai-business-tool": (["barbershop-mcp", "aiface"], "showcase/skills.json"),
    "kaizen": (["kaizen"], "showcase/skills.json"),
    "concert-ticket-alerts": (["ConcertAlerts", "concert-alerts"], "showcase/skills.json"),
    "seller-business-plan": (["SellItForYou", "sell-it-for-you"], "seller/showcase/skills.json"),
}


def find(folders, file):
    for folder in folders:
        path = ROOT.parent / folder / file
        if path.is_file():
            return path
    sys.exit(f"Can't find {file} in {' or '.join(folders)} next to this folder. Nothing was changed.")


def clean(text):
    """Drop pointers to private files, like "(metrics.md)"."""
    return re.sub(r"\s*\([^()]*(?:\.(?:md|py|mjs)|/)[^()]*\)", "", text).strip()


if __name__ == "__main__":
    out = {}
    for slug, (folders, file) in SOURCES.items():
        skills = json.loads(find(folders, file).read_text(encoding="utf-8"))["skills"]
        out[slug] = [{"skill": s["skill"], "category": s["category"], "status": s["status"],
                      "proof": clean(s["proof"])} for s in skills]
        print(f"{slug}: {len(skills)} skills")

    (ROOT / "data/skills.js").write_text(
        "/* Made by scripts/sync_skills.py from each project's skills.json. Don't edit by hand. */\n"
        "window.SKILLS = " + json.dumps(out, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8", newline="\n")
