# Progress

Where the site stands right now. Read this first in a new chat, and update it at the end of every session.
Why things were chosen: `docs/DECISIONS.md`. How to change things: `docs/EDITING.md`.

**Last updated:** Dec 29, 2026

## Right now
The new site is on `main` and `launch-ready` (the same work) and GitHub's checks passed. **It isn't online yet:** Cloudflare Pages still has to be connected, and only Billy can do that.

**Start on the right branch.** Billy's Mac was left on `content-repurposing-page`, which has an older copy of this file. Run `git status` first. If nothing is unsaved: `git switch launch-ready`, then `git pull --ff-only`.

## Next step
- [ ] Billy: connect Cloudflare Pages. Start at part 2 of `docs/GO_LIVE.md` (part 1 is done). Project name `tenzindawa`, branch `main`, build command empty, output directory `/`
- [ ] Billy: paste the address ending in `.pages.dev` into the chat

Then Claude Code:
- [ ] Run `python3 scripts/check_live.py [address]`
- [ ] Put the address in `url` in `data/site.js`, run `python3 scripts/build.py` and every check, ask Billy, push to `main`. This turns on share pictures, `sitemap.xml` and `robots.txt`
- [ ] Run the live check and ship-check again. Billy opens the site on a real phone and tests the link in LinkedIn's Post Inspector. Only then share it

## Half done
- **Content Repurposing page.** Finished and pushed on `content-repurposing-page`, not in `main`. Billy chose to launch without it. To add it: merge it into `launch-ready`, keep this version of `PROGRESS.md` (the two clash), run `build.py`, every check and the browser test, then ask Billy.
- **LinkedIn and resume.** Billy chose to launch without them. Their buttons stay hidden until `linkedin` and `resume` in `data/site.js` are filled in.
- **Interview practice.** Billy hasn't answered these yet:
  1. Claude Code wrote most of the code. What did you do?
  2. You blocked 46 of 47 attacks, but no real AI was tested. What does that number prove?
  3. A straight line beats your price model, 11.2% to 12.0%. Why keep the model?

## Good to know
- The home page leads with MCP, Fantasy Agent and Seller. Kaizen and Concert are in the smaller list below.
- Commits are credited to the GitHub account `tenznotin`, while the site links to `tenzintdawa134-gif`. Billy can decide if that matters.
- Other Claude Code chats sometimes use this folder too. Check the branch before editing.
- The site's own proof score is 6 of 10. Being online with a few real visitors would raise it most.
- The repo is public so recruiters can see the code. The five project repos are private, and the pages say so.
- `docs/PORTFOLIO_SHOWCASE.md` and `docs/INTERVIEW_NOTES.md` stay on Billy's computer. Git ignores them, so GitHub has no copy: back them up by hand.
- Two projects have product names the site doesn't use yet: Seller is "Sold From Home" and Concert Ticket Alerts is "FirstPing". The names show in their clips.
- Two Kaizen fixes the site mentions (raising a limit, private screen time) are built and tested, but not switched on in its real database.

## Not tested yet
- `_redirects` and `_headers` on the real Cloudflare site. Both were tested locally
- A real phone. Phone sizes were tested in Chrome on the Mac
- The scripts on a real Windows PC

## Later, if Billy wants
- [ ] Add the LinkedIn link: `linkedin` in `data/site.js`
- [ ] Add the resume: save it as `assets/resume/Tenzin-Dawa-Resume.pdf` (no phone number or home address), then fill in `resume` in `data/site.js`
- [ ] Put the MCP "Try to break it" demo online
- [ ] One real result: 30 days of Kaizen, or one real shop on MCP
- [ ] A two-minute narrated MCP video

## Session log
- **Dec 29, 2026:** updated this file for a new chat.
- **Dec 28, 2026:** picked Cloudflare Pages, and chose to launch without LinkedIn or a resume. Added the public email and GitHub link, and removed the stand-in PDF. Added `docs/GO_LIVE.md` and a check for the live site. The local preview now hides planning files the way Cloudflare will. Pushed, and merged into `main`.
- **Dec 27, 2026:** full check. Hid the stand-in resume, refreshed old numbers, clips and the skills list, added Fantasy Agent, one skills table, `showcase/` and `docs/EXPLAIN_IT.md`. The checks now notice an old skills list and a wrong headline number.
- **Dec 25, 2026:** checked the branch for private info and pushed it to GitHub.
- **Dec 24, 2026:** rebuilt for the job search. Numbers and demos updated, a real page per project, three requirements docs, "Try to break it", new look, privacy note, stricter safety settings, number check and browser test.
- **Dec 24, 2026:** made the project work on Windows too, added the two-computer guide.
- **Dec 23, 2026:** published four case studies and the Skills page. Added this file.
- **Dec 22, 2026:** quality pass: checks, safer drafts, contrast fixes, new public repo.
- **Dec 15, 2026:** home page polish.
- **Dec 10, 2026:** first version.
