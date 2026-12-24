# Project: Billy's Portfolio Website

## Scope for every session
Prototype only, mock data, no login, structured so Claude Code can expand it later. Use placeholder project cards until each project ships.

## Who I am
I'm Billy (Tenzin Dawa), a Business Analyst in NYC who works with AI daily, and a Data Science MS student at Pitt. Background: Industrial & Operations Engineering (Michigan), ~2 yrs at BNY Mellon (derivatives and financial analysis), a contract BA role at a startup (Strangers), and an Electro-Optics internship at Draper. I'm new to Claude Code, so explain what you're doing in plain words.

## Goal
Land an AI-focused Business Analyst role. A recruiter skimming on a phone should think "this person understands business problems AND can build with AI" within 30 seconds.

## Hard rules
- Never invent results, numbers, users, or quotes. Empty results stay as TODOs.
- Never show half-built pages publicly. Drafts stay `status: "draft"` until they have a demo or write-up.
- No em dashes anywhere: copy, comments, commit messages.
- Copy is punchy and personality-forward, not academic or credential-heavy.
- Keep it a plain static site: HTML, CSS, vanilla JS. No npm, no framework, no build step, unless I ask.
- Mobile-first. Check every visual change at 375px wide before calling it done.
- Don't touch `.claude/settings.json` permissions without asking me.

## How this codebase works
- `data/site.js` sets `window.SITE`: name, links, email, and switches (`showDrafts`, `showPlanned`). `showDrafts: "local"` means drafts show on Billy's computer and never on the live site.
- `data/projects.js` sets `window.PROJECTS`: one entry per project.
  - `status`: `live` (always shown), `draft` (shown only as `SITE.showDrafts` allows), `planned` (unlinked "on deck" card, no page).
  - Empty or null fields render as visible orange TODO boxes. Empty links are hidden on live pages.
  - Every result needs `data`: `real`, `mock` or `simulated`. It shows as a label beside the number. Numbers come from that project's own `showcase/metrics.md`.
  - `stage: "Prototype"` is the badge on a live page until people can really use the project.
- `data/skills.js` is made by `python3 scripts/sync_skills.py` from the project folders next to this one. Don't edit it by hand. `skills.html` + `assets/js/skills.js` show only tested skills from projects visitors can open.
- `assets/js/site.js` injects header and footer into `#site-header` / `#site-footer`, fills `[data-link]` and `[data-text]`, and renders cards into `[data-cards="featured|built|planned"]`.
- `assets/js/project.js` renders `project.html?p=<slug>` in this fixed 8-part order:
  1. title + pitch, 2. results, 3. demo video, 4. problem, 5. what I built, 6. process, 7. learned + next, 8. links.
- Every page loads, in order: `data/site.js`, `data/projects.js`, `assets/js/site.js` (plus `data/skills.js` and `assets/js/project.js` on project.html, `data/skills.js` and `assets/js/skills.js` on skills.html).
- Placeholder contact links (`YOUR-HANDLE`, `example.com`) are hidden from visitors by `site.js` until real ones go in.
- Add `?view=public` to any local address to see the page exactly as visitors will.
- Text in orange uses `--accent-text`. `--accent` is for fills and big shapes only (too light for small text).
- `_redirects` keeps planning files off the live site, and `_headers` sets browser safety headers. Add any new private-ish file or folder to `_redirects`.
- All paths are relative. Data files are `.js` (not `.json`) so pages work when opened straight from disk.
- Social preview image: `assets/img/og-image.png` (1200 x 627).

## Where the context lives
- `PROGRESS.md`: where things stand and what's next. Read it first, update it at the end of every session.
- `START_HERE.md`: setup checklist and the first-session prompt.
- `BUILD_PLAN.md`: launch plan. Section 8 has the phase prompts (A to F). Follow them in order.
- `docs/HANDOFF.md`: strategy, project order, what makes a project page stand out. Read it before writing any copy.
- `docs/TWO_COMPUTERS.md`: Windows setup and how to switch between the Mac and the PC.
- `docs/templates/`: project write-up and demo script templates.
- The repo is public: never add secrets, API keys, salary figures, or private personal info.

## Two computers
- I use a Mac and a Windows PC. Setup and the switching routine: `docs/TWO_COMPUTERS.md`.
- At the start of a session, run `git pull --ff-only` and read `PROGRESS.md`. If there are uncommitted changes or the pull fails, tell me and never force it.
- Before I switch, update `PROGRESS.md`, commit, and push when I ask.
- Everything must work on both computers. Python is `python3` on the Mac and `py` on Windows. No Mac-only tools in scripts, always name the text format (`encoding="utf-8"`), and don't name two files the same except for capital letters.

## Workflow
- Preview: run `python3 scripts/serve.py` in the background (Windows: `py`), then open http://localhost:8000. Never run it in the foreground; it never exits. It never serves an old cached copy.
- Check: run `python3 scripts/check.py` after every change. It finds private info, em dashes, dead links, and project data mistakes. Before sharing the site, run it with `--launch`.
- Once per computer: `git config core.hooksPath scripts/hooks`. The check then runs before every commit. If it blocks a commit, fix the cause. Never skip it with `--no-verify`.
- Before a push, read the changed files yourself too. The check only knows common patterns, and it missed private info once.
- Private info that reaches GitHub stays in the history even after the line is deleted. If it happens, tell Billy at once, make the repo private, then clean the history.
- Visual checks: if a browser is available (the desktop app's built-in one, or Chrome via `claude --chrome`), open pages yourself and read the console. If not, say so and give me a short checklist to check by eye.
- Before committing: open each changed page, check for console errors, check 375px and 1280px widths, and look at `?view=public` too.
- Commit small, one change per commit, plain-English messages (e.g. "Add Kaizen demo video").
- Always show me `git status` and the commit message, and ask before `git push`. Pushing to `main` deploys the live site.
- For risky or experimental changes, use a branch: the host gives each branch a preview link.

## When running as a cloud thread (Claude Code Projects)
- `.claude/settings.json` does not apply in cloud threads, so follow these rules yourself.
- Never push to `main`. Work on a branch and open a pull request. I review and merge; merging to `main` deploys the live site.
- Put the Cloudflare Pages preview link for the branch in your final message when one exists.
- Check your work before calling it done: open the changed pages in a headless browser if you can install one (e.g. Playwright), check console errors and layout at 375px and 1280px. If you can't, say so and give me a short checklist to check by eye.
- If something you need is missing (a file, a link, an account), say exactly what in your first message and stop. Don't guess or fill it with placeholders that look real.
- Decisions already made are in `docs/DECISIONS.md`. Don't reverse one without asking.

## Hosting
- Code: GitHub repo `portfolio-site`.
- Host: Cloudflare Pages, connected to the repo. Push to `main` = live site. Push to any other branch = preview link.
- Build settings: framework preset None, no build command, output directory `/`.
