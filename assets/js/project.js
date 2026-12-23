/*
  PROJECT PAGE TEMPLATE
  Renders project.html?p=<slug> from data/projects.js in the same 8-part order every time:
    1. Title + pitch   2. Results   3. Demo   4. Problem
    5. What I built    6. Process   7. Learned + next   8. Links
  Empty fields render as visible TODO boxes so gaps are obvious.
*/
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var S = window.Site;
  var esc = S.esc;
  var root = document.getElementById("project-root");
  if (!root) return;

  var slug = new URLSearchParams(window.location.search).get("p");
  var project = S.visibleProjects().filter(function (p) {
    return p.slug === slug && S.hasPage(p);
  })[0];

  if (!project) {
    document.title = "Project not found · " + SITE.name;
    root.innerHTML =
      '<section class="wrap section notfound">' +
        '<p class="eyebrow">404-ish</p>' +
        "<h1>That project isn't live yet.</h1>" +
        '<p class="lede">It might still be in the workshop. Here is everything that has shipped.</p>' +
        '<a class="btn btn--primary" href="projects.html">See all projects</a>' +
      "</section>";
    return;
  }

  document.title = project.title + " · " + SITE.name;
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", project.pitch);

  // ---------- small builders ----------

  function todo(text) {
    return '<div class="todo"><span class="todo-label">TODO</span><p>' + esc(text || "Fill this in.") + "</p></div>";
  }

  // Text can be one string, or a list of strings for several paragraphs.
  function textOrTodo(text, todoText) {
    if (!text || !text.length) return todo(todoText);
    return [].concat(text).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  }

  function section(num, id, label, inner) {
    return (
      '<section class="ps" id="' + id + '">' +
        '<h2 class="ps-label"><span class="ps-num">' + S.pad(num) + "</span>" + esc(label) + "</h2>" +
        '<div class="ps-body">' + inner + "</div>" +
      "</section>"
    );
  }

  // ---------- the 8 parts ----------

  // 1. Title + pitch
  function partHero() {
    var draft = project.status === "draft"
      ? '<div class="draft-banner" role="note"><strong>Draft preview.</strong> This page is hidden from the public site until it has a demo or write-up.</div>'
      : "";
    return (
      draft +
      '<header class="project-hero">' +
        '<a class="back" href="projects.html"><span aria-hidden="true">&larr;</span> All projects</a>' +
        '<div class="project-hero-top">' + S.statusPill(project) + "</div>" +
        "<h1>" + esc(project.title) + "</h1>" +
        '<p class="lede">' + esc(project.pitch) + "</p>" +
        S.tagsHTML(project.proves) +
        (project.dataNote ? '<p class="data-note"><strong>Where it stands:</strong> ' + esc(project.dataNote) + "</p>" : "") +
      "</header>"
    );
  }

  // 2. Results
  function partResults() {
    var results = project.results || [];
    if (!results.length) return section(2, "results", "Results", todo("Add 1 to 3 real numbers."));
    var tiles = results.map(function (r) {
      var hasValue = r.value !== null && r.value !== undefined && r.value !== "";
      return (
        '<div class="stat' + (hasValue ? "" : " stat--todo") + '">' +
          '<span class="stat-value">' + (hasValue ? esc(r.value) : "TODO") + "</span>" +
          '<span class="stat-label">' + esc(r.label) + "</span>" +
          (hasValue ? "" : '<span class="stat-hint">' + esc(r.todo || "Add the real number.") + "</span>") +
          (hasValue && r.note ? '<span class="stat-hint">' + esc(r.note) + "</span>" : "") +
          (hasValue ? S.dataChip(r.data) : "") +
        "</div>"
      );
    }).join("");
    return section(2, "results", "Results", '<div class="stats">' + tiles + "</div>");
  }

  // 3. Demo video
  function partDemo() {
    var demo = project.demo || {};
    if (demo.video) {
      return section(3, "demo", "See it work",
        '<figure class="clip' + (demo.portrait ? " clip--portrait" : "") + '">' +
          '<video controls muted playsinline preload="none" poster="' + esc(demo.poster) +
          '" aria-label="' + esc(demo.alt) + '"><source src="' + esc(demo.video) + '" type="video/mp4"></video>' +
          (demo.caption ? "<figcaption>" + esc(demo.caption) + "</figcaption>" : "") + "</figure>");
    }
    var inner = demo.embed
      ? '<div class="video"><iframe src="' + esc(demo.embed) + '" title="' + esc(project.title) +
        ' demo" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>'
      : '<div class="video video--todo"><div><span class="todo-label">TODO</span><p>' +
        esc(demo.todo || "Record a 2-minute demo.") + "</p></div></div>";
    return section(3, "demo", "2-minute demo", inner);
  }

  // 4. Problem
  function partProblem() {
    return section(4, "problem", "The problem", textOrTodo(project.problem, project.problemTodo));
  }

  // 5. What I built
  function partBuilt() {
    var b = project.built || {};
    var html = textOrTodo(b.summary, b.summaryTodo);

    if (b.diagram && b.diagram.length) {
      html += '<p class="mini-label">How it works</p><ol class="flow">' +
        b.diagram.map(function (step) { return "<li>" + esc(step) + "</li>"; }).join("") +
        "</ol>";
    }

    if (b.screenshots && b.screenshots.length) {
      html += '<div class="shots">' + b.screenshots.map(function (s) {
        return '<figure' + (s.portrait ? ' class="shot--portrait"' : "") + '><img src="' + esc(s.src) + '" alt="' + esc(s.alt || "") + '" loading="lazy">' +
          (s.caption ? "<figcaption>" + esc(s.caption) + "</figcaption>" : "") + "</figure>";
      }).join("") + "</div>";
    } else {
      html += todo("Add 2 or 3 screenshots to assets/img/projects/" + project.slug + "/ and list them in data/projects.js.");
    }
    return section(5, "built", "What I built", html);
  }

  // 6. Process
  function partProcess() {
    var steps = project.process || [];
    if (!steps.length) return section(6, "process", "My process", todo("Requirements, decisions, tradeoffs."));
    var html = '<div class="process">' + steps.map(function (s) {
      return '<div class="process-item"><h3>' + esc(s.heading) + "</h3>" + textOrTodo(s.body, s.todo) + "</div>";
    }).join("") + "</div>";
    return section(6, "process", "My process", html);
  }

  // 7. Learned + next
  function partLearned() {
    var html =
      '<div class="two-col">' +
        '<div><h3>What I learned</h3>' + textOrTodo(project.learned, project.learnedTodo) + "</div>" +
        '<div><h3>What\'s next</h3>' + textOrTodo(project.next, project.nextTodo) + "</div>" +
      "</div>";
    return section(7, "learned", "Learned + next", html);
  }

  // 8. Links
  function partLinks() {
    // Visitors never see an empty link. Drafts show them as TODO so you know what's missing.
    var links = (project.links || []).filter(function (l) { return l.url || project.status === "draft"; });
    var html = '<div class="link-row">' + links.map(function (l) {
      if (l.url) {
        return '<a class="btn" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) +
          ' <span aria-hidden="true">&nearr;</span></a>';
      }
      return '<span class="btn btn--todo" aria-disabled="true">' + esc(l.label) + " (TODO)</span>";
    }).join("") + "</div>";
    if (project.linksNote) html = "<p>" + esc(project.linksNote) + "</p>" + html;
    if (S.skillsFor(project).length) {
      html += '<p class="proof-link"><a class="link-arrow" href="skills.html">Every skill in this project, with its proof &rarr;</a></p>';
    }
    return section(8, "links", "Links", html);
  }

  // ---------- next project ----------

  function partNext() {
    var pages = S.visibleProjects().filter(S.hasPage);
    var i = pages.indexOf(project);
    var next = pages.length > 1 ? pages[(i + 1) % pages.length] : null;
    if (!next) return "";
    return (
      '<a class="next-project" href="project.html?p=' + encodeURIComponent(next.slug) + '">' +
        '<span class="mini-label">Next project</span>' +
        '<span class="next-title">' + esc(next.title) + ' <span aria-hidden="true">&rarr;</span></span>' +
      "</a>"
    );
  }

  root.innerHTML =
    '<article class="wrap project">' +
      partHero() +
      partResults() +
      partDemo() +
      partProblem() +
      partBuilt() +
      partProcess() +
      partLearned() +
      partLinks() +
      partNext() +
    "</article>";
})();
