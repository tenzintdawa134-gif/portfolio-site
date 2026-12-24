# Using two computers (Mac and Windows PC)

GitHub is the middleman. **Push** sends your work up. **Pull** brings it down.
The one rule: push before you leave a computer, pull when you sit down at the other.

This repo is public, so nothing private goes in it, this file included.

## Every time you switch

**Leaving a computer.** Tell Claude Code:

```
I'm switching computers. Update PROGRESS.md, commit, and push.
```

Wait until it says the push worked.

**Arriving at the other one.** Open the `portfolio-site` folder in Claude Code and say:

```
I just switched computers. Pull the latest, read PROGRESS.md, and tell me the next step.
```

By hand it is `git pull --ff-only`, the same on both. That command only moves forward. If the two computers disagree, it stops and changes nothing.

**If you forgot to push:** don't force anything. Go back to the first computer and push. If you already made changes on both, tell Claude Code: "I changed things on both computers. Don't force anything, show me the differences."

## Windows setup (once)

Use **Command Prompt**: press the Windows key, type `cmd`, press Enter. Run one line at a time and wait for each to finish.

### 1. Install the tools

| Tool | Why | Official page |
| --- | --- | --- |
| Git for Windows | saves and syncs your work | https://git-scm.com/downloads/win |
| GitHub CLI | signs you in to GitHub | https://cli.github.com |
| Python | runs the preview and the check | https://www.python.org/downloads/ |
| Node.js LTS | lets the check read the data files | https://nodejs.org/en/download |
| Claude Code (desktop app) | your coding partner | https://claude.com/download |

Click through the installers with the default choices, or use these commands (Claude Code comes from the link):

```bat
winget install --id Git.Git -e --source winget
```
```bat
winget install --id GitHub.cli -e --source winget
```
```bat
winget install 9NQ7512CXL7T -e --accept-package-agreements --disable-interactivity
```
```bat
winget install --id OpenJS.NodeJS.LTS -e --source winget
```

**Close Command Prompt and open a new one**, so it finds the new tools. Then:

```bat
py install 3.13
```

Check them. Each should print a version number:

```bat
git --version
```
```bat
gh --version
```
```bat
py --version
```
```bat
node --version
```

The Mac has Git 2.50, Python 3.13 and Node 26. Newer is fine.

### 2. Sign in to GitHub

```bat
gh auth login
```

Pick GitHub.com, HTTPS, Yes, then "Login with a web browser".

### 3. Get the project

Keep it out of OneDrive, which can fight with Git.

```bat
mkdir "%USERPROFILE%\Projects"
```
```bat
cd /d "%USERPROFILE%\Projects"
```
```bat
git clone https://github.com/tenzintdawa134-gif/portfolio-site.git
```
```bat
cd portfolio-site
```

If `mkdir` says the folder already exists, that's fine.

### 4. Settings for this computer

Turn on the check that runs before every commit:

```bat
git config core.hooksPath scripts/hooks
```

Put your name on your commits:

```bat
git config user.name "Tenzin Dawa"
```

Use the same private GitHub address as the Mac. This prints it. It should end in `users.noreply.github.com`:

```bat
git log -1 --author="Tenzin Dawa" --format=%ae
```

Copy what it printed in place of PASTE-IT-HERE:

```bat
git config user.email "PASTE-IT-HERE"
```

### 5. Files that aren't on GitHub

There are no passwords, keys or databases in this project. The only file is `docs/PORTFOLIO_SHOWCASE.md`, Billy's own notes, and the site works without it. To have it on the PC, copy it with a USB stick into `%USERPROFILE%\Projects\portfolio-site\docs`. Git ignores it on both computers.

### 6. Start it

```bat
py scripts\check.py
```

You should see `All checks passed.`

```bat
py scripts\serve.py
```

You should see `Preview: http://localhost:8000`. Open that address in your browser. The home page says "I find the business problem, then build the AI that fixes it." Press `Ctrl + C` to stop. If Windows Firewall asks, you can click Cancel: only your own computer needs to connect.

## Same thing, two spellings

| Job | Mac | Windows |
| --- | --- | --- |
| Preview | `python3 scripts/serve.py` | `py scripts\serve.py` |
| Check | `python3 scripts/check.py` | `py scripts\check.py` |
| Refresh the skills page | `python3 scripts/sync_skills.py` | `py scripts\sync_skills.py` |

Refreshing skills needs the MCP, Kaizen, Concert and Seller project folders next to this one. If one is missing, it stops and changes nothing.

## If something goes wrong

- **"Commit stopped: Python 3 wasn't found":** do the Python steps in part 1, then open a new window.
- **Every file shows as changed:** don't commit. Ask Claude Code to look at the line endings (`.gitattributes` should prevent this).
- **The pull fails:** nothing is lost. Ask Claude Code what's different, and never force it.
