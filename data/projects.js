/*
  ALL PROJECTS LIVE HERE.
  To add a project: copy one entry, change the fields, save. Its page appears at
  project.html?p=<slug>. Full walkthrough in README.md.

  status:
    "live"    = finished, has a demo or write-up, always shown
    "draft"   = in progress, only shown as SITE.showDrafts allows (data/site.js)
    "planned" = on deck, shown as a small unlinked card (no page)

  Any field left as null or "" shows up as a visible TODO box on the page,
  so you can see exactly what is missing. Never put a made-up number in "results".

  The 8-part page order (same every time):
    1. title + pitch   2. results   3. demo   4. problem
    5. what I built    6. process   7. learned + next   8. links
*/
window.PROJECTS = [
  {
    slug: "mcp-ai-business-tool",
    order: 1,
    status: "draft",
    featured: true,

    // 1. Title + one-line pitch
    title: "MCP AI Business Tool",
    pitch: "A drive-thru window for AI: lets assistants book and order directly from small businesses.",
    proves: ["AI agents", "MCP", "Agentic commerce", "Market research"],

    // 2. Results: 1 to 3 real numbers. Leave value as null until you have the real figure.
    results: [
      { value: null, label: "fewer tokens than browsing the site", todo: "Run the benchmark: tokens per booking, MCP vs. browsing." },
      { value: null, label: "higher task success rate", todo: "Same benchmark: % of bookings completed without help." },
      { value: null, label: "faster per booking", todo: "Time per completed booking, MCP vs. browsing." }
    ],

    // 3. Demo video: paste an embed URL (YouTube: https://www.youtube-nocookie.com/embed/ID, Loom: https://www.loom.com/embed/ID)
    demo: { embed: "", todo: "Record a 2-minute demo: an AI assistant booking an appointment through the tool." },

    // 4. The problem: who has it and why it matters, 2 or 3 sentences.
    problem: "",
    problemTodo: "Who has this problem (small business owners? their customers?) and why it matters now that people ask AI assistants to do things for them. 2 or 3 sentences.",

    // 5. What I built: a short summary, screenshots, and a simple how-it-works diagram.
    built: {
      summary: "",
      summaryTodo: "One short paragraph on what the tool does and what actions it exposes (book, order, check hours).",
      screenshots: [],
      // Save screenshots in assets/img/projects/mcp-ai-business-tool/ then list them like:
      // { src: "assets/img/projects/mcp-ai-business-tool/booking.png", alt: "AI booking a haircut", caption: "Booking flow" }
      diagram: ["AI assistant", "My MCP server", "Small business site", "Booking or order confirmed"]
    },

    // 6. My process: requirements, decisions, tradeoffs. This is the BA part.
    process: [
      { heading: "Market research on agentic commerce", body: "", todo: "Where this fits next to Square, Google UCP, OpenAI ACP, and Microsoft NLWeb." },
      { heading: "MVP scoping", body: "", todo: "What made the cut for v1, what didn't, and why." },
      { heading: "Benchmark design", body: "", todo: "How you measured tokens, time, and success rate, and why those three." }
    ],

    // 7. What I learned and what's next
    learned: "",
    learnedTodo: "2 or 3 honest lessons.",
    next: "",
    nextTodo: "What v2 adds, and the first real business you want to run it with.",

    // 8. Links: leave url empty until it exists
    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" },
      { label: "Write-up", url: "" }
    ]
  },

  {
    slug: "kaizen",
    order: 2,
    status: "draft",
    featured: true,

    title: "Kaizen",
    pitch: "Level up a character with your friends. Doomscroll and you lose XP.",
    proves: ["Product ownership", "Real users", "Retention metrics"],

    results: [
      { value: null, label: "active users", todo: "Real users, even 5 to 10, count." },
      { value: null, label: "weekly retention", todo: "% of users who come back the next week." },
      { value: null, label: "habits logged", todo: "Total check-ins, or another usage number that matters." }
    ],

    demo: { embed: "", todo: "Record a 2-minute demo: create a character, log a habit, level up, then lose XP." },

    problem: "",
    problemTodo: "Who struggles with this (people trying to build habits while their phone fights them) and why existing habit apps don't stick. 2 or 3 sentences.",

    built: {
      summary: "",
      summaryTodo: "One short paragraph on the core loop and the social piece.",
      screenshots: [],
      diagram: ["Do the habit", "Earn XP", "Level up with friends", "Doomscroll = lose XP"]
    },

    process: [
      { heading: "Requirements", body: "", todo: "Who the first users are and what they need on day one." },
      { heading: "Key decisions", body: "", todo: "e.g. how XP is earned and lost, and why." },
      { heading: "Tradeoffs", body: "", todo: "What you cut to ship the MVP fast." }
    ],

    learned: "",
    learnedTodo: "2 or 3 honest lessons from real users.",
    next: "",
    nextTodo: "Next feature, plus the SQL analytics dashboard (signups, retention, feature usage).",

    links: [
      { label: "Live demo", url: "" },
      { label: "GitHub", url: "" },
      { label: "Write-up", url: "" }
    ]
  },

  // ON DECK: these show as small unlinked cards. Flip status to "draft" or "live"
  // and fill in the same fields as above when you start building.
  {
    slug: "data-science-projects",
    order: 3,
    status: "planned",
    featured: true,
    title: "Data Science Projects",
    pitch: "Pitt MS school projects, expanded with real data.",
    proves: ["ML", "SQL", "Analysis", "Modeling"],
    when: "Expanding after the master's"
  },
  {
    slug: "concert-ticket-alerts",
    order: 4,
    status: "planned",
    featured: true,
    title: "Concert Ticket Alerts",
    pitch: "Tracks when and where tickets drop and reminds fans before they sell out.",
    proves: ["APIs", "Data sourcing", "Alerts"],
    when: "After the Kaizen MVP"
  },
  {
    slug: "seller-business-plan",
    order: 5,
    status: "planned",
    featured: false,
    title: "Seller Business Plan",
    pitch: "Sell other people's stuff for a cut.",
    proves: ["Market sizing", "Unit economics", "Go-to-market"],
    when: "In the gaps"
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
