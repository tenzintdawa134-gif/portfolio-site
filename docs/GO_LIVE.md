# Put the site online with Cloudflare Pages

Checked against Cloudflare's own guides on Dec 28, 2026. Free, no card needed. If a button has a different name, stop and ask Claude Code.

Do the parts in order. Cloudflare publishes whatever is on `main`, and until part 1 is done that's an old version of the site.

## 1. Before Cloudflare

- [ ] Billy: give Claude Code your public email (GitHub is in)
- [ ] Claude Code: add them, run `python3 scripts/check.py --launch` until it says 0 to fix, then run the browser test
- [ ] Billy: say yes to the push and the merge into `main`

## 2. Your Cloudflare account

- [ ] Go to `dash.cloudflare.com` and sign up with email and a password
- [ ] Open the email from Cloudflare and click the link to confirm your address
- [ ] In your profile settings, turn on two-factor login

## 3. Connect the site

- [ ] In the left menu, open **Workers & Pages**
- [ ] Click **Create application**, if you see it
- [ ] At the bottom of the page, click **Get started** or **Continue to Pages**. The big buttons above it are for Workers, a different product
- [ ] Click **Import an existing Git repository**, then **GitHub**
- [ ] Sign in to GitHub if it asks. When it asks which repositories, choose **Only select repositories** and pick `portfolio-site`. Your private projects stay out of it
- [ ] Pick `portfolio-site`, then click **Begin setup**
- [ ] Fill in the form:

| Box | What to put |
| --- | --- |
| Project name | `tenzindawa`. This becomes your address and **can't be changed later** |
| Production branch | `main` |
| Framework preset | None |
| Build command | leave empty |
| Build output directory | `/` |
| Root directory, environment variables | leave alone |

- [ ] Click **Save and Deploy**, wait for it to finish, then click **Continue to project**
- [ ] Copy the address that ends in `.pages.dev`. If someone already has the name, Cloudflare may add extra letters

## 4. Send the address to Claude Code

Paste: `The site is at [address]. Finish docs/GO_LIVE.md.` Claude Code then:

- [ ] Runs `python3 scripts/check_live.py [address]`: every page loads and matches, planning files don't open, safety settings are on
- [ ] Puts the address in `url` in `data/site.js` and runs `python3 scripts/build.py`. This turns on share pictures
- [ ] Runs every check, asks Billy, pushes, then runs the live check again

## 5. Before you send the link to anyone

- [ ] Open the site on your real phone. Tap "Try to break my AI" and the email button
- [ ] Paste the address into LinkedIn's Post Inspector (`linkedin.com/post-inspector`) and look at the picture
- [ ] Claude Code: run ship-check on the live address

## Good to know

- **LinkedIn can come later.** The button stays hidden until you send the link.
- **The resume can come later.** The site launches without it and hides the resume buttons. When you have a PDF with no phone number or home address, save it as `assets/resume/Tenzin-Dawa-Resume.pdf` and tell Claude Code.
- **Leave Web Analytics off.** The site's safety settings would block it, and the privacy page says there's no tracking.
- **Every branch you push gets its own public link.** Search engines are told to skip those, but anyone with the link can open one. To stop them: the project > **Settings** > **Build** > **Branch control**, then choose **None** for previews.
- After setup, each push to `main` updates the site by itself.
- To take the site down: the project > **Settings** > **General** > **Delete project**. The code on GitHub stays.
