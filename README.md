# Tenzin Dawa · Portfolio Site

A fast, static portfolio site. Plain HTML, CSS, and a little JavaScript. No build step, no framework, no login.

## What's where

| Path | What it does |
| --- | --- |
| `index.html` | Home: punchy line, contact buttons, featured project cards |
| `projects.html` | All projects, plus an "On deck" list |
| `project.html` | The one reusable project template. Loads `?p=<slug>` |
| `about.html` | Short story |
| `resume.html` | Resume download page |
| `404.html` | Not-found page |
| `CLAUDE.md` | Rules and code map Claude Code reads every session |
| `BUILD_PLAN.md` | Step-by-step launch plan |
| `START_HERE.md` | Setup checklist and first Claude Code prompt |
| `docs/` | Strategy handoff and templates (project write-up, demo script) |
| `.claude/settings.json` | What Claude Code may run without asking |
| `.gitignore` | Keeps junk files and secrets out of the repo |
| `scripts/check.py` | Finds mistakes before they go public |
| `scripts/serve.py` | Local preview server |
| `scripts/hooks/pre-commit` | Runs the check before each commit |
| `.github/workflows/check.yml` | Runs the check on GitHub after each push |
| `_redirects`, `_headers` | Cloudflare rules: hide planning files, safety headers |
| `data/site.js` | Your name, links, email, and site switches |
| `data/projects.js` | Every project. Adding a project = adding one entry here |
| `assets/css/styles.css` | All styling. Colors and fonts are variables at the top |
| `assets/js/site.js` | Shared header, footer, links, and project cards |
| `assets/js/project.js` | Builds the 8-part project page |
| `assets/resume/Tenzin-Dawa-Resume.pdf` | Placeholder. Replace with your real resume, same file name |
| `assets/img/projects/<slug>/` | Screenshots for each project |
| `assets/img/og-image.png` | Preview image shown when the link is shared on LinkedIn |

## Run it locally

**Fastest:** double-click `index.html`. It opens in your browser and works.

**Closer to the real thing** (use this before deploying):

```bash
cd portfolio-site
python3 scripts/serve.py
```

On Windows, type `py` instead of `python3` (setup: `docs/TWO_COMPUTERS.md`).

Then open http://localhost:8000. Stop it with `Ctrl + C`. Add `?view=public` to an address to see that page the way visitors will.

**Check for mistakes** (private info, dead links, em dashes, missing project fields):

```bash
python3 scripts/check.py
```

**Run that check before every commit** (set this up once per computer):

```bash
git config core.hooksPath scripts/hooks
```

To check mobile: in Chrome, right-click the page, choose **Inspect**, then click the phone icon and pick an iPhone.

## First things to edit

1. `data/site.js`: replace `email`, `links.linkedin`, and `links.github` with your real ones.
2. Replace `assets/resume/Tenzin-Dawa-Resume.pdf` with your real resume. Keep the same file name.
3. Read `about.html` and rewrite anything that doesn't sound like you.
4. Find every gap: search the project for `TODO` (in VS Code: `Cmd/Ctrl + Shift + F`).

## Add a project (about 5 minutes)

1. Open `data/projects.js`.
2. Copy the whole `kaizen` entry (from its `{` to its `},`) and paste it below.
3. Change the fields:
   - `slug`: short, lowercase, dashes, unique. It becomes the URL: `project.html?p=your-slug`
   - `order`: lower numbers show first. Put your strongest 3 to 4 projects at 1 to 4
   - `featured: true` puts it on the home page (the home page shows the first 4)
   - `status`: `"draft"` while building, `"live"` once it has a demo or write-up
   - `results`: 1 to 3 **real** numbers. Leave `value: null` until you have them
   - `demo.embed`: a YouTube embed URL (`https://www.youtube-nocookie.com/embed/VIDEO_ID`) or Loom embed URL (`https://www.loom.com/embed/VIDEO_ID`)
4. Screenshots: make a folder `assets/img/projects/your-slug/`, drop images in, then list them in `built.screenshots`:
   ```js
   screenshots: [
     { src: "assets/img/projects/your-slug/home.png", alt: "Home screen", caption: "The home screen" }
   ]
   ```
5. Save and refresh. Any empty field shows as an orange TODO box, so you can see what's missing.

To promote an "On deck" project, change its `status` to `"draft"` and add the same fields the Kaizen entry has.

Every project page follows the same order: title and pitch, results, demo, problem, what I built, process, what I learned, links.

## Before you share the link

```bash
python3 scripts/check.py --launch
```

It lists what still stands between the site and a recruiter, like placeholder links or a placeholder resume.

Drafts are already hidden from visitors: `showDrafts: "local"` in `data/site.js` shows them only on your computer. (Rule: never show half-built pages.) You can also set `showPlanned: false` to hide the "On deck" cards.

## Deploy (free) with Cloudflare Pages

Full step-by-step, with Claude Code prompts, is in `BUILD_PLAN.md`. Short version:

1. Push this folder to a GitHub repo (Claude Code can do this for you).
2. In the Cloudflare dashboard: **Workers & Pages > Create > Pages > Connect to Git**, pick the repo.
3. Build settings: framework preset **None**, build command **empty**, output directory **/**. Deploy.
4. Your site is live at `https://<project>.pages.dev`. Every push to `main` redeploys it. Every other branch gets its own preview link.

**Backup option: GitHub Pages.** Repo **Settings > Pages**, deploy from branch `main`, folder `/ (root)`. Free, but no preview links.

## Connect a custom domain (e.g. tenzindawa.com)

Easiest path: buy the domain from **Cloudflare Registrar** (sold at cost, about $10 to $11 a year for a .com), then in your Pages project go to **Custom domains > Set up a domain**. Cloudflare adds the DNS records and the HTTPS certificate for you. Add both `tenzindawa.com` and `www.tenzindawa.com`.

Bought it elsewhere? See section 5 of `BUILD_PLAN.md`.

## Monthly checklist

- Click every link. Fix anything broken.
- Reorder projects by strength (`order` in `data/projects.js`).
- Update the "Currently" line in `data/site.js`.
- Swap in the latest resume PDF.

## Later upgrades (when you want them)

- Move to Astro so each project gets its own clean URL (`/projects/kaizen`) and better link previews.
- Add simple privacy-friendly analytics to see which projects recruiters open.
