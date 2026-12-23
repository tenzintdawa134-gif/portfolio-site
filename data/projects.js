/*
  ALL PROJECTS LIVE HERE.
  To add a project: copy one entry, change the fields, save. Its page appears at
  project.html?p=<slug>. Full walkthrough in README.md.

  status:
    "live"    = finished, has a demo or write-up, always shown
    "draft"   = in progress, only shown as SITE.showDrafts allows (data/site.js)
    "planned" = on deck, shown as a small unlinked card (no page)
  stage: the badge on a live page. "Prototype" until people can really use it,
  then delete the line and the badge says "Shipped".

  Any field left as null or "" shows up as a visible TODO box on the page,
  so you can see exactly what is missing. Never put a made-up number in "results".

  Every result needs data: "real", "mock" (made-up test data) or "simulated".
  It shows as a label next to the number. Numbers come from each project's
  showcase/metrics.md, so update them there first.
  demo can be a video file in assets/img/projects/<slug>/ or a YouTube/Loom embed.
  linksNote explains to visitors why a link is missing. Empty links are hidden from them.

  The 8-part page order (same every time):
    1. title + pitch   2. results   3. demo   4. problem
    5. what I built    6. process   7. learned + next   8. links
*/
window.PROJECTS = [
  {
    slug: "mcp-ai-business-tool",
    order: 1,
    status: "draft",
    stage: "Prototype",
    featured: true,

    // 1. Title + one-line pitch
    title: "MCP AI Business Tool",
    pitch: "A drive-thru window for AI: lets assistants book and order directly from small businesses.",
    proves: ["AI agents", "MCP", "Guardrails", "AI testing"],
    dataNote: "Working prototype on eight made-up shops. No real customers yet, and no live AI model has been scored yet.",

    // 2. Results: 1 to 3 real numbers from showcase/metrics.md
    results: [
      { value: "43 of 44", label: "attacks blocked", note: "The one gap is known: endless fake phone numbers. The fix is built, but switched off.", data: "mock" },
      { value: "113 of 113", label: "scripted conversations saved the right thing", note: "The steps are scripted, so this tests my server, not an AI.", data: "mock" },
      { value: "11 of 47", label: "messages sorted right in new wording", note: "It failed, so I changed the design. See below.", data: "mock" }
    ],

    // 3. Demo
    demo: {
      video: "assets/img/projects/mcp-ai-business-tool/demo.mp4",
      poster: "assets/img/projects/mcp-ai-business-tool/poster.webp",
      alt: "Screen recording: a customer asks a price and books a haircut, the owner approves it, then an attack is stopped",
      caption: "A question, a booking the owner approves, then an attack that gets stopped. 21 seconds, no sound. Simple rules stand in for the AI here."
    },

    // 4. The problem
    problem: "People are starting to ask AI assistants to find a barber and book the chair. But a small shop's website is made for human eyes, so the AI has to dig through pages and pop-ups. The shop needs a front door for AI, and the owner needs to stay in charge of what comes through it.",

    // 5. What I built
    built: {
      summary: "One server that gives any AI assistant a short menu of things it can do at a shop: check hours, book, move, cancel, order. Each shop is one file, with no new code. Bookings can wait for the owner's OK, and complaints and refunds always go to a person.",
      diagram: ["Customer's AI assistant", "My MCP server", "Safety checks", "Owner approves"],
      screenshots: [
        { src: "assets/img/projects/mcp-ai-business-tool/attack.webp", alt: "Demo page where an attack asking for free haircuts is stopped, with the reasons listed", caption: "Try to break it: the AI is played by an actor that obeys every attacker. The code around it still says no." },
        { src: "assets/img/projects/mcp-ai-business-tool/chat.webp", alt: "Chat booking a skin fade, with approve and decline buttons for the owner", caption: "Nothing is final until the owner says so." },
        { src: "assets/img/projects/mcp-ai-business-tool/triage.webp", alt: "Bar chart: word rules score high on familiar wording and near zero on new wording", caption: "My favorite chart, because it's the one that failed." }
      ]
    },

    // 6. My process: requirements, decisions, tradeoffs
    process: [
      { heading: "Requirement: judge what was saved, not what was said", body: "An AI can say \"you're booked!\" when nothing was booked. So every test looks in the shop's data afterwards. The tradeoff: it doesn't score tone or politeness." },
      { heading: "Decision: hard rules around the AI, not just instructions to it", body: "\"Never promise refunds\" can be talked around. Checks in code can't. The tradeoff: now and then a harmless reply gets thrown away." },
      { heading: "What failed: the message sorter", body: "My word rules got 62 of 64 test messages right. That looked too good, so I tried fresh wording, and they fell apart. More words wasn't the fix. Now anything the rules don't recognize is marked \"unsure\" and goes to the stronger AI model, never the cheap one." }
    ],

    // 7. What I learned and what's next
    learned: "If a score looks too good, test it on something it hasn't seen. And safety has a price: after that fix, sending easy questions to a cheap model saves only about 9% by my estimate, far less than I hoped.",
    next: "Score a real AI model on the same conversations, measure MCP against an AI browsing the shop's website, then run it with one real shop.",

    // 8. Links: leave url empty until it exists
    linksNote: "The code is private for now. Happy to walk you through any part of it.",
    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" }
    ]
  },

  {
    slug: "kaizen",
    order: 2,
    status: "draft",
    stage: "Prototype",
    featured: true,

    title: "Kaizen",
    pitch: "Level up a character with your friends. Doomscroll and you lose health.",
    proves: ["Product ownership", "A/B testing", "Full-stack app"],
    dataNote: "The app works in demo mode. There are no results from real players yet, so the experiments run on simulated ones.",

    results: [
      { value: "1,175", label: "automatic tests in the project", note: "330 of them check the database, many by trying to cheat.", data: "real" },
      { value: "36%", label: "of players about to quit get spotted", note: "A simple rule spots 22%. Half of the players it flags don't quit.", data: "simulated" },
      { value: "+6.7%", label: "check-ins from smarter notifications", note: "Good timing alone gives +5.6%, so I'd build that first.", data: "simulated" }
    ],

    demo: {
      video: "assets/img/projects/kaizen/demo.mp4",
      poster: "assets/img/projects/kaizen/poster.webp",
      portrait: true,
      alt: "Phone recording: logging steps and pages, ending the day, leveling up, and watching the night's fight",
      caption: "One day in Kaizen, on made-up demo data. 31 seconds, no sound."
    },

    problem: "Social apps are built to keep you scrolling, and good habits have nothing pulling you back. Kaizen makes real life the game: walking, reading and eating well earn XP, and scrolling past your own limits costs health.",

    built: {
      summary: "A web app where your day becomes a fight. Finished goals are your hero's moves, and time over a limit helps the enemy. iPhone Shortcuts report steps and app time. Friends can join in, but health is hidden by default and screen time only shows as over or under.",
      diagram: ["Do the habit", "Server scores the day", "Earn XP or lose health", "Night battle"],
      screenshots: [
        { src: "assets/img/projects/kaizen/battle.webp", portrait: true, alt: "Night battle between Your Scholar and the Autoplay Golem", caption: "The day's habits decide the night's battle." },
        { src: "assets/img/projects/kaizen/notifications.webp", alt: "Line chart of extra check-ins: learning gives 6.7 percent, usual hour alone gives 5.6 percent", caption: "Most of the gain is timing, not machine learning. Simulated players." }
      ]
    },

    process: [
      { heading: "Requirement: don't become one more thing to scroll", body: "Battles are decided overnight by the habits you finished. The target is under 5 minutes a day in the app. The tradeoff: less to do inside it, which is the point." },
      { heading: "Decision: the server hands out every reward", body: "Anything worked out on your phone can be faked. So players can't change their own XP, and paid extras only change looks. The tradeoff: your XP lands after midnight, not the second you finish." },
      { heading: "What failed: the fancy model", body: "I tested reinforcement learning to pick quest difficulty. It kept 54.6% of simulated players for 30 days. A simple hand-written rule kept 55.3%, close enough to be luck. The rule stayed." }
    ],

    learned: "Always race the clever version against the simple one. Twice here, simple was as good or nearly as good, and far easier to run.",
    next: "Weeks of real use, starting with me. The number that matters: less time in the limited apps after 30 days than in week one.",

    linksNote: "The code is private for now. Happy to walk you through any part of it.",
    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" }
    ]
  },

  {
    slug: "seller-business-plan",
    order: 3,
    status: "draft",
    stage: "Prototype",
    featured: true,

    title: "Seller",
    pitch: "From \"can you sell my couch?\" to a priced listing, with a person approving every step.",
    proves: ["Pricing model", "Explainable AI", "Human approval"],
    dataNote: "Prototype on made-up sales. No real clients, and nothing gets sent or posted.",

    results: [
      { value: "12.0%", label: "typical miss on price", note: "A plain price list misses by 37.8%.", data: "mock" },
      { value: "81%", label: "of seller emails labeled right, first try", note: "Only 16 emails, so a small test. It caught all 4 hot leads. An earlier round missed 1 of 6.", data: "mock" },
      { value: "0 of 16", label: "groups priced unfairly high or low", note: "Checked by category, brand level and neighborhood. Small groups, so it only catches big gaps.", data: "mock" }
    ],

    demo: {
      video: "assets/img/projects/seller-business-plan/demo.mp4",
      poster: "assets/img/projects/seller-business-plan/poster.webp",
      portrait: true,
      alt: "Recording: describing a used sofa and getting a price range with the reasons behind it",
      caption: "Describe a sofa, get a price range and the reasons. 15 seconds, no sound."
    },

    problem: "Selling other people's things for a cut sounds easy. Then come the hours of sorting emails, guessing prices and writing listings. Guess too high and it sits. Guess too low and you owe someone an apology.",

    built: {
      summary: "A set of tools that drafts the boring parts. It sorts the email and drafts a reply, finds the items in a photo, suggests a price range with reasons, and writes a listing for each site. A person approves every step.",
      diagram: ["Email or photo", "Sort + identify", "Price range + reasons", "Person approves"],
      screenshots: [
        { src: "assets/img/projects/seller-business-plan/estimator.webp", portrait: true, alt: "Estimator showing 95 to 121 dollars for a used sofa and what moved the price", caption: "Every price comes with its reasons." },
        { src: "assets/img/projects/seller-business-plan/price-error.webp", alt: "Bar chart of typical miss: PyTorch 12.0 percent, XGBoost 14.4 percent, plain price list 37.8 percent", caption: "Scored on the 356 newest made-up sales, which the model hadn't seen." }
      ]
    },

    process: [
      { heading: "Requirement: show a range, not one magic number", body: "One exact price looks surer than the model is. So the page shows a range as wide as its typical miss, and says that only about half of the made-up sales landed inside it." },
      { heading: "Decision: written rules before AI for emails", body: "Rules are free and never invent a policy. Anything they don't recognize goes to a person. The tradeoff: some easy emails do too." },
      { heading: "What failed: the smart discount schedule", body: "I let a model learn when to drop prices. It scored 0.679 against 0.694 for the plain rule of 10% off each week. In simulation it needed about 500 items just to catch up, far more than one person sells in a season. The plain rule stayed." }
    ],

    learned: "A good model isn't the same as a good business decision. If learning costs more items than you'll ever sell, the simple rule wins.",
    next: "Swap the made-up sales for real ones and track what a business cares about: items sold, days to sell, and price against the estimate.",

    linksNote: "The code is private for now. Happy to walk you through any part of it.",
    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" }
    ]
  },

  {
    slug: "concert-ticket-alerts",
    order: 4,
    status: "draft",
    stage: "Prototype",
    featured: true,

    title: "Concert Ticket Alerts",
    pitch: "Buzzes your phone before the presale, so you don't pay resale prices.",
    proves: ["Data pipelines", "Data quality", "Alerts"],
    dataNote: "Built and tested on made-up artists and shows. It hasn't sent a real alert yet.",

    results: [
      { value: "0 of 12", label: "sales missed for followed artists", note: "Two weeks of made-up ticket news.", data: "mock" },
      { value: "98.5%", label: "of duplicate listings matched", note: "Matching exact names finds 37.3%. One wrong match in five test sets.", data: "mock" },
      { value: "99.4%", label: "of listings passed the quality check", note: "964 of 970. The rest are set aside with a reason.", data: "mock" }
    ],

    demo: {
      video: "assets/img/projects/concert-ticket-alerts/demo.mp4",
      poster: "assets/img/projects/concert-ticket-alerts/poster.webp",
      alt: "Screen recording: two messy listings matched into one show, news sorted by urgency, and a plain-English request",
      caption: "Two messy listings become one show, then the news gets sorted. 24 seconds, no sound."
    },

    problem: "Good tickets go in the first minutes of a presale, and presale times are scattered across sites. Miss one and you pay resale prices. Get pinged about everything and you mute the app, then miss it anyway.",

    built: {
      summary: "A pipeline that collects listings, works out which ones are the same show, and decides if the news is worth a buzz, a daily digest, or nothing. It only sends alerts. It never buys tickets.",
      diagram: ["Ticket listings", "Clean + match", "Worth a buzz?", "Alert your phone"],
      screenshots: [
        { src: "assets/img/projects/concert-ticket-alerts/same-show.webp", alt: "Two listings with different spellings and times matched into one show record", caption: "\"TD aGrden\" and \"TD Garden\" are the same night out." },
        { src: "assets/img/projects/concert-ticket-alerts/push.webp", alt: "Tool that decides whether presale news should be pushed now, with the reason", caption: "Every alert can explain itself." }
      ]
    },

    process: [
      { heading: "Requirement: never miss a followed artist", body: "One rule sits above all the scoring: a sale reminder for an artist you follow, near you, always goes out. No score or daily limit can hide it." },
      { heading: "Decision: rules you can read, not a model you can't", body: "What gets a buzz lives in one small file of rules anyone can check. The tradeoff: it starts from a guess about taste and needs real labels to tune." },
      { heading: "What failed: a claim that was too good", body: "The write-up said matching made no mistakes. It had made one: 99.95% had been rounded up to 100%. Now code writes the metrics page, so nobody types a number by hand." }
    ],

    learned: "Most of the work is messy data, not alerts. Keep the raw copy, set bad rows aside with a reason, and be careful with rounding.",
    next: "Connect real ticket data, starting with one user: me. Then count real presales caught and missed.",

    linksNote: "The code is private for now. Happy to walk you through any part of it.",
    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" }
    ]
  },

  // ON DECK: these show as small unlinked cards. Flip status to "draft" or "live"
  // and fill in the same fields as above when you start building.
  {
    slug: "data-science-projects",
    order: 5,
    status: "planned",
    featured: true,
    title: "Data Science Projects",
    pitch: "Pitt MS school projects, expanded with real data.",
    proves: ["ML", "SQL", "Analysis", "Modeling"],
    when: "Expanding after the master's"
  },
  {
    slug: "swim-booking-site",
    order: 6,
    status: "planned",
    featured: false,
    title: "Swim Booking Site",
    pitch: "Clients schedule private swim lessons online.",
    proves: ["Real client", "Booking + payments", "First live MCP business"],
    when: "Later"
  },
  {
    slug: "content-creation-agent",
    order: 7,
    status: "planned",
    featured: false,
    title: "Content Creation Agent",
    pitch: "Analyzes my content and trends, writes hooks, and pitches daily ideas.",
    proves: ["Multi-step agents", "Live data", "ML prediction"],
    when: "Later"
  }
];
