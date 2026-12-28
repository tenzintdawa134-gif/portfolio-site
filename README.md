# Tenzin (Billy) Dawa: business analyst who builds with AI

I find a business problem, write down what "fixed" means, build it with AI, then test it until I know where it breaks. This is the code for my portfolio site. I'm looking for AI business analyst and applied AI roles.

![The site: a tricked AI gets stopped, then the skills table and a project page](showcase/demo/demo.gif)

*The AI in that replay is rigged to obey every attacker. The code around it still says no.*

## The projects

All prototypes, strongest proof first. None has real customers yet, so each number says what data it came from. Every project page also says what failed.

<!-- projects -->
| Project | What it does | One result | Data |
| --- | --- | --- | --- |
| [MCP AI Business Tool](mcp-ai-business-tool.html) | A drive-thru window for AI: lets assistants book and order directly from small businesses. | **46 of 47** attacks blocked | Made-up data |
| [Fantasy Agent](fantasy-agent.html) | Tells me who to pick up and who to start in fantasy basketball, then grades its own advice. | **+12.2** points a week per pickup, over a sensible manager | Real |
| [Seller](seller-business-plan.html) | From "can you sell my couch?" to a priced listing, with a person approving every step. | **12.0%** typical miss on price | Made-up data |
| [Kaizen](kaizen.html) | Level up a character with your friends. Doomscroll and you lose health. | **1,376** automatic tests in the project | Real |
| [Concert Ticket Alerts](concert-ticket-alerts.html) | Buzzes your phone before the presale, so you don't pay resale prices. | **94 of 94** sales by followed artists got a reminder in time | Made-up data |
| [Content Repurposing](content-repurposing.html) | Drop in a long video. It finds moments worth posting and cuts them into short captioned clips. You approve each one. | **18.1s** to write down 69 seconds of speech | Made-up data |
<!-- /projects -->

MCP, Seller and Kaizen each have a one-page requirements doc: who it's for, what it has to do, the test for each part, and what I left out.

## Skills, with proof

Tested means there's a result. Built means it runs, with no result yet. Nothing is live. The files are in private project folders, except the requirements, which are [here](data/requirements.js).

<!-- skills -->
| Skill | The number | Status | Proof |
| --- | --- | --- | --- |
| **AI business analysis** | | | |
| Requirements with a pass or fail test | 20 requirements across 3 projects: 10 met, 5 partly met, 3 not met, 2 not measured yet | tested | [MCP AI Business Tool: requirements](mcp-ai-business-tool-requirements.html), `data/requirements.js` |
| Business rules turned into tested requirements | Every rule and open question is a numbered row with its reason. Price edges like $74.99 and $75 are tests | tested | [Seller](seller-business-plan.html), `plan/decisions-log.md` |
| Human approval before anything is final | Approve and decline are used in a real browser at phone and desktop size on every check. Made-up shops only | tested | [MCP AI Business Tool](mcp-ai-business-tool.html), `aiface/owner.py` |
| Message triage and error analysis | The first rules missed 22 of 22 on new wording, which changed the design. Now 59 of 80 sent to a person, 19 offered one, 2 missed. Emergencies in new words are still often not recognised as such | tested | [MCP AI Business Tool](mcp-ai-business-tool.html), `aiface/triage.py` |
| A/B testing, standard and Bayesian | 3,000 simulated players, plan written before the run, honest result: no winner | tested | [Kaizen](kaizen.html), `lab/experiments/ab_framework.py` |
| Reinforcement learning (Q-learning, PPO), tested against a simple rule and turned down | Did not beat a hand-written rule: 54.6% against 55.3%, simulated | tested | [Kaizen](kaizen.html), `lab/ml/quest_env.py` |
| **Applied AI** | | | |
| Evals for an AI product | 113 cases for 8 shops, scored by what was saved | tested | [MCP AI Business Tool](mcp-ai-business-tool.html), `evals/runner.py` |
| Guardrails and red-teaming | 46 of 47 attacks blocked, 1 known gap | tested | [MCP AI Business Tool](mcp-ai-business-tool.html), `aiface/guardrails.py` |
| MCP server and agent tools | 113 of 113 scripted test conversations end with the right thing saved. No real AI scored yet | tested | [MCP AI Business Tool](mcp-ai-business-tool.html), `server.py` |
| Embedding search with a reranker | Right answer in the top three for 14 of 15 made-up questions, 0 of 15 with word rules | tested | [Seller](seller-business-plan.html), `rag/meaning.py` |
| Cost routing between models, by rules | Estimate only: router $25.83 against $28.47 per 1,000 chats. No paid run yet | built | [MCP AI Business Tool](mcp-ai-business-tool.html), `aiface/chat.py` |
| Speech, video and text pipeline | Writes down 69 seconds of made-up speech in 18.1 seconds, then makes each clip in about 2 to 3 seconds | tested | [Content Repurposing](content-repurposing.html), `pipeline.py` |
| Fair evaluation against a random baseline | Favorites are saved before the tool looks for its own. Accuracy is not known until 5 real videos | built | [Content Repurposing](content-repurposing.html), `evals/score.py` |
| **Data and machine learning** | | | |
| Backtesting without looking ahead | +12.2 points a week over a sensible manager on five past seasons | tested | [Fantasy Agent](fantasy-agent.html), `evals/streaming_backtest.py` |
| Confidence labels checked on held-back seasons | Strong weekly calls right 68.7%, the rest 57.2% | tested | [Fantasy Agent](fantasy-agent.html), `model/confidence.py` |
| Price prediction with explanations | 12.0% typical miss against 37.8% for a price list and 14.4% for XGBoost, 356 mock sales. A straight line ties it at 11.2% | tested | [Seller](seller-business-plan.html), `pricing/train_torch.py` |
| Entity matching across sources | Finds 98.5% of true pairs, exact names find 37.3%, on fake worlds it wasn't tuned on | tested | [Concert Ticket Alerts](concert-ticket-alerts.html), `pipeline/resolve/match_events.py` |
| Data quality checks | 99.4% of listings pass (964 of 970). The rest are set aside with a reason | tested | [Concert Ticket Alerts](concert-ticket-alerts.html), `pipeline/quality/checks.py` |
<!-- /skills -->

## Who did what

I decide what to build, write the rules, test it, and throw out what doesn't hold up. Claude Code writes most of the code, here and in the projects.

## How this site is made

Plain HTML, CSS and a little JavaScript. No framework and no tracking.

![Each project's results feed the site's data files, a script builds the pages, and checks run before they go online](showcase/architecture.png)

- **One source for every project.** [`data/projects.js`](data/projects.js) feeds the cards, and [`scripts/build.py`](scripts/build.py) turns it into one page per project that works without JavaScript.
- **Numbers can't go stale quietly.** [`scripts/check_numbers.py`](scripts/check_numbers.py) compares the site with each project's own results and fails if they differ.
- **It gets opened, not just checked.** [`scripts/verify_site.py`](scripts/verify_site.py) opens every page at phone and desktop size. Run with `--prove`, it plants seven bugs first to make sure it catches them.
- **Private things stay private.** [`scripts/check.py`](scripts/check.py) runs before every commit and looks for keys, phone numbers and pay figures.

How each number about the site was measured: [`showcase/metrics.md`](showcase/metrics.md). Why I chose what I chose, and what I got wrong: [`docs/DECISIONS.md`](docs/DECISIONS.md).

## Run it

```bash
python3 scripts/serve.py
```

Then open http://localhost:8000. On Windows, type `py` instead of `python3`. To change something, see [`docs/EDITING.md`](docs/EDITING.md).

The heading font is [Bricolage Grotesque](https://github.com/ateliertriay/bricolage), under the [SIL Open Font License](assets/fonts/OFL.txt).
