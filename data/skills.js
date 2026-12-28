/* Made by scripts/sync_skills.py from each project's skills.json. Don't edit by hand. */
window.SKILLS = {
  "mcp-ai-business-tool": [
    {
      "skill": "MCP server and agent tools",
      "category": 2,
      "status": "tested",
      "file": "server.py",
      "proof": "113 of 113 scripted test conversations end with the right thing saved. No real AI scored yet"
    },
    {
      "skill": "Human approval before anything is final",
      "category": 8,
      "status": "tested",
      "file": "aiface/owner.py",
      "proof": "Approve and decline are used in a real browser at phone and desktop size on every check. Made-up shops only"
    },
    {
      "skill": "Document search (the retrieval half of RAG)",
      "category": 2,
      "status": "tested",
      "file": "aiface/docs.py",
      "proof": "Right passage in the top 3 for 23 of 26 questions"
    },
    {
      "skill": "Guardrails and red-teaming",
      "category": 7,
      "status": "tested",
      "file": "aiface/guardrails.py",
      "proof": "46 of 47 attacks blocked, 1 known gap"
    },
    {
      "skill": "Evals for an AI product",
      "category": 6,
      "status": "tested",
      "file": "evals/runner.py",
      "proof": "113 cases for 8 shops, scored by what was saved"
    },
    {
      "skill": "Message triage and error analysis",
      "category": 2,
      "status": "tested",
      "file": "aiface/triage.py",
      "proof": "The first rules missed 22 of 22 on new wording, which changed the design. Now 59 of 80 sent to a person, 19 offered one, 2 missed. Emergencies in new words are still often not recognised as such"
    },
    {
      "skill": "Cost routing between models, by rules",
      "category": 6,
      "status": "built",
      "file": "aiface/chat.py",
      "proof": "Estimate only: router $25.83 against $28.47 per 1,000 chats. No paid run yet"
    },
    {
      "skill": "Tracing and a dashboard with alerts",
      "category": 6,
      "status": "built",
      "file": "server_http.py",
      "proof": "Every call has a trace id, time and result. The dashboard has only seen sample data"
    },
    {
      "skill": "Containers and automatic checks",
      "category": 6,
      "status": "tested",
      "file": "Dockerfile",
      "proof": "The container passed the full live check on a Mac. GitHub runs tests, evals and attacks on every push"
    },
    {
      "skill": "Safe writes to a database",
      "category": 1,
      "status": "tested",
      "file": "aiface/saved_store.py",
      "proof": "Two customers asking for one slot at the same moment: one gets it"
    },
    {
      "skill": "Mock and real modes in one codebase",
      "category": 1,
      "status": "tested",
      "file": "aiface/config.py",
      "proof": "In mock mode no real account can be reached, whatever is set"
    },
    {
      "skill": "Governance: model card and risk sheet",
      "category": 7,
      "status": "built",
      "file": "engagements/_template/model_card.md",
      "proof": "Blank templates. No real client has one filled in"
    },
    {
      "skill": "Client delivery process",
      "category": 8,
      "status": "built",
      "file": "docs/engagement_playbook.md",
      "proof": "One file per business, 8 made-up shops. No real client yet"
    },
    {
      "skill": "Connecting outside services (Twilio, Google, Instagram, Langfuse)",
      "category": 1,
      "status": "built",
      "file": "aiface/texting.py",
      "proof": "Each has a stand-in and tests, off by default. None has met the real service"
    },
    {
      "skill": "Meaning-based search with a reranker and pgvector",
      "category": 2,
      "status": "built",
      "file": "aiface/meaning.py",
      "proof": "Works with a stand-in model and, by hand, with a real Postgres. No quality number yet"
    },
    {
      "skill": "Comparing models on the same cases",
      "category": 6,
      "status": "built",
      "file": "evals/other_models.py",
      "proof": "GPT, Bedrock and Ollama formats tested with a stand-in. No model scored yet"
    },
    {
      "skill": "Fine-tuning code (distillation, LoRA, GRPO)",
      "category": 4,
      "status": "built",
      "file": "router_training/train.py",
      "proof": "Both steps ran on a toy model with random weights. No real model trained"
    },
    {
      "skill": "Cloud infrastructure as code (AWS, Terraform)",
      "category": 6,
      "status": "built",
      "file": "infra/aws/main.tf",
      "proof": "Terraform's own check passes. Nothing was made on AWS"
    }
  ],
  "fantasy-agent": [
    {
      "skill": "Testing a projection against simple rules",
      "category": 3,
      "status": "tested",
      "file": "model/evaluate.py",
      "proof": "63.5% right on borderline players in 2025-26, against 57.2% for the higher average"
    },
    {
      "skill": "Backtesting without looking ahead",
      "category": 3,
      "status": "tested",
      "file": "evals/streaming_backtest.py",
      "proof": "+12.2 points a week over a sensible manager on five past seasons"
    },
    {
      "skill": "Confidence labels checked on held-back seasons",
      "category": 3,
      "status": "tested",
      "file": "model/confidence.py",
      "proof": "Strong weekly calls right 68.7%, the rest 57.2%"
    },
    {
      "skill": "Agent that grades its own calls",
      "category": 2,
      "status": "built",
      "file": "agents/grader.py",
      "proof": "42 of 66 calls right on the invented season. No live calls graded yet"
    },
    {
      "skill": "Rule-based guardrails",
      "category": 7,
      "status": "built",
      "file": "agents/verifier.py",
      "proof": "Blocks moves that break league rules, and holds advice when data is missing"
    },
    {
      "skill": "Data pipeline with quality checks",
      "category": 5,
      "status": "tested",
      "file": "pipeline/",
      "proof": "Loads NBA seasons 2021-22 to now"
    },
    {
      "skill": "Browser self-check with planted bugs",
      "category": 1,
      "status": "tested",
      "file": "evals/verify_dashboard.py",
      "proof": "Catches 6 of 6 planted bugs"
    },
    {
      "skill": "Automatic checks",
      "category": 6,
      "status": "built",
      "file": ".github/workflows/checks.yml",
      "proof": "Runs tests and the browser check on every change to main"
    }
  ],
  "kaizen": [
    {
      "skill": "Database security and anti-cheat rules",
      "category": 7,
      "status": "tested",
      "file": "supabase/tests/rls.test.ts",
      "proof": "400 tests, many of them trying to cheat or read private data"
    },
    {
      "skill": "Server-side rules engine shared by app, demo and simulation",
      "category": 1,
      "status": "tested",
      "file": "supabase/functions/_shared/engine.ts",
      "proof": "Part of 960 game and database tests"
    },
    {
      "skill": "Reinforcement learning (Q-learning, PPO), tested against a simple rule and turned down",
      "category": 3,
      "status": "tested",
      "file": "lab/ml/quest_env.py",
      "proof": "Did not beat a hand-written rule: 54.6% against 55.3%, simulated"
    },
    {
      "skill": "A/B testing, standard and Bayesian",
      "category": 8,
      "status": "tested",
      "file": "lab/experiments/ab_framework.py",
      "proof": "3,000 simulated players, plan written before the run, honest result: no winner"
    },
    {
      "skill": "Automatic checks on every push",
      "category": 6,
      "status": "tested",
      "file": ".github/workflows/check.yml",
      "proof": "Tests, type checks, lint, a full build and four planted bugs run on GitHub"
    },
    {
      "skill": "Drop-off prediction (gradient boosting, neural network)",
      "category": 3,
      "status": "tested",
      "file": "lab/ml/dropoff_model.py",
      "proof": "Finds 36% of quitters against 22% for a simple rule, but with almost twice as many flags; with equal flags 23% against 22%. Simulated players it never saw"
    },
    {
      "skill": "Streak forecasting",
      "category": 3,
      "status": "tested",
      "file": "lab/ml/streak_forecast.py",
      "proof": "Misses by 2.3 days against 2.5 for the simple guess, simulated"
    },
    {
      "skill": "Contextual bandits (LinUCB, Thompson sampling)",
      "category": 3,
      "status": "tested",
      "file": "lab/ml/notification_bandit.py",
      "proof": "+6.7% check-ins over one fixed style, of which timing alone gives 5.6%, simulated"
    },
    {
      "skill": "Clustering and mapping (k-means, HDBSCAN, UMAP)",
      "category": 3,
      "status": "tested",
      "file": "lab/ml/cluster_users.py",
      "proof": "4 types found; only a partial match with the hidden truth, 0.31 of 1, simulated"
    },
    {
      "skill": "Event pipeline with daily tables",
      "category": 5,
      "status": "tested",
      "file": "lab/pipeline/daily_rollup.py",
      "proof": "828,385 simulated events; a test checks the daily tables add up to the raw events"
    },
    {
      "skill": "Full-stack web app (Next.js, TypeScript, Supabase)",
      "category": 1,
      "status": "tested",
      "file": "web/src/data/repository.ts",
      "proof": "374 web tests pass, and 13 more tap through the demo in a real browser; runs in demo mode without a login"
    },
    {
      "skill": "Native iPhone app (SwiftUI, HealthKit, Screen Time)",
      "category": 1,
      "status": "built",
      "file": "ios/App/AppModel.swift",
      "proof": "12 core tests pass and every file fits Apple's libraries; never run on an iPhone yet"
    },
    {
      "skill": "Interface design (own pixel-art set, style guide, accessibility)",
      "category": 1,
      "status": "tested",
      "file": "web/src/ui/pixel/icons.ts",
      "proof": "About 190 icons and 17 enemies drawn in code; tests check contrast and that no icon is missing. Not tried with real players yet"
    },
    {
      "skill": "Payment safety (refunds, disputes, renewal reminders)",
      "category": 1,
      "status": "tested",
      "file": "supabase/functions/_shared/stripe.ts",
      "proof": "Tests with a pretend Stripe; no real payment has ever been made"
    },
    {
      "skill": "Live leaderboard with WebSockets and Redis",
      "category": 1,
      "status": "tested",
      "file": "lab/realtime/leaderboard.py",
      "proof": "A test checks that a friend's open window gets the change; GitHub runs it against a real Redis"
    },
    {
      "skill": "GraphQL API with privacy rules",
      "category": 1,
      "status": "tested",
      "file": "lab/realtime/api.py",
      "proof": "Tests check that friends see only shared data and strangers see nothing"
    },
    {
      "skill": "Experiment tracking (Weights & Biases, offline)",
      "category": 6,
      "status": "built",
      "file": "lab/tracking.py",
      "proof": "Every training run is logged on this computer; no public report yet"
    }
  ],
  "concert-ticket-alerts": [
    {
      "skill": "Data ingestion into a raw Parquet layer",
      "category": 5,
      "status": "tested",
      "file": "pipeline/ingest/run_all.py",
      "proof": "Everything rebuilds from the raw files, 6 of 6 tables identical"
    },
    {
      "skill": "Entity matching across sources",
      "category": 5,
      "status": "tested",
      "file": "pipeline/resolve/match_events.py",
      "proof": "Finds 98.5% of true pairs, exact names find 37.3%, on fake worlds it wasn't tuned on"
    },
    {
      "skill": "Data quality checks",
      "category": 5,
      "status": "tested",
      "file": "pipeline/quality/checks.py",
      "proof": "99.4% of listings pass (964 of 970). The rest are set aside with a reason"
    },
    {
      "skill": "Streaming, exactly once",
      "category": 1,
      "status": "tested",
      "file": "pipeline/stream/consumer.py",
      "proof": "4 workers killed mid-job, nothing lost or sent twice"
    },
    {
      "skill": "Warehouse modeling with dbt",
      "category": 5,
      "status": "tested",
      "file": "pipeline/warehouse/dbt/models",
      "proof": "Every model and data test passes on each build"
    },
    {
      "skill": "Scheduling with Dagster",
      "category": 6,
      "status": "tested",
      "file": "pipeline/schedule.py",
      "proof": "The full schedule runs in a test"
    },
    {
      "skill": "Alert triage",
      "category": 2,
      "status": "tested",
      "file": "pipeline/triage/urgency.py",
      "proof": "94 of 94 sales by followed artists got a reminder in time, against the fake worlds' answer key. Agreement with my labels: not measured yet"
    },
    {
      "skill": "Plain-English rules checked against a schema, no AI",
      "category": 1,
      "status": "tested",
      "file": "pipeline/nl_subscriptions/parse.py",
      "proof": "Test sentences give the right rule or a question"
    },
    {
      "skill": "Graph recommendations",
      "category": 3,
      "status": "tested",
      "file": "pipeline/graph/recommend.py",
      "proof": "60.6% against 26.0% for popular artists, simulated users"
    },
    {
      "skill": "Prediction model scored against simple ideas",
      "category": 3,
      "status": "tested",
      "file": "pipeline/ml/sellout_model.py",
      "proof": "0.94 against 0.82 for popularity alone, simulated history"
    },
    {
      "skill": "Large backfill with Polars",
      "category": 5,
      "status": "tested",
      "file": "pipeline/backfill/job.py",
      "proof": "3 million rows, same answer as pandas, several times faster, more memory"
    },
    {
      "skill": "Automatic tests on every push",
      "category": 6,
      "status": "tested",
      "file": ".github/workflows/tests.yml",
      "proof": "Linux and Windows on GitHub"
    },
    {
      "skill": "Phone app with a demo mode (Expo, TypeScript)",
      "category": 6,
      "status": "tested",
      "file": "app/src/app",
      "proof": "Same rules as the bot, checked on every push. Not in a store, not tried on real accounts"
    },
    {
      "skill": "Database with a privacy rule per row (Postgres, Supabase)",
      "category": 5,
      "status": "tested",
      "file": "supabase/migrations",
      "proof": "Tests act as a sneaky user on a real Postgres in Docker and get refused"
    },
    {
      "skill": "Scheduled sender that never loses an alert",
      "category": 1,
      "status": "tested",
      "file": "supabase/functions/_shared/send.mjs",
      "proof": "Two senders at once: every alert goes out once. Expo and Telegram are fake there"
    }
  ],
  "seller-business-plan": [
    {
      "skill": "Lead sorting with a person taking over",
      "category": 2,
      "status": "tested",
      "file": "triage/",
      "proof": "81% labeled right on first try (16 made-up emails), 0 of 4 hot leads missed. An earlier set missed 1 of 6"
    },
    {
      "skill": "Business rules turned into tested requirements",
      "category": 8,
      "status": "tested",
      "file": "plan/decisions-log.md",
      "proof": "Every rule and open question is a numbered row with its reason. Price edges like $74.99 and $75 are tests"
    },
    {
      "skill": "Model serving, versions and drift alert",
      "category": 6,
      "status": "tested",
      "file": "pricing/serve/",
      "proof": "Runs locally in Docker. Alert fires on a planted 40% price fall"
    },
    {
      "skill": "Price prediction with explanations",
      "category": 3,
      "status": "tested",
      "file": "pricing/train_torch.py",
      "proof": "12.0% typical miss against 37.8% for a price list and 14.4% for XGBoost, 356 mock sales. A straight line ties it at 11.2%"
    },
    {
      "skill": "Embedding search with a reranker",
      "category": 2,
      "status": "tested",
      "file": "rag/meaning.py",
      "proof": "Right answer in the top three for 14 of 15 made-up questions, 0 of 15 with word rules"
    },
    {
      "skill": "DPO and RLHF training code",
      "category": 4,
      "status": "built",
      "file": "tuning/train_dpo.py",
      "proof": "Trained on this Mac and scored on 30 unseen emails: both came out worse than the untrained model (0.68 and 0.65 against 0.79). See reply-tuning.md"
    },
    {
      "skill": "Resisting orders hidden in a message",
      "category": 7,
      "status": "tested",
      "file": "triage/reply_agent.py",
      "proof": "3 trick emails tried, none changed the reply. Replies are built from written answers, so no model reads the email"
    },
    {
      "skill": "Data pipeline with quality checks and pgvector",
      "category": 5,
      "status": "tested",
      "file": "pipeline/flow.py",
      "proof": "2,449 mock rows in, 2,370 kept, 30 set aside with reasons"
    },
    {
      "skill": "Fairness check of a price model",
      "category": 7,
      "status": "tested",
      "file": "pricing/fairness.py",
      "proof": "0 of 16 groups flagged. Catches a planted bias in tests"
    },
    {
      "skill": "Multi-armed bandit",
      "category": 3,
      "status": "tested",
      "file": "listing/repricer.py",
      "proof": "0.679 against 0.694 for the fixed rule, simulated"
    },
    {
      "skill": "Item detection in photos",
      "category": 3,
      "status": "tested",
      "file": "intake/photo_id.py",
      "proof": "69% precision, 73% recall on 60 public photos, detector not fine-tuned"
    },
    {
      "skill": "Reading tags, receipts and voice notes",
      "category": 2,
      "status": "tested",
      "file": "intake/ocr.py",
      "proof": "First scores: 24 of 24 tag facts, 12 of 20 receipt facts, 48 of 50 voice facts, pretend files"
    }
  ],
  "content-repurposing": [
    {
      "skill": "Speech, video and text pipeline",
      "category": 2,
      "status": "tested",
      "file": "pipeline.py",
      "proof": "Writes down 69 seconds of made-up speech in 18.1 seconds, then makes each clip in about 2 to 3 seconds"
    },
    {
      "skill": "Fair evaluation against a random baseline",
      "category": 3,
      "status": "built",
      "file": "evals/score.py",
      "proof": "Favorites are saved before the tool looks for its own. Accuracy is not known until 5 real videos"
    },
    {
      "skill": "Human approval screen",
      "category": 8,
      "status": "tested",
      "file": "review/jobs.py",
      "proof": "6 of 6 browser checks pass at phone and desktop size, on made-up footage"
    },
    {
      "skill": "Local web security",
      "category": 7,
      "status": "tested",
      "file": "review/server.py",
      "proof": "Tests refuse 9 kinds of unwanted request, and the phone code locks after 5 wrong tries"
    },
    {
      "skill": "Automated checks",
      "category": 6,
      "status": "tested",
      "file": ".github/workflows/checks.yml",
      "proof": "82 tests and lint run on every push"
    }
  ]
};
