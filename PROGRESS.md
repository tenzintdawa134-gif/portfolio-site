# Progress

Where the site stands right now. Read this first in a new chat, and update it at the end of every session.
Why things were chosen: `docs/DECISIONS.md`. The full plan: `BUILD_PLAN.md`.

**Last updated:** Dec 24, 2026

## Right now
The site is built and the code is public on GitHub. It is **not online yet**: Cloudflare Pages isn't connected.
The project works from a Mac and a Windows PC, synced through GitHub: `docs/TWO_COMPUTERS.md`. The PC isn't set up yet.

**The next step:** Billy's contact links and resume (first two items under "Next").

## Good to know
- The repo stays public so recruiters can see the code. The four project repos are private, and the pages say so.
- The case studies were written by Claude Code from each project's own metrics and decision logs, as of Dec 23, 2026. Those projects keep changing, so compare the numbers with their `showcase/metrics.md` before launch.
- `docs/PORTFOLIO_SHOWCASE.md` is Billy's own guide. It stays off GitHub by choice.
- Until the contact links are real, visitors have no way to reach Billy, so don't share the site before that.

## Done
- [x] Phase A: site runs locally
- [x] Home page polish, accessibility and contrast fixes
- [x] Automatic checks before every commit and on GitHub
- [x] Phase B, first half: public GitHub repo
- [x] Four case studies live in the code: MCP, Kaizen, Seller, Concert Ticket Alerts
- [x] Skills page, and a real / made-up / simulated label on every number

## Next, in order
- [ ] Billy sends: public email, LinkedIn URL, GitHub link
- [ ] Billy saves the real resume as `assets/resume/Tenzin-Dawa-Resume.pdf` (no phone number or home address)
- [ ] Compare the case study numbers with each project's current metrics, then refresh the Skills page
- [ ] Run `python3 scripts/check.py --launch` and fix what it lists
- [ ] Phase B, second half: connect Cloudflare Pages
- [ ] Phase C: domain, share images, sitemap
- [ ] Phase F: a share-ready page per project (needs the domain)

## Later, to make it stronger
- [ ] Put the MCP "Try to break it" demo online and link it
- [ ] Get one real result (weeks of using Kaizen, or one real shop on MCP)
- [ ] One-page requirements doc per project, to show the BA side
- [ ] Two-minute narrated MCP video

## Not tested yet
- `_redirects` and `_headers` on the real Cloudflare site
- The setup and scripts on a real Windows PC (only imitated on the Mac)

## Session log
- **Dec 24, 2026:** made the project work on Windows too, added the two-computer guide.
- **Dec 23, 2026:** published four case studies and the Skills page. Added this file.
- **Dec 22, 2026:** quality pass: checks, safer drafts, contrast fixes, new public repo.
- **Dec 15, 2026:** home page polish.
- **Dec 10, 2026:** first version.
