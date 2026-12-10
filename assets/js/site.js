/*
  SHARED SITE SCRIPT
  Loaded on every page after data/site.js and data/projects.js.
  - Builds the header and footer (one place to edit them)
  - Fills in links and text from data/site.js
  - Renders project cards anywhere a page has data-cards="featured" or "all" or "planned"
  - Exposes small helpers on window.Site for assets/js/project.js
*/
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || [];

  // ---------- helpers ----------

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function isVisible(p) {
    if (p.status === "live") return true;
    if (p.status === "draft") return !!SITE.showDrafts;
    if (p.status === "planned") return !!SITE.showPlanned;
    return false;
  }

  function visibleProjects() {
    return PROJECTS.filter(isVisible).sort(function (a, b) {
      return (a.order || 999) - (b.order || 999);
    });
  }

  function hasPage(p) {
    return p.status === "live" || (p.status === "draft" && SITE.showDrafts);
  }

  function projectUrl(p) {
    return "project.html?p=" + encodeURIComponent(p.slug);
  }

  function linkFor(key) {
    if (key === "email") return "mailto:" + (SITE.email || "");
    return (SITE.links && SITE.links[key]) || "#";
  }

  // ---------- project cards ----------

  function tagsHTML(tags) {
    if (!tags || !tags.length) return "";
    return '<ul class="tags">' + tags.map(function (t) {
      return "<li>" + esc(t) + "</li>";
    }).join("") + "</ul>";
  }

  function statusPill(p) {
    var label = { live: "Shipped", draft: "Draft", planned: "On deck" }[p.status] || p.status;
    return '<span class="pill pill--' + esc(p.status) + '">' + esc(label) + "</span>";
  }

  function cardHTML(p, index) {
    var top =
      '<div class="card-top">' + statusPill(p) +
      '<span class="card-num">' + pad(index + 1) + "</span></div>";
    var body =
      "<h3>" + esc(p.title) + "</h3>" +
      '<p class="card-pitch">' + esc(p.pitch) + "</p>" +
      tagsHTML(p.proves);

    if (hasPage(p)) {
      return '<a class="card" href="' + projectUrl(p) + '">' + top + body +
        '<span class="card-cta">See the case <span aria-hidden="true">&rarr;</span></span></a>';
    }
    return '<div class="card card--planned">' + top + body +
      '<span class="card-when">' + esc(p.when || "Coming soon") + "</span></div>";
  }

  function renderCards() {
    var targets = document.querySelectorAll("[data-cards]");
    Array.prototype.forEach.call(targets, function (el) {
      var mode = el.getAttribute("data-cards");
      var list = visibleProjects();
      if (mode === "featured") {
        list = list.filter(function (p) { return p.featured; }).slice(0, 4);
      } else if (mode === "built") {
        list = list.filter(function (p) { return p.status !== "planned"; });
      } else if (mode === "planned") {
        list = list.filter(function (p) { return p.status === "planned"; });
      }

      if (!list.length) {
        var section = el.closest("[data-hide-if-empty]");
        if (section) { section.hidden = true; return; }
        el.innerHTML = '<p class="muted">Nothing here yet. Check back soon.</p>';
        return;
      }
      el.innerHTML = list.map(cardHTML).join("");
    });
  }

  // ---------- header + footer ----------

  function renderHeader() {
    var el = document.getElementById("site-header");
    if (!el) return;
    var page = document.body.getAttribute("data-page") || "";
    function nav(href, label, key) {
      var current = page === key ? ' aria-current="page"' : "";
      return '<a href="' + href + '"' + current + ">" + label + "</a>";
    }
    el.outerHTML =
      '<header class="site-header"><div class="wrap header-inner">' +
        '<a class="logo" href="index.html" aria-label="' + esc(SITE.name) + ', home">' +
          '<span class="logo-mark">TD</span><span class="logo-name">' + esc(SITE.name) + "</span></a>" +
        '<nav class="site-nav" aria-label="Main">' +
          nav("projects.html", "Projects", "projects") +
          nav("about.html", "About", "about") +
          nav("resume.html", "Resume", "resume") +
        "</nav>" +
      "</div></header>";
  }

  function renderFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    el.outerHTML =
      '<footer class="site-footer"><div class="wrap footer-inner">' +
        '<p class="footer-big">Got a messy business problem?<br><a href="' + esc(linkFor("email")) + '">Let\'s talk.</a></p>' +
        '<ul class="footer-links">' +
          '<li><a href="' + esc(linkFor("email")) + '">Email</a></li>' +
          '<li><a href="' + esc(linkFor("linkedin")) + '" target="_blank" rel="noopener">LinkedIn</a></li>' +
          '<li><a href="' + esc(linkFor("github")) + '" target="_blank" rel="noopener">GitHub</a></li>' +
          '<li><a href="' + esc(linkFor("resume")) + '" download>Resume</a></li>' +
        "</ul>" +
        '<p class="footer-small">&copy; ' + new Date().getFullYear() + " " + esc(SITE.name) +
        ". Built by hand, with a lot of help from Claude Code.</p>" +
      "</div></footer>";
  }

  // ---------- fill links and text ----------

  function fillLinksAndText() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-link]"), function (a) {
      a.setAttribute("href", linkFor(a.getAttribute("data-link")));
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-text]"), function (node) {
      var key = node.getAttribute("data-text");
      if (SITE[key] != null) node.textContent = SITE[key];
    });
  }

  // ---------- run ----------

  renderHeader();
  renderFooter();
  fillLinksAndText();
  renderCards();

  window.Site = {
    esc: esc,
    pad: pad,
    visibleProjects: visibleProjects,
    hasPage: hasPage,
    linkFor: linkFor,
    tagsHTML: tagsHTML,
    statusPill: statusPill
  };
})();
