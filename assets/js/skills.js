/*
  SKILLS PAGE
  Lists each project's tested skills from data/skills.js, grouped by kind.
  Skills marked "built" have no test result yet, so they are left out.
*/
(function () {
  "use strict";

  var S = window.Site;
  // Category numbers come from the projects' skills.json files. This is the display order.
  var GROUPS = [
    [2, "AI apps and agents"],
    [7, "Safety, fairness and privacy"],
    [6, "Testing and running it"],
    [3, "Machine learning"],
    [5, "Data pipelines"],
    [1, "Software"]
  ];

  document.getElementById("skills-root").innerHTML = GROUPS.map(function (g, i) {
    var items = [];
    S.projects.forEach(function (p) {
      ((window.SKILLS || {})[p.slug] || []).forEach(function (s) {
        if (s.category === g[0] && s.status === "tested") {
          items.push("<li><h3>" + S.esc(s.skill) + "</h3><p>" + S.esc(s.proof) +
            '. <a href="' + S.projectUrl(p) + '">' + S.esc(p.title) + "</a></p></li>");
        }
      });
    });
    return items.length ? '<details class="skill-group"' + (i ? "" : " open") + "><summary>" + g[1] +
      " <span>" + items.length + '</span></summary><ul class="skill-list">' + items.join("") + "</ul></details>" : "";
  }).join("");
})();
