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
- `data/site.js` sets `window.SITE`: name, links, email, and switches (`showDrafts`, `showPlanned`).
- `data/projects.js` sets `window.PROJECTS`: one entry per project.
  - `status`: `live` (always shown), `draft` (shown only if `SITE.showDrafts`), `planned` (unlinked "on deck" card, no page).
  - Empty or null fields render as visible orange TODO boxes.
- `assets/js/site.js` injects header and footer into `#site-header` / `#site-footer`, fills `[data-link]` and `[data-text]`, and renders cards into `[data-cards="featured|built|planned"]`.
- `assets/js/project.js` renders `project.html?p=<slug>` in this fixed 8-part order:
  1. title + pitch, 2. results, 3. demo video, 4. problem, 5. what I built, 6. process, 7. learned + next, 8. links.
- Every page loads, in order: `data/site.js`, `data/projects.js`, `assets/js/site.js` (plus `assets/js/project.js` on project.html).
- All paths are relative. Data files are `.js` (not `.json`) so pages work when opened straight from disk.
- Social preview image: `assets/img/og-image.png` (1200 x 627).

## Where the context lives
- `START_HERE.md`: setup checklist and the first-session prompt.
- `BUILD_PLAN.md`: launch plan. Section 8 has the phase prompts (A to F). Follow them in order.
- `docs/HANDOFF.md`: strategy, project order, what makes a project page stand out. Read it before writing any copy.
- `docs/templates/`: project write-up and demo script templates.
- The repo is public: never add secrets, API keys, salary figures, or private personal info.

## Workflow
- Preview: run `python3 -m http.server 8000` in the background (Windows: `python` or `py`), then open http://localhost:8000. Never run it in the foreground; it never exits.
- Visual checks: if Chrome is connected (`claude --chrome`), open pages yourself and read the console. If not, say so and give me a short checklist to check by eye.
- Before committing: open each changed page, check for console errors, check 375px and desktop widths.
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
