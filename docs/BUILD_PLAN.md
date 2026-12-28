> Kept for history and partly out of date. How the site works now: `EDITING.md`. What is next: `../PROGRESS.md`.

# Portfolio Site: Build-Out and Launch Plan

Work top to bottom. Tick each box as you go. Every step says **what**, **how**, and **why**.

Cost flags: **[FREE]** costs nothing. **[$$]** costs money. **[$$?]** free unless you go past a limit.

Prices and limits were checked in December 2026. They change, so glance at each pricing page before you pay for anything.

---

## The stack at a glance

| Job | Tool | Cost |
| --- | --- | --- |
| Write and change code | Claude Code | **[$$]** needs a paid Claude plan (Pro: $20/mo, or $17/mo billed yearly) |
| Store code + history | GitHub | **[FREE]** |
| Host the site | Cloudflare Pages | **[FREE]** |
| Domain name | Cloudflare Registrar | **[$$]** about $10 to $11/yr for a .com |
| Visitor stats | Cloudflare Web Analytics | **[FREE]** |
| Contact | `mailto:` email link (already built) | **[FREE]** |
| Demo videos | YouTube (unlisted) | **[FREE]** |

Why this stack: one Cloudflare account handles hosting, domain, HTTPS, and analytics. Fewer accounts, fewer places for a beginner to get lost.

---

## 1. Claude Code setup

- [ ] **1.1 Get a paid Claude plan.** **[$$]**
  - What: Claude Code isn't on the free plan. Pro is the cheapest plan that includes it: $20/mo, or $17/mo if you pay yearly ($200 up front). Skip this if you already pay for Claude.
  - How: claude.com/pricing.
  - Why: Claude Code shares your plan's usage. Pro is plenty for a static site.

- [ ] **1.2 Install Git.** **[FREE]**
  - What: the tool that tracks every change to your code.
  - How (Mac): open Terminal, type `git --version`. If it isn't installed, macOS offers to install it. Click Install.
  - How (Windows): install Git for Windows from git-scm.com/downloads/win. Accept all defaults.
  - Why: Claude Code uses Git to save versions and push to GitHub.

- [ ] **1.3 Install Claude Code.** **[FREE install, needs the plan from 1.1]**
  - How (Mac, Linux):
    ```bash
    curl -fsSL https://claude.ai/install.sh | bash
    ```
  - How (Windows PowerShell):
    ```powershell
    irm https://claude.ai/install.ps1 | iex
    ```
  - Then open a **new** terminal window and run `claude --version`. A version number means it worked. If not, run `claude doctor`.
  - No terminal fan? There's also a Claude desktop app that runs Claude Code without one (see code.claude.com/docs).
  - Why: the native installer updates itself in the background, so you stay current.

- [ ] **1.4 Put the site in its own folder and open it.**
  - How: unzip `portfolio-site.zip` into your projects folder, e.g. `~/projects/portfolio-site`. Then:
    ```bash
    cd ~/projects/portfolio-site
    claude --chrome
    ```
  - First run asks you to log in with your Claude account and to trust the folder. Say yes.
  - Why: Claude Code works on the folder you start it in. One folder per product keeps it clean.

- [ ] **1.5 Check CLAUDE.md.** (Already written for you, in the folder.)
  - What: the file Claude Code reads at the start of every session. It holds your rules (no made-up numbers, no em dashes, mobile-first), how the code works, and the commit/push workflow.
  - How: open it, read it once, fix anything that's wrong about you.
  - Why: without it, you'd re-explain the project every session. With it, every session starts on the same page.

- [ ] **1.6 Check permission settings.** (Already written: `.claude/settings.json`.)
  - What: rules for what Claude Code can do without asking.
    - **Allowed:** run the preview server, `git status`, `git diff`, `git log`, `git add`, `git commit`.
    - **Asks you first:** `git push` (this updates your live site) and `gh` (GitHub CLI) commands.
    - **Blocked:** `rm -rf` and force-push.
  - How to view or change: type `/permissions` inside Claude Code. It shows each rule and which file it came from.
  - Beginner tip: when Claude asks "allow this?", read the command. "Yes, and don't ask again" saves the rule to `.claude/settings.local.json`, which is your private file.
  - Why: fewer pop-ups for safe stuff, a speed bump for anything that changes the live site.

- [ ] **1.6b Connect Chrome (recommended).** **[FREE]**
  - What: the Claude in Chrome extension lets Claude Code open your site in a real browser, read console errors, and check layout.
  - How: install "Claude" from the Chrome Web Store (Chrome or Edge), sign in with your Claude account, then start Claude Code with `claude --chrome`.
  - Why: without it, Claude Code can read code but can't see the page. You'd do every visual check yourself.

- [ ] **1.7 Preview the site locally.**
  - How: ask Claude Code to start it, or run it yourself:
    ```bash
    python3 scripts/serve.py
    ```
    (Windows: `python scripts/serve.py` or `py scripts/serve.py`.) Then open http://localhost:8000. Stop with `Ctrl + C`.
  - Phone check on your laptop: Chrome > right-click > Inspect > phone icon > pick an iPhone.
  - Why: you see changes before anyone else does. Double-clicking `index.html` also works, but the local server behaves like the real host.

---

## 2. Accounts to sign up for

| Account | Why | Cost | Connect it to |
| --- | --- | --- | --- |
| **GitHub** (github.com) | Stores your code and history. Recruiters can see your repos. | **[FREE]** | Cloudflare Pages (auto-deploys) and Claude Code (via `gh`) |
| **Cloudflare** (dash.cloudflare.com) | Hosting, domain, HTTPS, analytics, all in one place | **[FREE]** account; domain **[$$]** | Your GitHub repo |
| **Domain registrar** (Cloudflare Registrar, inside the same account) | Your own address, e.g. tenzindawa.com | **[$$]** about $10 to $11/yr .com | Your Pages project |
| **YouTube** (optional, you likely have it) | Hosting demo videos for free, as unlisted | **[FREE]** | Project entries in `data/projects.js` |
| **Formspree** (optional, later) | A contact form instead of an email link | **[$$?]** free up to 50 submissions/month | A form on the site |

- [ ] **2.1 GitHub:** sign up with a professional username (e.g. `tenzindawa`). It shows up in your repo URLs.
- [ ] **2.2 Turn on 2-factor login** on GitHub and Cloudflare. Your domain and site live there.
- [ ] **2.3 Cloudflare:** sign up. No card is needed until you buy the domain.
- [ ] **2.4 Install the GitHub CLI** so Claude Code can create the repo for you: from cli.github.com (Mac: `brew install gh`). Then run `gh auth login` and follow the prompts in your browser.

---

## 3. GitHub: repo, first commit, how pushes work

- [ ] **3.1 Create the repo and push.** Claude Code can do the whole thing with the Phase B prompt (section 8). What happens under the hood:
  ```bash
  git init
  git add .
  git commit -m "First version of portfolio site"
  gh repo create portfolio-site --public --source=. --push
  ```
- [ ] **3.2 Public or private?** Public. Recruiters who click GitHub see the code and how you build. Nothing secret lives here.
- [ ] **3.3 Learn the loop Claude Code follows** (it's in CLAUDE.md):
  1. Claude changes files.
  2. You preview locally.
  3. Claude shows `git status` and a commit message, then commits. A commit is a saved checkpoint.
  4. Claude **asks** before `git push`. A push sends commits to GitHub, which triggers a deploy.
- [ ] **3.4 Use branches for experiments.** "Make a branch called `redesign-hero`, try it there." Pushing a branch gets you a preview link without touching the live site.
- Why: every version is saved, so any mistake can be undone ("go back to the last commit before the hero change").

---

## 4. Hosting: pick one

| | **Cloudflare Pages** | **Netlify** | **Vercel** | **GitHub Pages** |
| --- | --- | --- | --- | --- |
| Free tier | Unlimited sites, requests, and bandwidth | 300 credits/month | Hobby plan, free | Free |
| The catch | 500 builds/month (you'll use maybe 30) | Each production deploy costs 15 credits, so roughly 20 deploys/month before you hit the cap | Personal, non-commercial use only (a portfolio is fine) | 100 GB/month soft bandwidth cap; no preview links |
| Auto-deploy on push | Yes | Yes | Yes | Yes |
| Preview link per branch/commit | Yes, unlimited | Yes, unlimited | Yes | No |
| Free analytics | Yes, one click | Paid | Limited | No |
| Sells domains at cost | Yes | No | No | No |

**Recommendation: Cloudflare Pages.** Free with no bandwidth worries, a preview link for every branch, one-click analytics, and the domain in the same dashboard. Netlify's credit system is the one most likely to surprise a beginner who pushes a lot.

- [ ] **4.1 Create the Pages project.** **[FREE]** Use `GO_LIVE.md` for the current clicks. The ones below are old.
  - How: Cloudflare dashboard > **Workers & Pages** > **Create** > **Pages** tab > **Connect to Git** > authorize GitHub > pick `portfolio-site`.
  - Build settings: framework preset **None**, build command **leave empty**, build output directory **/**. Click **Save and Deploy**.
  - Heads-up: Cloudflare has been nudging new projects toward "Workers". If the Create screen opens on Workers, look for the Pages tab or a "Looking to deploy Pages?" link. Both work for a static site, but Pages is the simpler path.
- [ ] **4.2 Get your free URL:** `https://portfolio-site.pages.dev` (or similar). Open it on your phone.
- [ ] **4.3 Confirm auto-deploys:** change the "Currently" line in `data/site.js`, commit, push. Within about a minute the live site updates.
- [ ] **4.4 Try a preview link:** push any branch. Cloudflare posts a unique preview URL for it in the dashboard, and on the commit in GitHub.
- Why: you never upload files by hand again. Push and it's live.

---

## 5. Custom domain

- [ ] **5.1 Pick the name.** Short, your name, .com: `tenzindawa.com`. Backups: `tenzindawa.dev`, `billydawa.com`. Avoid hyphens and numbers.
- [ ] **5.2 Buy it.** **[$$]**
  - Where: **Cloudflare Registrar** (dashboard > Domain Registration > Register). It sells at cost with no renewal markup: about $10 to $11/yr for a .com.
  - Other registrars often have a cheap first year, then charge more at renewal. Porkbun and Namecheap are fine too.
  - Turn on **auto-renew**. Losing your domain because a card expired is a classic mistake.
- [ ] **5.3 Connect it (if bought at Cloudflare).**
  - Pages project > **Custom domains** > **Set up a custom domain** > type `tenzindawa.com` > Continue > Activate.
  - Repeat for `www.tenzindawa.com`.
  - Cloudflare creates the DNS records and the HTTPS certificate for you. Usually live in minutes.
- [ ] **5.4 Connect it (if bought elsewhere).** Two choices:
  - **Easier:** add the domain to Cloudflare (dashboard > Add a site, Free plan), then at your registrar replace the nameservers with the two Cloudflare gives you. Wait (minutes to a day), then do step 5.3.
  - **If you stay on GitHub Pages instead:** add the domain in repo **Settings > Pages > Custom domain**, then at your registrar add four A records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a CNAME for `www` pointing to `YOUR-HANDLE.github.io`. Then tick **Enforce HTTPS**.
- [ ] **5.5 Check HTTPS.** Visit `https://tenzindawa.com` and `https://www.tenzindawa.com`. Both should load with a padlock.
- [ ] **5.6 Pick one main address.** Redirect `www` to the bare domain (or the reverse). In Cloudflare: **Rules > Redirect Rules > template "Redirect from WWW to root"**.
- Why: `tenzindawa.com` on a resume says "I own my brand". `portfolio-site.pages.dev` says "I followed a tutorial".

---

## 6. External connections

- [ ] **6.1 Analytics: Cloudflare Web Analytics.** **[FREE]** Dropped: the privacy page now says there is no tracking.
  - What: page views, top pages, where visitors came from, devices. No cookies, no tracking of individuals, so no cookie banner needed.
  - How: Pages project > **Metrics** > **Web Analytics** > **Enable**. Cloudflare adds the snippet on the next deploy.
  - Why: you'll see whether recruiters open the Kaizen page or bounce from the home page. That's real data for deciding what to feature.
- [ ] **6.2 Contact: keep the email link for now.** **[FREE]**
  - Already built: every "Email me" link uses the address in `data/site.js`.
  - Use a clean address. Optional: forward `hello@tenzindawa.com` to your Gmail with **Cloudflare Email Routing** (free, under the domain's Email tab). It looks sharper on a resume.
  - Want a form later? Formspree is free up to 50 submissions/month **[$$?]**. Ask Claude Code to add one on the About page.
- [ ] **6.3 Demo videos: YouTube, unlisted.** **[FREE]**
  - Record about 2 minutes: the problem in 15 seconds, the demo, one result.
  - Upload to YouTube as **Unlisted** (shareable, not searchable).
  - In `data/projects.js`, set `demo.embed` to `https://www.youtube-nocookie.com/embed/VIDEO_ID`. The `-nocookie` version is more privacy-friendly.
  - Loom works too (`https://www.loom.com/embed/VIDEO_ID`). Check Loom's free plan limits on video length before you record there.
- [ ] **6.4 Project links.** In each project's `links`, fill in:
  - **Live demo:** the app's own URL (Kaizen can live on its own Pages project, e.g. `kaizen.tenzindawa.com`).
  - **GitHub:** that project's repo. Give each repo a README with a screenshot and a link back to its portfolio page.
  - **Write-up:** a LinkedIn post, Google Doc, or PDF in `assets/`.
- Why: every project page should end with "go see it yourself".

---

## 7. Basic SEO and sharing

- [ ] **7.1 Titles and descriptions.** Already on every page. Rule: title under ~60 characters, description under ~155, both in plain words.
- [ ] **7.2 Social preview image.** Done: `assets/img/og-image.png`, 1200 x 627. That's LinkedIn's recommended size (1.91:1 ratio, under 5 MB).
- [ ] **7.3 Add Open Graph tags with full URLs.** This needs your real domain, so it happens in Phase C. LinkedIn needs a **full** `https://` image URL, not a relative path. Tags needed: `og:title`, `og:description`, `og:image`, `og:image:width`, `og:image:height`, `og:url`.
- [ ] **7.4 Test the preview.** Paste your URL into **LinkedIn Post Inspector** (linkedin.com/post-inspector). It shows the card and forces LinkedIn to refetch after you change something.
- [ ] **7.5 Add `robots.txt` and `sitemap.xml`** so Google can find every page (Phase C prompt).
- [ ] **7.6 Known limitation, fix when projects go live:** project pages are built by JavaScript from one template. LinkedIn and Google don't run JavaScript, so a shared Kaizen link shows the generic site card, not a Kaizen card. Fix: Phase F gives each live project a tiny page with its own title and image.
- Why: on LinkedIn, the preview card is the first impression. A blank gray box gets skipped.

---

## 8. Build phases (paste these into Claude Code)

Open each session with `claude` inside the `portfolio-site` folder. Paste one phase at a time. Read what Claude did before you approve a push.

### Phase A: site running locally

- [ ] Paste:
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

Read CLAUDE.md, README.md, and BUILD_PLAN.md. Then:
1. Explain in 5 plain bullets how this site is put together, so I understand it.
2. Start a local server on port 8000 in the background and tell me the URL.
3. Check every page (index, projects, about, resume, 404, project.html?p=kaizen, project.html?p=mcp-ai-business-tool). If Chrome is connected, open each one, read the console for errors, and check layout at phone and desktop width. If Chrome isn't connected, confirm each URL loads, review the code for errors, and give me a 2-minute checklist to eyeball it myself. Fix real bugs only. Don't change copy or add numbers.
4. Initialize git and make the first commit. Don't push yet.
Explain each step in one sentence as you go.
```
- Done when: you see the site at localhost:8000 and `git log` shows one commit.

### Phase B: on GitHub and live on Cloudflare Pages

- [ ] Paste:
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

1. Check that git and the GitHub CLI (gh) are installed and that I'm logged in (gh auth status). If not, walk me through it.
2. Create a public GitHub repo called portfolio-site from this folder and push main. Ask me before pushing.
3. Give me the repo URL.
4. Then walk me through connecting the repo to Cloudflare Pages, one click at a time: Workers & Pages > Create > Pages > Connect to Git, framework preset None, build command empty, output directory /. Wait for me to confirm each step.
5. When I paste my pages.dev URL, change the "currently" line in data/site.js to test auto-deploy, commit, ask me, push, and tell me what to look for on the live site.
```
- Done when: your `*.pages.dev` URL works on your phone, and a push updates it.

### Phase C: custom domain connected

- [ ] Buy the domain first (section 5). Then paste:
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

My domain is tenzindawa.com (bought on Cloudflare) and it's connected to my Pages project.
1. Walk me through checking that both tenzindawa.com and www.tenzindawa.com load over HTTPS, and setting up a www-to-root redirect in Cloudflare.
2. Add full Open Graph and Twitter card tags to every page's <head>: og:title, og:description, og:url, og:image (absolute https URL to assets/img/og-image.png), og:image:width 1200, og:image:height 627, twitter:card summary_large_image. Use each page's existing title and description.
3. Add a canonical link tag to each page.
4. Add robots.txt and sitemap.xml listing every public page.
5. Preview locally, commit, ask me, then push.
6. Tell me how to test the link in LinkedIn Post Inspector.
```
- Done when: sharing `tenzindawa.com` in a LinkedIn draft shows the orange TD card.

### Phase D: real content

- [ ] Before pasting: put your real resume PDF in the folder as `assets/resume/Tenzin-Dawa-Resume.pdf` (replace the placeholder). Have your LinkedIn URL, GitHub username, and email ready.
- [ ] Paste:
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

Time for real content.
1. Ask me for my email, LinkedIn URL, and GitHub username, then update data/site.js.
2. I replaced assets/resume/Tenzin-Dawa-Resume.pdf with my real resume. Read it, then update the "10-second version" list on resume.html so it matches. Only use facts from the PDF.
3. Read about.html out loud to me as a summary, then ask me 3 short questions to make the story sound more like me. Rewrite it from my answers. Keep it short and punchy. No em dashes.
4. Turn on Cloudflare Web Analytics: walk me through the one-click setup in the Pages dashboard.
5. Show me every remaining TODO in the project, grouped by file.
6. Preview, commit, ask me, push.
```
- Done when: every contact link works and the About page sounds like you.

### Phase E: add a project page when a project ships (reuse every time)

- [ ] Gather first: one-page write-up, 1 to 3 real numbers, a YouTube or Loom link, 2 or 3 screenshots in `assets/img/projects/<slug>/`, and repo + live demo links.
- [ ] Paste (fill in the brackets):
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

Ship the [PROJECT NAME] project page. Slug: [slug].
Write-up: [paste it]
Results (real numbers only): [e.g. 12 users, 58% week-2 retention]
Demo video: [YouTube or Loom link]
Screenshots: I put them in assets/img/projects/[slug]/
Links: live demo [url], GitHub [url], write-up [url]

1. Update this project's entry in data/projects.js (or create it by copying the Kaizen entry). Fill every field of the 8-part template from what I gave you. Convert the video link to an embed URL.
2. Do not invent anything. If a field isn't covered, leave it empty and tell me.
3. Problem: 2 to 3 sentences. Process: requirements, decisions, tradeoffs. Keep copy punchy, no em dashes.
4. Open the page locally (in Chrome if connected) and check it at phone and desktop width.
5. If every section has real content, set status to "live" and featured to true. Ask me what order it should be (strongest projects first).
6. Commit, ask me, push. Give me the live URL so I can add it to my resume.
```
- Done when: the page has zero TODO boxes and loads on your phone.

### Phase F (do once your first project is live): share-ready project links

- [ ] Paste:
```
Prototype only, mock data, no login, structured so Claude Code can expand it later.

LinkedIn doesn't run JavaScript, so project.html?p=<slug> links show the generic site card. Fix it simply, with no build step:
1. For each live project, create projects/<slug>.html: a tiny page with its own <title>, description, and Open Graph tags (absolute URLs), that renders the same 8-part template using assets/js/project.js. Update project.js to read the slug from a data-slug attribute when present.
2. Make the cards link to the new URLs. Keep project.html?p= working so old links don't break.
3. Add a 1200x627 og image per project in assets/img/projects/<slug>/og.png (use a screenshot plus the title, matching the site style).
4. Add the new URLs to sitemap.xml. Update the README "Add a project" steps.
5. Preview, commit, ask me, push. Then tell me how to test one in LinkedIn Post Inspector.
```

---

## 9. Launch checklist

- [ ] Run `python3 scripts/check.py --launch` and fix everything it lists.
- [ ] `showDrafts` is `"local"` (or `false`) in `data/site.js`. Visitors see only live projects. (At launch you may have zero live projects: then the home page shows "On deck" cards. That's fine for a soft launch, but launch loud once Kaizen ships.)
- [ ] **Phone test:** open the live site on your own phone, iPhone and Android if you can borrow one. Tap every button. Download the resume.
- [ ] **30-second test:** hand your phone to a friend for 30 seconds, then ask "what does this person do?" If they can't say "business analyst who builds AI stuff", fix the hero line.
- [ ] **Broken links:** ask Claude Code: "Check every link on the live site and list any that are broken or still placeholders."
- [ ] **Load speed:** run pagespeed.web.dev on the home page, mobile tab. Aim for 90+ Performance. Ask Claude Code to fix anything below 90.
- [ ] **No TODOs visible:** search the folder for `TODO` and confirm none show on live pages.
- [ ] **Preview card:** LinkedIn Post Inspector shows the right image and title.
- [ ] **Resume:** add `tenzindawa.com` to the header next to email, phone, and LinkedIn. Link each project line to its page.
- [ ] **LinkedIn:** add the site to Contact info (Website), to the Featured section, and to your intro.
- [ ] **Applications:** use it in every "website / portfolio" field.
- [ ] **Announce it:** a short LinkedIn post: what you built, one screenshot, the link.
- [ ] **Monthly:** check analytics, fix broken links, reorder projects by strength, update the "Currently" line.

---

## 10. Cost and common mistakes

### Rough yearly cost

| Item | Yearly |
| --- | --- |
| Domain (.com at Cloudflare) | about $10 to $11 |
| Hosting, HTTPS, analytics, email forwarding | $0 |
| GitHub | $0 |
| **Site total** | **about $11/yr** |
| Claude Pro (for Claude Code), if you don't already pay for it | $204 to $240 |

Things that could cost money later: Formspree past 50 submissions/month; Netlify past its free credits (if you switch); upgrading Claude to Max if you hit usage limits. Nothing in this plan auto-charges you on the free tiers above.

### Common beginner mistakes

1. **Shipping placeholders.** Recruiters notice "TODO" and "your.email@example.com". Run the launch checklist.
2. **Making up numbers.** One fake stat kills trust in all the real ones. "5 real users" beats "1,000+ users".
3. **Pushing straight to `main` to experiment.** `main` is the live site. Use a branch and its preview link.
4. **Letting the domain expire.** Turn on auto-renew and keep a working card on file.
5. **Relative image URL in `og:image`.** LinkedIn needs the full `https://` URL, or the card shows no image.
6. **Forgetting LinkedIn caches previews.** After changing the image, run the URL through Post Inspector to refresh it.
7. **Committing secrets.** This site has none. Keep it that way: no API keys in any file, ever. The repo is public.
8. **Huge images.** Phone screenshots straight off the device can be 3+ MB. Shrink them (squoosh.app) to under 300 KB.
9. **Approving commands without reading them.** Glance at each permission prompt. If you don't understand it, ask Claude "what does this do?" first.
10. **Over-building.** The site exists to show projects. Spend your hours on Kaizen and the MCP tool, not on animations.
