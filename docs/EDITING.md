# Changing the site

On Windows, type `py` instead of `python3`.

## Every time
1. Change the file.
2. `python3 scripts/build.py` rebuilds the project pages. Needed after any change in `data/`.
3. `python3 scripts/check.py` looks for mistakes.
4. `uv run --no-project --with playwright python scripts/verify_site.py` opens every page in a real browser (under a minute).

## Where things are
| To change | Edit |
| --- | --- |
| Email, LinkedIn, GitHub, the site's address | `data/site.js` |
| A project's words, numbers, pictures | `data/projects.js` |
| A requirements doc | `data/requirements.js` |
| Colors, fonts, spacing | `assets/css/styles.css`, variables at the top |
| The menu and footer | `assets/js/site.js` |
| Home, About, Resume, Skills, Privacy | the `.html` file with that name |
| Resume | save it as `assets/resume/Tenzin-Dawa-Resume.pdf` (no phone number or home address), then fill in `resume` in `data/site.js`. While that is empty, the resume buttons hide |
| Which projects lead the home page | `featured: true` in `data/projects.js`, two or three at most |
| Which skills are in the table | `SKILL_GROUPS` in `scripts/build.py` |

Never edit `<project>.html`, `data/skills.js`, the skills table or the two tables in `README.md` by hand. Scripts make them, so your change would be lost.

## Add a project
1. In `data/projects.js`, copy the whole Kaizen entry and change it. `slug` becomes the address (`/your-slug`).
2. Keep `status: "draft"` while you work. Its page is `draft-your-slug.html`, which git ignores, so it can't go live by accident. Empty fields show as orange TODO boxes.
3. Put pictures in `assets/img/projects/your-slug/`.
4. Set `status: "live"` when it has a demo and results.
5. Add its numbers to `ROWS` in `scripts/check_numbers.py`, and its folder to `SOURCES` in `scripts/sync_skills.py`.

## When a project changes
1. `python3 scripts/check_numbers.py` lists numbers that no longer match.
2. Fix them in `data/projects.js` and `data/requirements.js`.
3. The three attacks on the home page are recorded output from the MCP demo (`aiface/demo.py`, Dec 24, 2026). If that demo's answers change, record them again. Don't write them by hand.
4. `python3 scripts/sync_skills.py` copies the newest skills, then run `build.py`. The check says when this is needed.
5. If a project changed its look, replace its clip and pictures too. No check can see that.
6. `uv run --no-project --with playwright python showcase/capture.py` remakes the README clip, the share picture and the speed numbers.
