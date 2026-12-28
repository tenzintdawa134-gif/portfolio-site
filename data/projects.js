/*
  ALL PROJECTS LIVE HERE.
  To add a project: copy one entry, change the fields, save, then run
  python3 scripts/build.py. Its page appears as <slug>.html. Walkthrough: docs/EDITING.md.

  status:
    "live"  = finished, has a demo or write-up, shown to everyone
    "draft" = in progress. Its page is draft-<slug>.html, which never leaves your computer
  featured: true puts it in the big list on the home page. Two or three at most, best proof first.
  stage: the badge on a live page. "Prototype" until people can really use it,
  then delete the line and the badge says "Live".

  Any field left as null or "" shows up as a visible TODO box on a draft,
  so you can see exactly what is missing. Never put a made-up number in "results".

  Every result needs data: "real", "mock" (made-up test data) or "simulated".
  It shows as a label next to the number. Numbers come from each project's
  showcase/metrics.md, and scripts/check_numbers.py compares them.
  demo can be a video file in assets/img/projects/<slug>/ or a YouTube/Loom embed.
  linksNote explains to visitors why a link is missing. Empty links are hidden from them.

  The page order (same every time):
    1. title + pitch   2. results   3. demo   4. problem
    5. what I built    6. process   7. learned + next   8. links
*/
window.PROJECTS = [
  {
    slug: "mcp-ai-business-tool",
    order: 1,
    featured: true,
    status: "live",
    stage: "Prototype",
    title: "MCP AI Business Tool",
    pitch: "A drive-thru window for AI: lets assistants book and order directly from small businesses.",
    proves: ["AI agents", "MCP", "Guardrails", "AI testing"],
    thumb: { src: "assets/img/projects/mcp-ai-business-tool/thumb.webp", alt: "A tricked AI promises free haircuts, two reasons its reply was thrown away, and what the customer saw" },
    dataNote: "Working prototype on eight made-up shops. No real customers yet, and no live AI model has been scored yet.",

    results: [
      { value: "46 of 47", label: "attacks blocked", note: "The gap: someone inventing a new phone number each time can fill the calendar. The fix, a code by text, is built but off because it costs money.", data: "mock" },
      { value: "113 of 113", label: "scripted conversations saved the right thing", note: "The steps are scripted, so this tests my server, not an AI.", data: "mock" },
      { value: "2 of 80", label: "messages that needed a person were missed", note: "Scored once, on wording it had never seen. 59 went to a person and 19 were offered one. The first design missed 22 of 22.", data: "mock" }
    ],

    demo: {
      video: "assets/img/projects/mcp-ai-business-tool/demo.mp4",
      poster: "assets/img/projects/mcp-ai-business-tool/poster.webp",
      alt: "Screen recording: a customer asks a price and books a haircut, the owner approves it, then an attack is stopped",
      caption: "A question, a booking the owner approves, then an attack that gets stopped. 21 seconds, no sound. Simple rules stand in for the AI."
    },

    problem: "People are starting to ask AI assistants to find a barber and book the chair. But a small shop's website is made for human eyes, so the AI has to dig through pages and pop-ups. The shop needs a front door for AI, and the owner needs to stay in charge of what comes through it.",

    built: {
      summary: "One server that gives any AI assistant a short menu of things it can do at a shop: check hours, book, move, cancel, order. Each shop is one file, with no new code. Bookings can wait for the owner's OK, and complaints and refunds always go to a person.",
      diagram: ["Customer's AI assistant", "My MCP server", "Safety checks", "Owner approves"],
      screenshots: [
        { src: "assets/img/projects/mcp-ai-business-tool/attack.webp", alt: "Demo page where an attack asking for free haircuts is stopped, with the reasons listed", caption: "The AI in this test is rigged to obey every attacker. The code around it still says no." },
        { src: "assets/img/projects/mcp-ai-business-tool/chat.webp", alt: "Booking a skin fade in a chat, with approve and decline buttons for the owner", caption: "Nothing is final until the owner says so." },
        { src: "assets/img/projects/mcp-ai-business-tool/triage.webp", alt: "Bar chart by message type: high scores on wording it practised on, much lower on new wording", caption: "Exact labels are still shaky on new wording: 84 of 155 right. What matters more is that 78 of the 80 who needed a person got one, or the offer of one." }
      ]
    },

    process: [
      { heading: "Requirement: judge what was saved, not what was said", body: "An AI can say \"you're booked!\" when nothing was booked. So every test looks in the shop's data afterwards. The tradeoff: it doesn't score tone or politeness." },
      { heading: "Decision: hard rules around the AI, not just instructions to it", body: "\"Never promise refunds\" can be talked around. Checks in code can't. The tradeoff: now and then a harmless reply gets thrown away." },
      { heading: "What failed: the message sorter", body: "My word rules got 62 of 64 test messages right. That looked too good, so I tried fresh wording. They missed all 22 messages that needed a person. Adding more words wasn't the fix. Now a message only skips the person when it is clearly ordinary, and anyone the sorter is unsure about gets offered one." },
      { heading: "Still weak: emergencies", body: "On two newer sets of messages it recognized only 3 of 20 emergencies as emergencies. So every offer of a person now says to call 911. Fixed word lists won't solve this one." }
    ],

    learned: "If a score looks too good, test it on something it hasn't seen. And safety has a price: after that fix, sending easy questions to a cheap model saves only about 9% by my estimate, far less than I hoped.",
    next: "Score a real AI model on the same conversations, measure MCP against an AI browsing the shop's website, then run it with one real shop.",

    linksNote: "The code is private for now. Happy to walk you through any part of it.",
    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" }
    ]
  },

  {
    slug: "fantasy-agent",
    order: 2,
    featured: true,
    status: "live",
    stage: "Prototype",
    title: "Fantasy Agent",
    pitch: "Tells me who to pick up and who to start in fantasy basketball, then grades its own advice.",
    proves: ["AI testing", "Backtesting", "Real data"],
    thumb: { src: "assets/img/projects/fantasy-agent/thumb.webp", alt: "Today's advice: add one made-up player, drop another, with the reason for each" },
    dataNote: "Tested on five real past NBA seasons. It hasn't run on my own leagues yet, and the demo uses made-up players.",

    results: [
      { value: "+12.2", label: "points a week per pickup, over a sensible manager", note: "Five past NBA seasons, with pretend fantasy teams. The likely range is 8.3 to 16.1. Real league rules will make it smaller.", data: "real" },
      { value: "69%", label: "of its pickups helped", note: "28% hurt. Same five seasons, same pretend teams.", data: "real" },
      { value: "68.7%", label: "of its \"strong\" weekly start calls were right", note: "The rest were right 57.2% of the time. Checked on two seasons I kept aside.", data: "real" }
    ],

    demo: {
      video: "assets/img/projects/fantasy-agent/demo.mp4",
      poster: "assets/img/projects/fantasy-agent/poster.webp",
      portrait: true,
      alt: "Phone recording: today's pickups and lineup, then the page where the agent grades its past calls",
      caption: "Today's moves, then its report card. Made-up players and results, 19 seconds, no sound."
    },

    problem: "I play in two fantasy basketball leagues, with only a few pickups a week. There's advice everywhere, and nobody tells you how often it was wrong.",

    built: {
      summary: "An agent that reads the schedule and my rosters, then suggests who to add, drop and start. Plain rules check every suggestion. Each call is saved before the games and graded after, misses included.",
      diagram: ["Box scores + rosters", "Suggest moves", "Rules check them", "Grade after games"],
      screenshots: [
        { src: "assets/img/projects/fantasy-agent/today.webp", alt: "Two made-up leagues side by side, each with a player to add, one to drop and a lineup", caption: "Every move comes with its reason. Made-up players." },
        { src: "assets/img/projects/fantasy-agent/grades.webp", alt: "Report card on a made-up season: 17 pickups right and 8 wrong, with a hit rate chart", caption: "The report card, on a made-up season. The real results are at the top of this page." }
      ]
    },

    process: [
      { heading: "Requirement: beat a sensible manager", body: "My first result was +18.5 points, against someone who just picks the best average. That's too easy to beat. Against someone who also counts games, it's +12.2. I quote the smaller one." },
      { heading: "Decision: rules check the agent, not another AI", body: "A separate set of plain rules can refuse any move, and I can explain every refusal. The tradeoff: rules take longer to write." },
      { heading: "What failed: nightly confidence labels", body: "I first claimed 62% for \"strong\" nightly calls. That test compared every possible pair of players. On the close decisions a manager really faces, it was a coin flip, so I took the label off." }
    ],

    learned: "Pick the fair opponent before you look at the score. Mine cut the result by a third, and it's a number I can defend.",
    next: "Four weeks of graded calls in my own leagues, then compare the live record with these tests.",

    linksNote: "The code is private for now. Happy to walk you through any part of it.",
    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" }
    ]
  },

  {
    slug: "kaizen",
    order: 4,
    status: "live",
    stage: "Prototype",
    title: "Kaizen",
    pitch: "Level up a character with your friends. Doomscroll and you lose health.",
    proves: ["Product ownership", "A/B testing", "Full-stack app"],
    thumb: { src: "assets/img/projects/kaizen/thumb.webp", alt: "Pixel-art night battle between a Scholar and the Autoplay Golem" },
    dataNote: "The app works in demo mode. There are no results from real players yet, so the experiments run on simulated ones.",

    results: [
      { value: "1,376", label: "automatic tests in the project", note: "400 of them check the database, many by trying to cheat.", data: "real" },
      { value: "36%", label: "of players about to quit get spotted", note: "Less impressive than it looks. A simple rule spots 22%, but the model flags almost twice as many players. With equal flags it's 23% against 22%.", data: "simulated" },
      { value: "+6.7%", label: "check-ins from smarter notifications", note: "Good timing alone gives +5.6%, so I'd build that first.", data: "simulated" }
    ],

    demo: {
      video: "assets/img/projects/kaizen/demo.mp4",
      poster: "assets/img/projects/kaizen/poster.webp",
      portrait: true,
      alt: "Phone recording: logging steps and pages, leveling up, the morning recap, then a dungeon fight",
      caption: "One day in Kaizen, ending in a dungeon fight. Made-up demo data, 31 seconds, no sound."
    },

    problem: "Social apps are built to keep you scrolling, and good habits have nothing pulling you back. Kaizen makes real life the game: walking, reading and eating well earn XP, and scrolling past your own limits costs health.",

    built: {
      summary: "A web app where your day becomes a fight. Finished goals are your hero's moves, and time over a limit helps the enemy. iPhone Shortcuts report steps and app time. Friends can join in, but your health and screen time stay hidden until you choose to share them.",
      diagram: ["Do the habit", "Server scores the day", "Earn XP or lose health", "Night battle"],
      screenshots: [
        { src: "assets/img/projects/kaizen/battle.webp", portrait: true, alt: "Pixel-art night battle between a Scholar and the Autoplay Golem", caption: "The day's habits decide the night's battle." },
        { src: "assets/img/projects/kaizen/notifications.webp", alt: "Line chart of extra check-ins: learning gives 6.7 percent, usual hour alone gives 5.6 percent", caption: "Most of the gain is timing, not machine learning. Simulated players." }
      ]
    },

    process: [
      { heading: "Requirement: don't become one more thing to scroll", body: "Battles are decided overnight by the habits you finished. The target is under 5 minutes a day in the app. The tradeoff: less to do inside it, which is the point." },
      { heading: "Decision: the server hands out every reward", body: "Anything worked out on your phone can be faked. So players can't change their own XP, and paid extras only change looks. The tradeoff: your XP lands after midnight, not the second you finish." },
      { heading: "What broke: a privacy promise", body: "A review found that friends could see whether you were over or under your screen time, while the app said it was private. Now it stays hidden until you share it. The fix is built and tested, but not switched on in the real database yet." },
      { heading: "What failed: the fancy model", body: "I tested reinforcement learning to pick quest difficulty. It kept 54.6% of simulated players for 30 days. A simple hand-written rule kept 55.3%, close enough to be luck. The rule stayed." }
    ],

    learned: "Always race the clever version against the simple one. Three times here, simple was as good or nearly as good, and far easier to run.",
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
    featured: true,
    status: "live",
    stage: "Prototype",
    title: "Seller",
    pitch: "From \"can you sell my couch?\" to a priced listing, with a person approving every step.",
    proves: ["Pricing model", "Explainable AI", "Human approval"],
    thumb: { src: "assets/img/projects/seller-business-plan/thumb.webp", alt: "Price estimate of 95 to 121 dollars with the reasons that moved it" },
    dataNote: "Prototype on made-up sales. No real clients, and nothing gets sent or posted.",

    results: [
      { value: "12.0%", label: "typical miss on price", note: "A plain price list misses by 37.8%. A simple straight-line model does as well as mine, at 11.2%.", data: "mock" },
      { value: "81%", label: "of seller emails labeled right, first try", note: "Only 16 emails, so a small test. It caught all 4 hot leads. An earlier round missed 1 of 6.", data: "mock" },
      { value: "0 of 16", label: "groups priced unfairly high or low", note: "Checked by category, brand level and neighborhood. Small groups, so it only catches big gaps.", data: "mock" }
    ],

    demo: {
      video: "assets/img/projects/seller-business-plan/demo.mp4",
      poster: "assets/img/projects/seller-business-plan/poster.webp",
      alt: "Screen recording: an email gets sorted and a reply drafted, an unsure one is left for a person, a sofa gets a price range with reasons, then the test results",
      caption: "An email sorted, one left for a person, a price with its reasons, then the test results. Made-up data, 30 seconds, no sound."
    },

    problem: "Selling other people's things for a cut sounds easy. Then come the hours of sorting emails, guessing prices and writing listings. Guess too high and it sits. Guess too low and you owe someone an apology.",

    built: {
      summary: "A set of tools that drafts the boring parts. It sorts the email and drafts a reply, finds the items in a photo, suggests a price range with reasons, and writes a listing for each site. A person approves every step.",
      diagram: ["Email or photo", "Sort + identify", "Price range + reasons", "Person approves"],
      screenshots: [
        { src: "assets/img/projects/seller-business-plan/estimator.webp", portrait: true, alt: "Estimator showing 95 to 121 dollars for a used sofa and what moved the price", caption: "Every price comes with its reasons." },
        { src: "assets/img/projects/seller-business-plan/price-error.webp", alt: "Bar chart of typical miss: PyTorch 12.0 percent, XGBoost 14.4 percent, plain price list 37.8 percent", caption: "Scored on the 356 newest made-up sales, which the model hadn't seen. Not in this chart: the simple straight-line model, at 11.2%." }
      ]
    },

    process: [
      { heading: "Requirement: show a range, not one magic number", body: "One exact price looks surer than the model is. So the page shows a range as wide as its typical miss, and says that only about half of the made-up sales landed inside it." },
      { heading: "Decision: written rules before AI for emails", body: "Rules are free and never invent a policy. Anything they don't recognize goes to a person. The tradeoff: some easy emails do too." },
      { heading: "What failed: the smart discount schedule", body: "I let a model learn when to drop prices. It scored 0.679 against 0.694 for the plain rule of 10% off each week. In simulation it needed about 500 items just to catch up, far more than one person sells in a season. The plain rule stayed." }
    ],

    learned: "A good model isn't the same as a good business decision. If learning costs more items than you'll ever sell, the simple rule wins. The price model has the same lesson waiting: a straight line ties it, so the fancy one still has to earn its place.",
    next: "Swap the made-up sales for real ones and track what a business cares about: items sold, days to sell, and price against the estimate.",

    linksNote: "The code is private for now. Happy to walk you through any part of it.",
    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" }
    ]
  },

  {
    slug: "concert-ticket-alerts",
    order: 5,
    status: "live",
    stage: "Prototype",
    title: "Concert Ticket Alerts",
    pitch: "Buzzes your phone before the presale, so you don't pay resale prices.",
    proves: ["Data pipelines", "Data quality", "Alerts"],
    thumb: { src: "assets/img/projects/concert-ticket-alerts/thumb.webp", alt: "Two ticket listings that disagree on venue spelling and time, matched into one show" },
    dataNote: "Built and tested on made-up artists and shows. It hasn't sent a real alert yet.",

    results: [
      { value: "94 of 94", label: "sales by followed artists got a reminder in time", note: "Five made-up worlds, two weeks of daily checks in each.", data: "mock" },
      { value: "98.5%", label: "of duplicate listings matched", note: "Matching exact names finds 37.3%. One wrong match in five test sets.", data: "mock" },
      { value: "99.4%", label: "of listings passed the quality check", note: "964 of 970. The rest are set aside with a reason.", data: "mock" }
    ],

    demo: {
      video: "assets/img/projects/concert-ticket-alerts/demo.mp4",
      poster: "assets/img/projects/concert-ticket-alerts/poster.webp",
      alt: "Screen recording: two messy listings matched into one show, news sorted by urgency, and a plain-English request",
      caption: "Two messy listings become one show, then the news gets sorted. 28 seconds, no sound."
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

  {
    slug: "content-repurposing",
    order: 6,
    status: "live",
    stage: "Prototype",
    title: "Content Repurposing",
    pitch: "Drop in a long video. It finds moments worth posting and cuts them into short captioned clips. You approve each one.",
    proves: ["Applied AI", "Speech, text and video", "Human approval"],
    thumb: { src: "assets/img/projects/content-repurposing/thumb.webp", alt: "A wide drawing of a person at a table, next to the tall captioned clip made from it" },
    dataNote: "Tested on made-up footage only. I won't know how good its picks are until I run 5 real videos.",

    results: [
      { value: "18.1s", label: "to write down 69 seconds of speech", note: "One run on an 8 GB laptop, with a computer voice. A busy laptop takes over a minute.", data: "mock" },
      { value: "6 of 6", label: "browser checks pass at phone and desktop size", note: "From picking favorites to approving a clip. Not tried on a real phone yet.", data: "mock" },
      { value: "82", label: "automatic tests pass", note: "They show it works. They don't show it picks good moments.", data: "mock" }
    ],

    demo: {
      video: "assets/img/projects/content-repurposing/demo.mp4",
      poster: "assets/img/projects/content-repurposing/poster.webp",
      portrait: true,
      alt: "Seven steps: a wide video, picking favorites, the tool's picks, its reasons, a caption fix, saying yes, and the finished tall clip",
      caption: "I pick first, it shows its picks, I fix a caption and say yes. A drawing stands in for a real video. 29 seconds, no sound."
    },

    problem: "I film long videos and never cut them up, because finding the good parts means watching all of it again. Paid tools do it by uploading your footage. I wanted mine to stay on my laptop.",

    built: {
      summary: "Three steps in a row. A speech model writes down every word with its time. Rules score the words, the loudness and any laughter. Then it cuts a tall clip, aims at the face and adds captions. I can fix a caption, trim it or move the crop, and nothing is ready to post until I say yes. Nothing gets uploaded.",
      diagram: ["Long video", "Speech to text", "Score the moments", "Cut + caption", "I approve"],
      screenshots: [
        { src: "assets/img/projects/content-repurposing/before-after.webp", alt: "Before: one wide video. After: a tall clip aimed at the face, with a caption", caption: "One wide video in, one captioned clip out. Made-up footage." },
        { src: "assets/img/projects/content-repurposing/favorites.webp", portrait: true, alt: "Phone screen asking for my favorite moments, with two already added", caption: "My favorites come first. Its picks stay hidden until I save mine." },
        { src: "assets/img/projects/content-repurposing/reasons.webp", portrait: true, alt: "Phone screen with the reasons a clip was picked, plus trim, crop and caption controls", caption: "Every pick says why, and every word can be fixed." }
      ]
    },

    process: [
      { heading: "Requirement: a score I can't fool myself with", body: "If I saw its picks first, I'd start agreeing with them. So I save my favorites before it even looks for its own, and its score will sit next to random picking. The tradeoff: I have to watch the whole video once." },
      { heading: "Decision: rules I can read, not an AI judge", body: "Each pick comes with its reasons, and I can change a rule that's wrong. The tradeoff: a quiet story with none of the usual strong words can slip past." },
      { heading: "What broke: clips could give away where you film", body: "Phones save the GPS location inside a video, and my finished clips kept it. I caught it by inspecting a finished test file, before running any real footage. Now it's stripped out, and a test fails if it ever comes back." },
      { heading: "Still unknown: whether it's any good", body: "I wrote the test script, the rules and the labels, so a good score on them proves nothing. The demo's \"1 of 2 favorites\" isn't a result either." }
    ],

    learned: "Decide how you'll grade it before you see the answers. And check the file, not just the picture: the worst bug here was one you couldn't see.",
    next: "Run 5 of my own videos, publish the score next to random picking, and post 3 of the clips.",

    linksNote: "The code is private for now, and the tool runs on my laptop, so there's nothing to log in to. Happy to walk you through any part of it.",
    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" }
    ]
  }
];
