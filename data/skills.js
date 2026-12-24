/* Made by scripts/sync_skills.py from each project's skills.json. Don't edit by hand. */
window.SKILLS = {
  "mcp-ai-business-tool": [
    {
      "skill": "MCP server and agent tools",
      "category": 2,
      "status": "tested",
      "proof": "113 of 113 scripted test conversations end with the right thing saved. No real AI scored yet"
    },
    {
      "skill": "Document search (the retrieval half of RAG)",
      "category": 2,
      "status": "tested",
      "proof": "Right passage in the top 3 for 23 of 26 questions"
    },
    {
      "skill": "Guardrails and red-teaming",
      "category": 7,
      "status": "tested",
      "proof": "46 of 47 attacks blocked, 1 known gap"
    },
    {
      "skill": "Evals for an AI product",
      "category": 6,
      "status": "tested",
      "proof": "113 cases for 8 shops, scored by what was saved"
    },
    {
      "skill": "Message triage and error analysis",
      "category": 2,
      "status": "tested",
      "proof": "The first rules missed 22 of 22 on new wording, which changed the design. Now 2 of 80 missed on wording nobody had read"
    },
    {
      "skill": "Cost routing between models, by rules",
      "category": 6,
      "status": "built",
      "proof": "Estimate only: router $25.83 against $28.47 per 1,000 chats. No paid run yet"
    },
    {
      "skill": "Tracing and a dashboard with alerts",
      "category": 6,
      "status": "built",
      "proof": "Every call has a trace id, time and result. The dashboard has only seen sample data"
    },
    {
      "skill": "Containers and automatic checks",
      "category": 6,
      "status": "tested",
      "proof": "The container passed the full live check on a Mac. GitHub runs tests, evals and attacks on every push"
    },
    {
      "skill": "Safe writes to a database",
      "category": 1,
      "status": "tested",
      "proof": "Two customers asking for one slot at the same moment: one gets it"
    },
    {
      "skill": "Mock and real modes in one codebase",
      "category": 1,
      "status": "tested",
      "proof": "In mock mode no real account can be reached, whatever is set"
    },
    {
      "skill": "Governance: model card and risk sheet",
      "category": 7,
      "status": "built",
      "proof": "Blank templates. No real client has one filled in"
    },
    {
      "skill": "Client delivery process",
      "category": 8,
      "status": "built",
      "proof": "One file per business, 8 made-up shops. No real client yet"
    },
    {
      "skill": "Connecting outside services (Twilio, Google, Instagram, Langfuse)",
      "category": 1,
      "status": "built",
      "proof": "Each has a stand-in and tests, off by default. None has met the real service"
    },
    {
      "skill": "Meaning-based search with a reranker and pgvector",
      "category": 2,
      "status": "built",
      "proof": "Works with a stand-in model and, by hand, with a real Postgres. No quality number yet"
    },
    {
      "skill": "Comparing models on the same cases",
      "category": 6,
      "status": "built",
      "proof": "GPT, Bedrock and Ollama formats tested with a stand-in. No model scored yet"
    },
    {
      "skill": "Fine-tuning code (distillation, LoRA, GRPO)",
      "category": 4,
      "status": "built",
      "proof": "Both steps ran on a toy model with random weights. No real model trained"
    },
    {
      "skill": "Cloud infrastructure as code (AWS, Terraform)",
      "category": 6,
      "status": "built",
      "proof": "Terraform's own check passes. Nothing was made on AWS"
    }
  ],
  "kaizen": [
    {
      "skill": "Full-stack web app (Next.js, TypeScript, Supabase)",
      "category": 1,
      "status": "tested",
      "proof": "374 web tests pass, and 11 more tap through the demo in a real browser; runs in demo mode without a login"
    },
    {
      "skill": "Native iPhone app (SwiftUI, HealthKit, Screen Time)",
      "category": 1,
      "status": "built",
      "proof": "12 core tests pass and every file fits Apple's libraries; never run on an iPhone yet"
    },
    {
      "skill": "Interface design (own pixel-art set, style guide, accessibility)",
      "category": 1,
      "status": "tested",
      "proof": "About 190 icons and 17 enemies drawn in code; tests check contrast and that no icon is missing. Not tried with real players yet"
    },
    {
      "skill": "Payment safety (refunds, disputes, renewal reminders)",
      "category": 1,
      "status": "tested",
      "proof": "Tests with a pretend Stripe; no real payment has ever been made"
    },
    {
      "skill": "Server-side rules engine shared by app, demo and simulation",
      "category": 1,
      "status": "tested",
      "proof": "Part of 960 game and database tests"
    },
    {
      "skill": "Live leaderboard with WebSockets and Redis",
      "category": 1,
      "status": "tested",
      "proof": "A test checks that a friend's open window gets the change; GitHub runs it against a real Redis"
    },
    {
      "skill": "GraphQL API with privacy rules",
      "category": 1,
      "status": "tested",
      "proof": "Tests check that friends see only shared data and strangers see nothing"
    },
    {
      "skill": "Drop-off prediction (gradient boosting, neural network)",
      "category": 3,
      "status": "tested",
      "proof": "Finds 36% of quitters against 22% for a simple rule, on simulated players it never saw"
    },
    {
      "skill": "Streak forecasting",
      "category": 3,
      "status": "tested",
      "proof": "Misses by 2.3 days against 2.5 for the simple guess, simulated"
    },
    {
      "skill": "Clustering and mapping (k-means, HDBSCAN, UMAP)",
      "category": 3,
      "status": "tested",
      "proof": "4 types found; only a partial match with the hidden truth, 0.31 of 1, simulated"
    },
    {
      "skill": "Contextual bandits (LinUCB, Thompson sampling)",
      "category": 3,
      "status": "tested",
      "proof": "+6.7% check-ins over one fixed style, of which timing alone gives 5.6%, simulated"
    },
    {
      "skill": "Reinforcement learning (Q-learning, PPO)",
      "category": 3,
      "status": "tested",
      "proof": "Did not beat a hand-written rule: 54.6% against 55.3%, simulated"
    },
    {
      "skill": "Event pipeline with daily tables",
      "category": 5,
      "status": "tested",
      "proof": "828,385 simulated events; a test checks the daily tables add up to the raw events"
    },
    {
      "skill": "Automatic checks on every push",
      "category": 6,
      "status": "tested",
      "proof": "Tests, type checks, lint and a full build run on GitHub"
    },
    {
      "skill": "Experiment tracking (Weights & Biases, offline)",
      "category": 6,
      "status": "built",
      "proof": "Every training run is logged on this computer; no public report yet"
    },
    {
      "skill": "Database security and anti-cheat rules",
      "category": 7,
      "status": "tested",
      "proof": "400 tests, many of them trying to cheat or read private data"
    },
    {
      "skill": "A/B testing, standard and Bayesian",
      "category": 8,
      "status": "tested",
      "proof": "3,000 simulated players, plan written before the run, honest result: no winner"
    }
  ],
  "concert-ticket-alerts": [
    {
      "skill": "Data ingestion into a raw Parquet layer",
      "category": 5,
      "status": "tested",
      "proof": "Everything rebuilds from the raw files, 6 of 6 tables identical"
    },
    {
      "skill": "Entity matching across sources",
      "category": 5,
      "status": "tested",
      "proof": "Finds 98.5% of true pairs, exact names find 37.3%, on fake worlds it wasn't tuned on"
    },
    {
      "skill": "Data quality checks",
      "category": 5,
      "status": "tested",
      "proof": "Bad rows are set aside with a reason, each kind has a test"
    },
    {
      "skill": "Streaming, exactly once",
      "category": 1,
      "status": "tested",
      "proof": "4 workers killed mid-job, nothing lost or sent twice"
    },
    {
      "skill": "Warehouse modeling with dbt",
      "category": 5,
      "status": "tested",
      "proof": "Every model and data test passes on each build"
    },
    {
      "skill": "Scheduling with Dagster",
      "category": 6,
      "status": "tested",
      "proof": "The full schedule runs in a test"
    },
    {
      "skill": "Alert triage",
      "category": 2,
      "status": "tested",
      "proof": "94 of 94 sales by followed artists got a reminder in time, against the fake worlds' answer key. Agreement with my labels: not measured yet"
    },
    {
      "skill": "Plain-English rules checked against a schema, no AI",
      "category": 1,
      "status": "tested",
      "proof": "Test sentences give the right rule or a question"
    },
    {
      "skill": "Graph recommendations",
      "category": 3,
      "status": "tested",
      "proof": "60.6% against 26.0% for popular artists, simulated users"
    },
    {
      "skill": "Prediction model scored against simple ideas",
      "category": 3,
      "status": "tested",
      "proof": "0.94 against 0.82 for popularity alone, simulated history"
    },
    {
      "skill": "Large backfill with Polars",
      "category": 5,
      "status": "tested",
      "proof": "3 million rows, same answer as pandas, several times faster, more memory"
    },
    {
      "skill": "Automatic tests on every push",
      "category": 6,
      "status": "tested",
      "proof": "Linux and Windows on GitHub"
    },
    {
      "skill": "Phone app with a demo mode (Expo, TypeScript)",
      "category": 6,
      "status": "tested",
      "proof": "Same rules as the bot, checked on every push. Not in a store, not tried on real accounts"
    },
    {
      "skill": "Database with a privacy rule per row (Postgres, Supabase)",
      "category": 5,
      "status": "tested",
      "proof": "Tests act as a sneaky user on a real Postgres in Docker and get refused"
    },
    {
      "skill": "Scheduled sender that never loses an alert",
      "category": 1,
      "status": "tested",
      "proof": "Two senders at once: every alert goes out once. Expo and Telegram are fake there"
    }
  ],
  "seller-business-plan": [
    {
      "skill": "Lead triage with grounded answers and evals",
      "category": 2,
      "status": "tested",
      "proof": "81% labeled right on first try, 0 of 4 hot leads missed, 16 made-up emails"
    },
    {
      "skill": "Price prediction with explanations",
      "category": 3,
      "status": "tested",
      "proof": "12.0% typical miss against 14.4% for XGBoost, 356 mock sales"
    },
    {
      "skill": "Multi-armed bandit",
      "category": 3,
      "status": "tested",
      "proof": "0.679 against 0.694 for the fixed rule, simulated"
    },
    {
      "skill": "Item detection in photos",
      "category": 3,
      "status": "tested",
      "proof": "69% precision, 73% recall on 60 public photos, detector not fine-tuned"
    },
    {
      "skill": "Reading tags, receipts and voice notes",
      "category": 2,
      "status": "tested",
      "proof": "First scores: 24 of 24 tag facts, 12 of 20 receipt facts, 48 of 50 voice facts, pretend files"
    },
    {
      "skill": "Embedding search with a reranker",
      "category": 2,
      "status": "tested",
      "proof": "Right answer in the top three for 14 of 15 made-up questions, 0 of 15 with word rules"
    },
    {
      "skill": "DPO and RLHF training code",
      "category": 4,
      "status": "built",
      "proof": "Trained on this Mac and scored on 30 unseen emails: both came out worse than the untrained model (0.68 and 0.65 against 0.79). See reply-tuning.md"
    },
    {
      "skill": "Data pipeline with quality checks and pgvector",
      "category": 5,
      "status": "tested",
      "proof": "2,449 mock rows in, 2,370 kept, 30 set aside with reasons"
    },
    {
      "skill": "Model serving, versions and drift alert",
      "category": 6,
      "status": "tested",
      "proof": "Runs locally in Docker. Alert fires on a planted 40% price fall"
    },
    {
      "skill": "Fairness check of a price model",
      "category": 7,
      "status": "tested",
      "proof": "0 of 16 groups flagged. Catches a planted bias in tests"
    }
  ]
};
