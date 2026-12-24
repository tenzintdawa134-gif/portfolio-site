> Kept for history and partly out of date. How the site works now: `EDITING.md`. What is next: `../PROGRESS.md`.

# START HERE

Everything for the portfolio site lives in this one folder: the site, the plan, the rules, the context, and the prompts. Claude Code reads files in this folder; it can't see the claude.ai chat or Project this came from. So if it matters, it's in here.

---

## Part 1: Do these BEFORE you open Claude Code

### Accounts and money
- [ ] **Paid Claude plan** (Pro or higher). Claude Code isn't on the free plan. Pro is $20/mo, or $17/mo billed yearly. Skip if you already pay.
- [ ] **GitHub account** at github.com with a professional username (e.g. `tenzindawa`). Turn on 2-factor login.
- [ ] **Cloudflare account** at dash.cloudflare.com (free, no card needed yet). Turn on 2-factor login. Not needed until Phase B.

### Installs (one time)
- [ ] **Git.** Mac: open Terminal, run `git --version`, click Install if asked. Windows: git-scm.com/downloads/win, accept defaults.
- [ ] **Claude Code.**
  - Mac/Linux: `curl -fsSL https://claude.ai/install.sh | bash`
  - Windows PowerShell: `irm https://claude.ai/install.ps1 | iex`
  - Open a **new** terminal and run `claude --version`. A number = success. Problems: `claude doctor`.
- [ ] **GitHub CLI** (lets Claude Code create your repo): cli.github.com (Mac: `brew install gh`). Then run `gh auth login` and follow the browser prompts.
- [ ] **Python 3** (for the local preview server). Mac: `python3 --version` (usually already there). Windows: install from python.org and tick "Add to PATH". No Python? Double-clicking `index.html` still works.
- [ ] **Claude in Chrome extension** (lets Claude Code open your pages and see what you see): install "Claude" from the Chrome Web Store in Google Chrome or Microsoft Edge, and sign in with the same Claude account. Without it, Claude Code can't look at your pages, and you do the visual checks yourself.
- [ ] Optional: **VS Code** (code.visualstudio.com) to read and edit files comfortably.

### Put the folder in place
- [ ] Unzip `portfolio-site.zip` into a projects folder, e.g. `~/projects/portfolio-site` (Mac) or `C:\Users\you\projects\portfolio-site` (Windows).
- [ ] Check the hidden files came along: `.claude/settings.json`, `.gitignore`, and `.nojekyll`. Mac Finder: press `Cmd + Shift + .` to show hidden files.
- [ ] Keep this folder for the portfolio only. Kaizen, MCP, etc. get their own folders.

### Gather your real content (you'll need it in Phase D, start now)
- [ ] Your current resume as a PDF.
- [ ] LinkedIn profile URL.
- [ ] GitHub username.
- [ ] The email you want public (option: set up `hello@yourdomain` later, free with Cloudflare Email Routing).
- [ ] Domain idea, availability checked (e.g. `tenzindawa.com` at domains.cloudflare.com). Don't buy until Phase C.

### Read two files (10 minutes)
- [ ] `CLAUDE.md`: the rules Claude Code follows every session. Fix anything wrong about you.
- [ ] `BUILD_PLAN.md`: the full step-by-step launch plan. Skim it so you know the path.

---

## Part 2: What's in this folder

```
portfolio-site/
├── START_HERE.md                  This file
├── CLAUDE.md                      Rules + code map. Claude Code reads it automatically
├── BUILD_PLAN.md                  Full launch plan: setup, accounts, hosting, domain, SEO, phase prompts, checklist, costs
├── README.md                      Quick reference: run locally, add a project, deploy
├── .claude/settings.json          What Claude Code may do without asking (push always asks)
├── .gitignore                     Keeps junk and secrets out of your public repo
├── docs/
│   ├── HANDOFF.md                 Strategy: goal, project order, page template, what makes it stand out
│   └── templates/
│       ├── PROJECT_WRITEUP_TEMPLATE.md   Fill in when a project ships, feeds Phase E
│       └── DEMO_SCRIPT_TEMPLATE.md       2-minute demo video script
├── index.html / projects.html / project.html / about.html / resume.html / 404.html
├── data/site.js                   Your links, email, switches (showDrafts)
├── data/projects.js               Every project, one entry each
├── scripts/                       check.py (finds mistakes), serve.py (preview), hooks/ (check before commit)
├── _redirects, _headers           Cloudflare rules: hide planning files, safety headers
├── assets/css/styles.css          All styling
├── assets/js/site.js              Shared header, footer, cards
├── assets/js/project.js           The 8-part project page template
├── assets/img/                    favicon.svg, og-image.png (LinkedIn preview), projects/<slug>/ screenshots
├── assets/resume/Tenzin-Dawa-Resume.pdf   Placeholder, replace in Phase D
└── .nojekyll                      Only matters if you ever use GitHub Pages
```

---

## Part 3: Your first Claude Code session

```bash
cd ~/projects/portfolio-site
claude --chrome
```

(`--chrome` connects the browser extension. Plain `claude` works too, just without browser checks.) Log in with `/login` if asked, and trust the folder when asked. Trusting the folder is what turns on the permission rules in `.claude/settings.json`. Then paste this:

```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

Read START_HERE.md, CLAUDE.md, BUILD_PLAN.md, and docs/HANDOFF.md. Then:
1. Explain in 5 plain bullets how this site is put together, so I understand it.
2. Confirm my setup: git, gh (gh auth status), and python3 are installed. Tell me what's missing and how to fix it.
3. Start a local server on port 8000 in the background and tell me the URL.
4. Check every page (index, projects, about, resume, 404, project.html?p=kaizen, project.html?p=mcp-ai-business-tool). If Chrome is connected, open each one, read the console for errors, and check layout at phone and desktop width. If Chrome isn't connected, confirm each URL loads, review the code for errors, and give me a 2-minute checklist to eyeball it myself. Fix real bugs only. Don't change copy or add numbers.
5. Initialize git and make the first commit. Don't push yet.
6. Tell me the next phase from BUILD_PLAN.md and what I need ready for it.
Explain each step in one sentence as you go.
```

After that, follow the phases in `BUILD_PLAN.md` section 8: **B** GitHub + live on Cloudflare Pages, **C** custom domain, **D** real content, **E** add a project (reuse every time a project ships), **F** share-ready project links.

---

## Ground rules to remember
- Open every session with the scope line: *Prototype only, mock data, no login, structured so Claude Code can expand it later.*
- The repo will be **public**. Never put passwords, API keys, salary numbers, or private info in any file here.
- Read before you approve. `git push` = live site, so Claude will always ask first.
- No made-up numbers, ever. Empty beats fake.
