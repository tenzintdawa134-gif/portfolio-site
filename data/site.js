/*
  SITE SETTINGS
  Your personal info, links, and site-wide switches live here.
  Every page reads from this file, so change a link once and it updates everywhere.
*/
window.SITE = {
  name: "Tenzin Dawa",
  nickname: "Billy",
  role: "Business Analyst who builds with AI",
  location: "New York City",

  // The little status line at the top of the home page. Update it whenever you start something new.
  currently: "Currently: building Kaizen and getting good at Claude Code",

  // TODO: replace these placeholder links with your real ones.
  // Until you do, the live site hides those buttons instead of sending people to a dead end.
  email: "your.email@example.com",
  links: {
    linkedin: "https://www.linkedin.com/in/YOUR-HANDLE",
    github: "https://github.com/YOUR-HANDLE",
    resume: "assets/resume/Tenzin-Dawa-Resume.pdf"
  },

  // SWITCHES
  // showDrafts:
  //   "local" = you see drafts on your own computer, visitors to the live site never do (safe default)
  //   true    = drafts show everywhere, including the live site
  //   false   = drafts are hidden everywhere
  // To see a page the way visitors will, add ?view=public to its local address.
  showDrafts: "local",

  // showPlanned: shows "on deck" projects as small unlinked cards.
  showPlanned: true
};
