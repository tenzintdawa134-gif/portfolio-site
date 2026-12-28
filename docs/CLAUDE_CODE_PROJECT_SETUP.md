# Set up the Portfolio Website as a Claude Code Project

Same kind of project as your Kaizen one: it lives at claude.ai/code > **Projects** (or the **Code** tab in the desktop app).
Follow top to bottom. Everything you paste is in a box.

---

## How it works (30 seconds)
- A Claude Code Project works on a **GitHub repo** plus **files you upload**. It can't see your computer's folders or the claude.ai chat this came from.
- Each task you give it runs as a **thread** in the cloud. Threads work on a branch and open a **pull request** (a proposed change). You click **Merge** on GitHub, and that's when it becomes real.
- Every thread starts by reading the **Project instructions** (Step 5) and the repo's `CLAUDE.md`. That's how it remembers everything.
- No installs on your computer needed for this path. Just a browser.

---

## Step 1: Create a GitHub account [FREE]
- [ ] Sign up at github.com. Username: something professional like `tenzindawa` (recruiters see it).
- [ ] Turn on 2-factor login: profile picture > Settings > Password and authentication.

## Step 2: Create an empty repo [FREE]
- [ ] github.com > **+** (top right) > **New repository**.
- [ ] Name: `portfolio-site`. Visibility: **Public**.
- [ ] Tick **Add a README file** (this creates the `main` branch so Claude has something to branch from). Leave everything else off.
- [ ] **Create repository**.

## Step 3: Connect GitHub to Claude Code [FREE]
- [ ] Go to claude.ai/code. If it asks, connect your GitHub account.
- [ ] Install the **Claude GitHub App** on the repo: github.com/apps/claude > **Install** (or **Configure** if you did this for Kaizen) > **Only select repositories** > add `portfolio-site` > Save.
- Why: without the app, the project can't read or push to the repo.

## Step 4: Create the project
- [ ] claude.ai/code > **Projects** in the left sidebar (or under **More**) > **New project**.
- [ ] **Name:**
```
Portfolio Website
```
- [ ] **What do you want to work on?**
```
Launch tenzindawa.com: a fast, mobile-first portfolio that shows recruiters I understand business problems and can build with AI.
```
- [ ] **Context:** click **+** and add:
  - the GitHub repo `portfolio-site`
  - the file `portfolio-site.zip` (upload the zip as-is; don't unzip it. Uploaded folders drop hidden files like `.gitignore` and `.claude/`)
  - optional: your original `Portfolio Website Project Handoff.pdf` (its content is already in `docs/HANDOFF.md`, so this is just backup)
- [ ] **Project coordinator:** leave it on.
- [ ] **Create project.**

## Step 5: Paste the Project instructions
- [ ] Gear icon in the project header > **Project settings** > **Memory** > **Project instructions**. Paste everything in the box below, then **Save changes**.

```
# Portfolio Website (tenzindawa.com)

## Scope for every thread
Prototype only, mock data, no login, structured so Claude Code can expand it later. Use placeholder project cards until each project ships.

## Who I am
I'm Billy (Tenzin Dawa), a Business Analyst in NYC who works with AI daily, and a Data Science MS student at Pitt. Background: Industrial & Operations Engineering (Michigan), ~2 yrs at BNY Mellon (derivatives and financial analysis), a contract BA role at a startup, and an Electro-Optics internship at Draper. I'm new to Claude Code, so explain what you did in plain words.

## Goal
Land an AI-focused Business Analyst role. In 30 seconds on a phone, a recruiter should think: "this person understands business problems AND can build with AI."

## Where the work happens
- Repo: portfolio-site (public). Default branch: main. Merging to main deploys the live site.
- Read CLAUDE.md, docs/START_HERE.md, docs/BUILD_PLAN.md, docs/HANDOFF.md and docs/DECISIONS.md before your first change. docs/BUILD_PLAN.md section 8 has the build phases in order.
- One branch and one pull request per thread. Name branches by task (e.g. add-kaizen-page). Plain-English PR titles.
- Never push to main, force-push, or delete branches. I merge.

## Hard rules
- Never invent results, numbers, users, quotes, or links. Empty fields stay as TODOs.
- Never show half-built pages publicly: drafts stay status "draft" until they have a demo or write-up.
- Plain HTML, CSS, vanilla JS. No npm, no framework, no build step unless I ask.
- Mobile-first. No em dashes anywhere (copy, comments, commit messages, PR text).
- Copy is punchy and personality-forward, not academic or credential-heavy.
- Don't reverse a decision in docs/DECISIONS.md without asking me.

## Before calling a thread done
- Check every changed page: no console errors, no horizontal scroll at 375px, looks right at 1280px. Use a headless browser (e.g. Playwright) if you can install one. If you can't, say so and give me a short checklist to check by eye.
- Search changed files for em dashes and remove them.
- Final message: what changed (3 bullets max), the PR link, the Cloudflare preview link if there is one, and anything I need to do.

## When something is missing
If you need something you don't have (an account, a link, a file, my real email), say exactly what in your first message and stop. Don't substitute or guess.

## What needs my go-ahead
Merging, buying anything, changing hosting or the domain, adding any third-party service or script, and rewriting copy in my voice.
```

## Step 6: Send the first task
- [ ] In the project conversation, paste:

```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

First task: move the site into the repo.
1. Unzip portfolio-site.zip from the project files. Copy the contents of its portfolio-site/ folder into the root of the portfolio-site repo, replacing the placeholder README. Keep hidden files (.gitignore, .nojekyll, .claude/).
2. Read CLAUDE.md, docs/START_HERE.md, docs/BUILD_PLAN.md, docs/HANDOFF.md and docs/DECISIONS.md.
3. Check every page (index, projects, about, resume, 404, kaizen, mcp-ai-business-tool) per the project instructions. Fix real bugs only. Don't change copy or add numbers.
4. Open one pull request called "Add first version of portfolio site".
5. Then tell me in 5 plain bullets how the site is put together, and what I need to do for the next phase (going live on Cloudflare Pages).
Also remember these for the whole project: the build phases are in docs/BUILD_PLAN.md section 8, and docs/DECISIONS.md holds decisions already made.
```

- [ ] When the thread finishes: open the PR link, look at **Files changed**, click **Merge pull request** > **Confirm merge**. Your code is now on GitHub.

---

## Next tasks (paste into the project conversation, one at a time)

### Phase B: go live on Cloudflare Pages
Use `GO_LIVE.md` instead. The steps below are old.

Do this part yourself in the browser (Claude can't click in your Cloudflare account):
- [ ] Sign up at dash.cloudflare.com (free). Turn on 2-factor login.
- [ ] **Workers & Pages > Create > Pages > Connect to Git** > authorize GitHub > pick `portfolio-site`.
- [ ] Framework preset **None**, build command **empty**, output directory **/** > **Save and Deploy**.
- [ ] Copy your `*.pages.dev` URL, then paste:
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

The site is live on Cloudflare Pages at [PASTE URL]. Cloudflare now builds a preview link for every branch.
1. Add the live URL to README.md and CLAUDE.md.
2. Update the "currently" line in data/site.js to "Currently: building in public with Claude Code".
3. Open a PR. Tell me how to find this branch's preview link in Cloudflare, so I can check it on my phone before merging.
Remember: always include the preview link in your final message from now on.
```

### Phase C: custom domain
- [ ] Buy the domain yourself: Cloudflare dashboard > **Domain Registration > Register** (about $10 to $11/yr, turn on auto-renew) **[$$]**.
- [ ] Pages project > **Custom domains > Set up a custom domain** > add `tenzindawa.com`, then `www.tenzindawa.com`.
- [ ] Then paste:
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

My domain tenzindawa.com is connected to Cloudflare Pages.
1. Add full Open Graph and Twitter card tags to every page's head: og:title, og:description, og:url, og:image (absolute https URL to assets/img/og-image.png), og:image:width 1200, og:image:height 627, twitter:card summary_large_image. Use each page's existing title and description.
2. Add a canonical link tag to each page, plus robots.txt and sitemap.xml listing every public page.
3. Open a PR. Then tell me how to set up a www-to-root redirect in Cloudflare and how to test the link in LinkedIn Post Inspector.
```

### Phase D: real content
- [ ] Upload your real resume PDF to the project: **Context** tab > **Add context**. Name it `Tenzin-Dawa-Resume.pdf`.
- [ ] Paste:
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

Real content time. My resume PDF is in the project files.
1. Replace assets/resume/Tenzin-Dawa-Resume.pdf with it.
2. Update the "10-second version" on resume.html to match the PDF. Only facts from the PDF.
3. Ask me for my email, LinkedIn URL and GitHub username, then update data/site.js.
4. Ask me 3 short questions about my story, then rewrite about.html from my answers. Short, punchy, my voice, no em dashes.
5. List every remaining TODO grouped by file. Open one PR when all of this is done.
```

### Phase E: add a project when it ships (reuse every time)
- [ ] Fill in `docs/templates/PROJECT_WRITEUP_TEMPLATE.md` (download it from the repo). Upload your write-up and screenshots to the project's **Context** tab.
- [ ] Paste (fill in the brackets):
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

Ship the [PROJECT NAME] project page. Slug: [slug].
My write-up and screenshots are in the project files: [file names].
Demo video: [YouTube or Loom link]
Links: live demo [url], GitHub [url], write-up [url]

1. Copy the screenshots into assets/img/projects/[slug]/ (resize to max 1600px wide, under 300 KB each).
2. Fill this project's entry in data/projects.js from the write-up, all 8 parts. Convert the video link to an embed URL.
3. Don't invent anything. If a field isn't covered, leave it empty and tell me.
4. If every section has real content, set status to "live" and featured to true, and ask me what order it should be.
5. Open a PR with the preview link so I can check it on my phone.
```

### Phase F: share-ready project links (once your first project is live)
- [ ] Paste the Phase F prompt from `docs/BUILD_PLAN.md` section 8, but end it with "Open a PR" instead of "push".

---

## Before launch
Run the launch checklist in `docs/BUILD_PLAN.md` section 9. The big one: run `python3 scripts/check.py --launch` and fix what it lists. Unfinished pages are already hidden from visitors (`showDrafts: "local"`).

## Want to work on your laptop sometimes?
You still can. Clone the repo (`gh repo clone portfolio-site`), run `claude --chrome` in it, and the local setup in `docs/START_HERE.md` applies. Or ask the project to "run this task on my computer". That needs the Claude desktop app with **Settings > Code > Let your phone and claude.ai start sessions here** turned on.
