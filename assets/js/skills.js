/*
  SKILLS PAGE
  Combines data/skills.js (each project's tested skills) into one map and one list.
  A project only counts here if visitors can open its page, so drafts stay private.
  Skills marked "built" have no test result yet, so they are left out.
*/
(function () {
  "use strict";

  var S = window.Site;
  var esc = S.esc;
  var root = document.getElementById("skills-root");

  // Category numbers come from the projects' skills.json files. This is the display order.
  var GROUPS = [
    [8, "Product + experiments"],
    [2, "AI apps + agents"],
    [7, "Safety + fairness"],
    [3, "Machine learning"],
    [5, "Data pipelines"],
    [6, "Running it reliably"],
    [1, "Software"],
    [4, "Model training"]
  ];
  var SHORT = {
    "mcp-ai-business-tool": "MCP",
    "kaizen": "Kaizen",
    "concert-ticket-alerts": "Concert",
    "seller-business-plan": "Seller"
  };

  var projects = S.visibleProjects().filter(function (p) { return S.hasPage(p) && S.skillsFor(p).length; });
  if (!projects.length) {
    root.innerHTML = '<p class="lede">The first projects are getting their finishing touches. Check back soon.</p>';
    return;
  }

  function tested(p, category) {
    return S.skillsFor(p).filter(function (s) { return s.category === category && s.status !== "built"; });
  }

  var groups = GROUPS.map(function (g) {
    var items = [];
    projects.forEach(function (p) {
      tested(p, g[0]).forEach(function (s) { items.push({ project: p, skill: s }); });
    });
    return { category: g[0], name: g[1], items: items };
  }).filter(function (g) { return g.items.length; });

  var map =
    '<h2>The map</h2><p class="muted">Tested skills in each project.</p>' +
    '<table class="skill-map"><thead><tr><td></td>' +
    projects.map(function (p) {
      return '<th scope="col"><a href="' + S.projectUrl(p) + '">' + esc(SHORT[p.slug] || p.title) + "</a></th>";
    }).join("") + "</tr></thead><tbody>" +
    groups.map(function (g) {
      return '<tr><th scope="row">' + esc(g.name) + "</th>" + projects.map(function (p) {
        var n = tested(p, g.category).length;
        return "<td" + (n ? "" : ' class="zero"') + ">" + (n ? "<strong>" + n + "</strong>" : "0") + "</td>";
      }).join("") + "</tr>";
    }).join("") + "</tbody></table>";

  var list = '<h2 style="margin-top:56px">The proof</h2>' + groups.map(function (g, i) {
    return '<details class="skill-group"' + (i < 2 ? " open" : "") + "><summary>" + esc(g.name) +
      "<span>" + g.items.length + "</span></summary>" + '<ul class="skill-list">' +
      g.items.map(function (it) {
        return "<li><strong>" + esc(it.skill.skill) + "</strong><p>" + esc(it.skill.proof) + "</p>" +
          '<div class="skill-meta"><a href="' + S.projectUrl(it.project) + '">' + esc(it.project.title) + "</a></div></li>";
      }).join("") + "</ul></details>";
  }).join("");

  root.innerHTML = map + list;
})();
