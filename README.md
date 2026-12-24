# Tenzin (Billy) Dawa: business analyst who builds with AI

This is the code for my portfolio site. I find a business problem, write down what "fixed" means, build it with AI, then test it until I know where it breaks.

![A booking assistant refusing a free haircut](assets/img/projects/mcp-ai-business-tool/attack.webp)

*In this test the AI is rigged to obey every attacker. The code around it still says no.*

## The projects

All four are prototypes. None has real customers yet, and the numbers below come from made-up test data unless marked.

| Project | What it does | One result | What failed |
| --- | --- | --- | --- |
| MCP AI Business Tool | Lets AI assistants book and order from small shops, with the owner approving | 46 of 47 attacks blocked | My first message sorter missed all 22 people who needed help, once the wording was new |
| Seller | Prices items and sorts emails for a one-person resale business | 12.0% typical price miss, against 37.8% for a price list | A straight-line model does just as well (11.2%) |
| Kaizen | A game that rewards you for scrolling less | 1,375 automatic tests (real) | Reinforcement learning didn't beat a simple rule on simulated players |
| Concert Ticket Alerts | Spots the same show on different sites and reminds you before the sale | 94 of 94 reminders in time | It hasn't sent a real alert yet |

MCP, Seller and Kaizen each have a one-page requirements doc: who it's for, what it has to do, the test for each part, and what I left out. The project code is private. The pages here have the demos and the decisions.

## Who did what

I decide what to build, write the rules, test it, and throw out what doesn't hold up. Claude Code writes most of the code, here and in the projects.

## How this site is made

Plain HTML, CSS and a little JavaScript. No framework and no tracking.

- **One source for every project.** [`data/projects.js`](data/projects.js) feeds the cards, and [`scripts/build.py`](scripts/build.py) turns it into one page per project that works without JavaScript.
- **Numbers can't go stale quietly.** [`scripts/check_numbers.py`](scripts/check_numbers.py) compares the site with each project's own results and fails if they differ.
- **It gets opened, not just checked.** [`scripts/verify_site.py`](scripts/verify_site.py) opens every page at phone and desktop size. Run with `--prove`, it plants seven bugs first to make sure it catches them.
- **Private things stay private.** [`scripts/check.py`](scripts/check.py) runs before every commit and looks for keys, phone numbers and pay figures.

## Run it

```bash
python3 scripts/serve.py
```

Then open http://localhost:8000. On Windows, type `py` instead of `python3`. To change something, see [`docs/EDITING.md`](docs/EDITING.md).

The heading font is [Bricolage Grotesque](https://github.com/ateliertriay/bricolage), under the [SIL Open Font License](assets/fonts/OFL.txt).
