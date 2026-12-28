# Every number about this site, and how it was measured

Measured Dec 27, 2026 on Billy's Mac. The page count is from Dec 28. Nobody outside has used the site yet, so there are no visitor numbers. Numbers about the projects come from each project's own results and are labeled on the pages.

| What | Result | How | What it doesn't show |
| --- | --- | --- | --- |
| Pages checked in a real browser | 16 pages, phone and desktop size, 0 problems | `scripts/verify_site.py` | Whether a page looks good or makes sense |
| Planted bugs the browser test catches | 7 of 7 | the same script with `--prove` | Bugs nobody thought to plant |
| Planted mistakes the data checks catch | 4 of 4, after a fix. The first try caught 3 | by hand, in a copy: old skills list, stand-in resume, renamed skill, wrong headline number | Other kinds of mistakes |
| Home page on a slow phone | main content after 0.9 s, 137 KB downloaded | `showcase/capture.py`: Chrome slowed to 1.6 Mbit/s, 150 ms delay, processor 4x slower, middle of 3 runs, served from this computer | The real host, or a real phone |
| Requirements written up | 20 in 3 projects: 10 met, 5 partly, 3 not met, 2 not measured | counted from `data/requirements.js` by `scripts/build.py` | |
| Real visitors | 0 | the site isn't online | |

## Pictures

| File | Shows |
| --- | --- |
| `demo/demo.gif` | home page, one attack replayed, the skills table, a project page |
| `screenshots/1-home-phone.png` | the first screen on a phone |
| `screenshots/2-try-to-break-it-phone.png` | the attack replay. Recorded output from the MCP project, run again on Dec 27 with the same answers |
| `screenshots/3-skills-table.png` | the skills table |
| `architecture.png` | how a project's number reaches a page |
