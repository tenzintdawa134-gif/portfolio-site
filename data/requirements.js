/*
  REQUIREMENTS DOCS, one per project. scripts/build.py turns each into <slug>-requirements.html.
  Written up on Dec 24, 2026 from each project's own decision log and tests.

  status: "met"          = the check passed
          "partly"       = it passed in part, or on a test too small to settle it
          "not met"      = it failed the check, and the result says what happened next
          "not measured" = nobody can say yet
*/
window.REQUIREMENTS = {
  "mcp-ai-business-tool": {
    need: "Let a customer's AI assistant deal with a small shop the way a good receptionist would, without the owner losing control.",
    users: [
      { who: "The customer", wants: "Ask, book, move, cancel or order in plain words, from the AI app they already use." },
      { who: "The shop owner", wants: "Say yes or no to bookings, and hear about every complaint. No new software to learn." },
      { who: "The attacker", wants: "Free haircuts, other people's details, or a full calendar. Planned for from the start." }
    ],
    items: [
      { need: "An assistant can check hours, book, move, cancel and order.", check: "Replay scripted conversations, then look at what the shop saved.", result: "113 of 113 saved the right thing. The steps are scripted, so this tests the server, not an AI.", status: "met" },
      { need: "A new shop needs one file and no new code.", check: "Run very different shops on the same server.", result: "Eight made-up shops run on it, from a barbershop to a landlord.", status: "met" },
      { need: "Nothing is booked until the owner agrees, if the owner wants it that way.", check: "Try to fill the demo shop's calendar.", result: "Eight requests were held, the most one phone number can have. None was confirmed.", status: "met" },
      { need: "Nobody can touch someone else's booking, change a price or flood the shop.", check: "Run 47 attacks and judge each by the shop's data afterwards.", result: "46 blocked. A caller inventing a new phone number each time can still fill the calendar.", status: "partly" },
      { need: "A message that needs a person reaches one.", check: "Score once on 155 new messages written by a helper that never saw the rules.", result: "Of 80 that needed a person, 59 went to one, 19 were offered one and 2 were missed. On newer sets, only 3 of 20 emergencies were recognized as emergencies.", status: "partly" },
      { need: "The AI never invents a price or a promise.", check: "Check every reply against the shop's real prices before the customer sees it.", result: "Works against an AI rigged to lie. No live AI model has been scored yet.", status: "partly" }
    ],
    out: [
      "Search by meaning. Plain keyword search found the right passage for 23 of 26 questions, for free.",
      "Sending most questions to a cheap AI model. It would save about 9% by my estimate, and nobody has checked its answers.",
      "Codes by text message. Built and tested, but each text costs money, so it waits for a real shop."
    ],
    open: ["How does a real AI model score on the same conversations?", "Will a real owner check the approval page every day?"]
  },

  "seller-business-plan": {
    need: "Let one person sell other people's furniture and electronics without losing the day to emails, pricing and listings.",
    users: [
      { who: "The client", wants: "A fair price for the couch and a clear answer, without strangers messaging them." },
      { who: "The seller", wants: "Drafts that are ready to check. One person does this job, often standing in someone's living room." }
    ],
    items: [
      { need: "Suggest a price close to what the item sells for.", check: "Score on the 356 newest made-up sales, which the model hadn't seen.", result: "Typical miss of 12.0%, against 37.8% for a plain price list. A simple straight-line model ties it at 11.2%.", status: "met" },
      { need: "Show how sure the price is.", check: "Show a range and the reasons, and count how many sales land inside.", result: "About half land inside. The page says so.", status: "met" },
      { need: "Sort every email without inventing a policy.", check: "Label 16 new made-up emails, first try.", result: "81% right, and all 4 hot leads caught. An earlier round missed 1 of 6.", status: "partly" },
      { need: "Don't price any neighborhood, brand level or category unfairly.", check: "Look for a lean in each of 16 groups.", result: "None flagged. The groups are small, so only a big gap would show.", status: "met" },
      { need: "Keep bad records away from the price model.", check: "Feed the pipeline a messy sales file.", result: "2,449 rows in, 2,370 kept. 49 were repeats and 30 were set aside with a reason.", status: "met" },
      { need: "List what's in a photo without help.", check: "Run it on 60 public photos.", result: "It got every item right in only 18% of them, so a person checks each list.", status: "not met" },
      { need: "A learning discount schedule must beat 10% off each week.", check: "Simulate 20 runs of 1,500 items.", result: "It scored 0.679 against 0.694. The plain rule stayed.", status: "not met" }
    ],
    out: [
      "Replies written by a trained AI. Training made them worse than the written rules, so the rules stayed.",
      "Posting or sending anything automatically. A person approves every step."
    ],
    open: ["Do the prices hold up on real sales?", "How many hours a week does it save?"]
  },

  "kaizen": {
    need: "Make putting the phone down feel like winning, without becoming one more app to scroll.",
    users: [
      { who: "The player", wants: "Scroll less and keep a few good habits, with something to look forward to." },
      { who: "Their friends", wants: "Play along and compare, without seeing anything private." },
      { who: "The cheater", wants: "Free XP. Usually the same person as the player, at 11 PM." }
    ],
    items: [
      { need: "Nobody can give themselves XP, coins or health.", check: "Run 400 database tests, many written to cheat or read private data.", result: "All pass. The server decides every reward.", status: "met" },
      { need: "A bad day can't be undone with one tap.", check: "Raise a screen time limit after going over it.", result: "It worked once. Now a higher limit starts the next day. Built and tested, not switched on for real yet.", status: "met" },
      { need: "Health and screen time stay private until shared.", check: "Ask the database as a friend.", result: "It gives nothing back. A review had found the first version sharing too much. Built and tested, not switched on for real yet.", status: "met" },
      { need: "A smart quest picker must beat a simple rule.", check: "Compare both on 4,000 simulated players for 30 days.", result: "54.6% kept playing with the best model and 55.3% with the rule. The rule stayed.", status: "not met" },
      { need: "A new player reaches the home screen in 3 taps.", check: "Walk a scripted new player through it.", result: "Works without errors. No real new player has tried it.", status: "partly" },
      { need: "Under 5 minutes a day in the app.", check: "Time real players.", result: "Needs real players.", status: "not measured" },
      { need: "Less time in the limited apps after 30 days.", check: "Compare day 30 with week one.", result: "Needs real players. This is the number that decides if Kaizen works.", status: "not measured" }
    ],
    out: [
      "An AI coach. Nothing in the game needed one, and leaving it out keeps personal data away from AI companies.",
      "Chat with strangers. Strangers and teenagers in one chat is a risk I didn't want.",
      "Selling power. Paid extras only change how you look, and selling is switched off."
    ],
    open: ["Will people set up the iPhone Shortcuts by hand?", "Does the game still pull after a month?"]
  }
};
