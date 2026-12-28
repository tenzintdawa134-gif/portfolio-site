/*
  SITE SETTINGS
  Your personal info and links live here. Every page reads from this file.
  After a change, run: python3 scripts/build.py
*/
window.SITE = {
  name: "Tenzin Dawa",
  nickname: "Billy",

  // The site's address once it is live, like "https://tenzindawa.pages.dev". No slash at the end.
  // It turns on the preview picture when someone shares a link.
  url: "",

  // TODO: replace these placeholders with your real ones.
  // Until you do, the live site hides those buttons instead of sending people to a dead end.
  email: "your.email@example.com",
  // No resume PDF yet, so "resume" is empty and every resume button hides. Once it's saved in
  // assets/resume/, put this back: resume: "assets/resume/Tenzin-Dawa-Resume.pdf"
  links: {
    linkedin: "", // empty hides the button. Later: "https://www.linkedin.com/in/your-name"
    github: "https://github.com/tenzintdawa134-gif",
    resume: ""
  },

  // Shown on every project page, so nobody has to guess who did what.
  myPart: "I decide what to build, write the rules, test it, and throw out what doesn't hold up. Claude Code writes most of the code."
};
