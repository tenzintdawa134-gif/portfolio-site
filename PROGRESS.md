# Progress

Where the site stands right now. Read this first in a new chat, and update it at the end of every session.
Why things were chosen: `docs/DECISIONS.md`. How to change things: `docs/EDITING.md`.

**Last updated:** Dec 28, 2026

## Right now
The site had a full check on Dec 27 and is ready except for Billy's contact details and resume. All work is on the branch `launch-ready`. It is **not merged into `main` and not online yet**.
The Content Repurposing page is on its own branch, `content-repurposing-page`, made from `launch-ready`.
To carry on from the other computer: `git fetch`, then `git switch launch-ready`, then `git pull --ff-only`. That only brings what has been pushed.

## Next, in order
- [ ] Billy sends: public email, LinkedIn address, GitHub address
- [ ] Billy saves the real resume as `assets/resume/Tenzin-Dawa-Resume.pdf` (no phone number or home address). Then fill in `resume` in `data/site.js`
- [ ] `python3 scripts/check.py --launch` shows 0 to fix
- [ ] Billy approves merging `content-repurposing-page` into `launch-ready`, then `launch-ready` into `main`
- [ ] Host: Billy picked Cloudflare Pages on Dec 28. Set it up at Workers & Pages > Create application > Get started or Continue to Pages > Import an existing Git repository.
      Production branch `main`, no framework, build command empty, output directory `/`. Cloudflare now steers new projects to Workers. Pages still works and is what this site is set up for.
- [ ] Put the live address in `url` in `data/site.js`, run `scripts/build.py`, push. This turns on share pictures, `sitemap.xml` and `robots.txt`
- [ ] On the live site: open it on a real phone, check `/docs/HANDOFF.md`, `/showcase/metrics.md` and `/PROGRESS.md` don't open, and test a link in LinkedIn's Post Inspector

## Good to know
- The home page leads with MCP, Fantasy Agent and Seller. Kaizen, Concert and Content Repurposing are in the smaller list below.
- The site's own proof score is 6 of 10. Being online with a few real visitors would raise it most.
- The repo is public so recruiters can see the code. The six project repos are private, and the pages say so.
- `docs/PORTFOLIO_SHOWCASE.md` and `docs/INTERVIEW_NOTES.md` stay on Billy's computer. Git ignores them, so GitHub has no copy: back them up by hand.
- Don't share the site before the contact links are real: visitors would have no way to reach Billy.
- Two projects have product names the site doesn't use yet: Seller is "Sold From Home" and Concert Ticket Alerts is "FirstPing". The names show in their clips.
- Two Kaizen fixes the site mentions (raising a limit, private screen time) are built and tested, but not switched on in its real database.

## Not tested yet
- `_redirects` and `_headers` on the real Cloudflare site. The headers were tested locally
- A real phone. Phone sizes were tested in Chrome on the Mac
- The scripts on a real Windows PC, and the new browser test on GitHub

## Later, if Billy wants
- [ ] Put the MCP "Try to break it" demo online
- [ ] One real result: 30 days of Kaizen, or one real shop on MCP
- [ ] A two-minute narrated MCP video

## Session log
- **Dec 28, 2026:** added the Content Repurposing page with a clip, before and after, and its numbers in the number check. Refreshed the skills list, which also brought in Fantasy Agent and Concert updates.
- **Dec 27, 2026:** full check. Hid the stand-in resume, refreshed old numbers, clips and the skills list, added Fantasy Agent, one skills table, `showcase/` and `docs/EXPLAIN_IT.md`. The checks now notice an old skills list and a wrong headline number.
- **Dec 25, 2026:** checked the branch for private info and pushed it to GitHub.
- **Dec 24, 2026:** rebuilt for the job search. Numbers and demos updated, a real page per project, three requirements docs, "Try to break it", new look, privacy note, stricter safety settings, number check and browser test.
- **Dec 24, 2026:** made the project work on Windows too, added the two-computer guide.
- **Dec 23, 2026:** published four case studies and the Skills page. Added this file.
- **Dec 22, 2026:** quality pass: checks, safer drafts, contrast fixes, new public repo.
- **Dec 15, 2026:** home page polish.
- **Dec 10, 2026:** first version.
