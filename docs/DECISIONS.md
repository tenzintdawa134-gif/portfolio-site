# Decisions log

Everything decided while planning the portfolio site (claude.ai chat, Dec 2, 2026). Read this before changing direction on any of it.

## Tech
- **Plain HTML, CSS, and vanilla JS. No framework, no build step.** Why: Billy is new to Claude Code; it opens by double-clicking and deploys anywhere as-is. Astro was considered and saved for later (it would give each project a clean URL like `/projects/kaizen`).
- **One data file for all projects** (`data/projects.js`). Adding a project = adding one entry.
- **Data files are `.js`, not `.json`,** so pages work when opened straight from disk (browsers block `fetch` on `file://`).
- **One page per project**, written from data by `scripts/build.py`. Same 8-part order every time. (Changed Dec 24, 2026: it used to be one JavaScript template, `project.html?p=<slug>`.)
- **Header and footer are injected by `assets/js/site.js`,** so they're edited in one place.

## Content rules
- **No made-up numbers, ever.** Empty results render as orange TODO boxes. Empty beats fake.
- **Project status system:** `live` (always shown), `draft` (shown only as `showDrafts` allows), `planned` (small unlinked "On deck" card). This resolves the conflict between "never show half-built pages" and "show MCP and Kaizen placeholders now": `showDrafts: "local"` shows drafts on Billy's computer only, so going live can't expose them by accident (changed Dec 22, 2026; before that it was a manual switch).
- **Featured order:** MCP AI Business Tool, Kaizen, Data Science Projects, Concert Ticket Alerts. Reorder by strength once results come in.
- **Copy voice:** punchy, personality-forward, no em dashes, no credential-stacking.
- **Hero line:** "I find the business problem, then build the AI that fixes it."
- **About page** includes a short swimming section for personality. Draft copy, to be rewritten in Billy's voice (Phase D).
- **Salary goal stays out of the repo.** The repo is public.

## Design
- Warm off-white paper (`#f5f2ea`), near-black ink, signal-orange accent (`#ff5b24`), yellow highlighter marks.
- Bold 2px outlines with offset shadows on cards and buttons. Bricolage Grotesque for headings, JetBrains Mono for labels, system font for body.
- Mobile-first. Verified at 320px, 375px, and 1280px with zero horizontal scroll.
- Home page polish (Dec 15, 2026): Billy chose to keep this style and polish it, not switch to a corporate or more playful look. Added a faint graph-paper hero, a "snapshot" card beside the headline (facts only, no photo for now; a headshot can replace it later), a dark "path so far" strip, and a soft band with card-style steps for "How I work".
- 404 page joke: "This page went doomscrolling. -10 XP." (a Kaizen nod).

## Hosting and services (prices checked Dec 2026)
- **Host: Cloudflare Pages** (free: unlimited bandwidth and requests, 500 builds/month, preview link per branch). Build settings: framework None, build command empty, output `/`.
- Rejected: **Netlify** (free plan is 300 credits/month and each production deploy costs 15, so about 20 deploys/month), **Vercel** (Hobby is non-commercial only; fine but no edge), **GitHub Pages** (free but no preview links). GitHub Pages is the backup.
- **Domain:** Cloudflare Registrar, at cost, about $10 to $11/yr for a .com. Target: `tenzindawa.com`.
- **Analytics:** Cloudflare Web Analytics (free, no cookies).
- **Contact:** `mailto:` link for now. Formspree (free up to 50 submissions/month) if a form is ever needed.
- **Videos:** YouTube unlisted, embedded via `youtube-nocookie.com/embed/ID`.
- **Total site cost:** about $11/yr, plus the Claude plan.

## Quality and safety (Dec 22, 2026)
- **A check runs before every commit** (`scripts/check.py` through `scripts/hooks/pre-commit`) and again on GitHub. Why: the repo is public and history is permanent, so mistakes need catching before they are saved.
- **Planning files stay off the live site** through `_redirects`. They are still readable in the public GitHub repo.
- **Fake contact links are hidden from visitors** until real ones are in `data/site.js`.
- **Small orange text uses a darker orange** (`--accent-text`). The bright orange was too faint to read at small sizes.

## Case studies (Dec 23, 2026)
- **Four projects are written up from their own showcase folders:** MCP, Kaizen, Seller, Concert Ticket Alerts. Billy approved publishing them on Dec 23, 2026.
- **Every number carries a label:** real, made-up data, or simulated. Each page also says where the project stands.
- **Each page includes what failed.** Why: it shows judgment, and it is what most portfolios leave out.
- **Badge says "Prototype", not "Shipped",** until people can really use the project.
- **Home page cards:** projects with a page come first, On deck cards fill any gaps. Data Science Projects steps back until it has one.
- **Demo clips are small MP4 files in the repo,** made from each project's demo GIF. A narrated YouTube video can replace one through `demo.embed`.
- **Skills page lists tested skills only.** Built but unmeasured ones stay off it.

## Rebuild for the job search (Dec 24, 2026, Billy approved all 21 items)
- **Order: MCP, Seller, Kaizen, Concert.** Closest to an AI business analyst job first.
- **Projects come right after the headline.** The snapshot card, "Currently" pill, small labels over headings, section numbers and graph paper are gone: they made it look like a template. Orange, the yellow marker and the bold outlines stay.
- **"On deck" cards are gone,** and with them the `planned` status and the `showDrafts` and `showPlanned` switches. Drafts live in files git ignores.
- **"Try to break it" is a replay, and says so.** Real recorded output. A live demo would need hosting.
- **Requirements docs** for MCP, Seller and Kaizen. Each says it was written afterwards from the decision log.
- **Skills lead with business analysis.** The proof table went, because its first row was mostly zeros.
- **Fonts live on the site.** JetBrains Mono is gone, and visitors' browsers no longer contact Google.
- **Interview notes stay private,** in a file git ignores.

## Full check (Dec 27, 2026)
Billy asked for the best 2 or 3 projects up front, one skills table, and agents only when they have something real.

- **Order by proof: MCP, Fantasy Agent, Seller, then Kaizen and Concert in a smaller list.** Fantasy Agent joined because it was tested on five real NBA seasons. The other agents wait: grant-finder has real listings but no clip, and the housing one has read a single real ad.
- **One short skills table replaces the list of 46.** It leads with AI business analysis and applied AI. The cost: some skills no longer show anywhere on the site.
- **The table names the proving file, even though the code is private.** A name says where to look without giving anything away. Before, file names were left out.
- **"Built" skills can appear now, marked as built.** Before, only tested ones did.
- **What was wrong:** the resume button handed visitors a stand-in PDF. The skills list was days old and nothing noticed. Three demo clips showed old designs. Kaizen's "36% of quitters spotted" left out that the model flags almost twice as many players as the rule it beats.
- **The number check had a hole.** A wrong headline passed if the right number appeared further down the page. Found by planting one. Now each headline must match the project's own results.

## Hosting (Dec 28, 2026)
- **Cloudflare Pages, picked by Billy.** Free, and the safety and hidden-file settings were already written for it. GitHub Pages doesn't allow running an online business, and Vercel's free plan is for personal use only.
- **Launch without LinkedIn, picked by Billy.** Email and GitHub are the ways to reach him until the link is added.
- **Launch without a resume, picked by Billy.** The buttons stay hidden and the Resume page shows a short work history. The stand-in PDF is gone, so nobody can open it by its address.
- **Merge first, connect second.** Cloudflare publishes `main`, which still has the old site.

## Verified before handoff
- All 9 pages: no JS errors, no broken links, no missing files, no horizontal scroll at 320/375/1280px.
- Works via `file://` and via a local server. Launch mode (`showDrafts: false`) hides drafts correctly.
- `.claude/settings.json` is valid; `.gitignore` added; no em dashes in any file.
