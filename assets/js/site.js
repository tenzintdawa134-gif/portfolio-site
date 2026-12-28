/*
  SHARED SITE SCRIPT
  Loaded on every page after data/site.js and data/projects.js.
  - Builds the header and footer (one place to edit them)
  - Fills in contact links from data/site.js
  - Lists projects anywhere a page has data-projects
  - Exposes small helpers on window.Site for assets/js/skills.js
*/
(function () {
  "use strict";

  var SITE = window.SITE || {};

  // True on your own computer (or your phone on the same wifi), false on the live site.
  // Add ?view=public to a local address to see what visitors see.
  var LOCAL = new URLSearchParams(location.search).get("view") !== "public" &&
    (location.protocol === "file:" ||
      /^(localhost|127\.0\.0\.1|\[::1\]|10\.[\d.]+|192\.168\.[\d.]+|.+\.local)$/.test(location.hostname));

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Drafts show on your computer only. Their pages aren't in git, so they can't go live by accident.
  var projects = (window.PROJECTS || []).filter(function (p) {
    return p.status === "live" || (p.status === "draft" && LOCAL);
  }).sort(function (a, b) { return a.order - b.order; });

  function projectUrl(p) {
    return (p.status === "draft" ? "draft-" : "") + p.slug + ".html";
  }

  // ---------- contact links ----------

  function linkFor(key) {
    return key === "email" ? "mailto:" + (SITE.email || "") : (SITE.links || {})[key] || "#";
  }

  // Placeholder links stay visible while you build but never reach visitors.
  function isHidden(key) {
    return !LOCAL && /YOUR-HANDLE|@example\.com|^mailto:$|^#$/.test(linkFor(key));
  }

  // ---------- project list ----------

  // Every number says where it came from.
  var DATA = { real: "Real", mock: "Made-up data", simulated: "Simulated" };

  function projectHTML(p) {
    var r = (p.results || [])[0];
    return '<li><a class="row" href="' + projectUrl(p) + '">' +
      (p.thumb ? '<img src="' + esc(p.thumb.src) + '" alt="' + esc(p.thumb.alt) + '" width="720" height="480" loading="lazy">' : "") +
      '<div class="row-text"><h3>' + esc(p.title) + "</h3>" +
      "<p>" + esc(p.pitch) + "</p>" +
      (r && r.value ? '<p class="row-stat"><strong>' + esc(r.value) + "</strong> " + esc(r.label) +
        ' <span class="chip chip--' + esc(r.data) + '">' + DATA[r.data] + "</span></p>" : "") +
      '<p class="row-stage">' + esc(p.status === "draft" ? "Draft, only on this computer" : p.stage || "Live") + "</p>" +
      "</div></a></li>";
  }

  // data-projects="featured" lists the strongest ones, "more" the rest, and "" all of them.
  Array.prototype.forEach.call(document.querySelectorAll("[data-projects]"), function (el) {
    var which = el.getAttribute("data-projects");
    el.innerHTML = projects.filter(function (p) {
      return !which || (which === "featured") === !!p.featured;
    }).map(projectHTML).join("");
  });

  // ---------- header + footer ----------

  var header = document.getElementById("site-header");
  if (header) {
    var here = document.body.getAttribute("data-page");
    header.outerHTML =
      '<a class="skip-link" href="' + esc(location.href.split("#")[0]) + '#main">Skip to content</a>' +
      '<header class="site-header"><div class="wrap header-inner">' +
        '<a class="logo" href="index.html" aria-label="' + esc(SITE.name) + ', home">' +
          '<span class="logo-mark" aria-hidden="true">TD</span><span class="logo-name">' + esc(SITE.name) + "</span></a>" +
        '<nav class="site-nav" aria-label="Main">' +
          [["projects", "Projects"], ["skills", "Skills"], ["about", "About"], ["resume", "Resume"]].map(function (n) {
            return '<a href="' + n[0] + '.html"' + (here === n[0] ? ' aria-current="page"' : "") + ">" + n[1] + "</a>";
          }).join("") +
        "</nav></div></header>";
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    var talk = isHidden("email") ? "Let's talk." : '<a href="' + esc(linkFor("email")) + '">Let\'s talk.</a>';
    footer.outerHTML =
      '<footer class="site-footer"><div class="wrap">' +
        '<p class="footer-big">Got a messy business problem? ' + talk + "</p>" +
        '<ul class="footer-links">' +
          [["email", "Email", ""], ["linkedin", "LinkedIn", ' target="_blank" rel="noopener"'],
            ["github", "GitHub", ' target="_blank" rel="noopener"'], ["resume", "Resume (PDF)", " download"]].map(function (l) {
            return isHidden(l[0]) ? "" : '<li><a href="' + esc(linkFor(l[0])) + '"' + l[2] + ">" + l[1] + "</a></li>";
          }).join("") +
          '<li><a href="privacy.html">Privacy</a></li>' +
        "</ul>" +
        '<p class="footer-small">&copy; ' + new Date().getFullYear() + " " + esc(SITE.name) +
        ". I made this site with Claude Code. The decisions and the mistakes are mine.</p>" +
      "</div></footer>";
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-link]"), function (a) {
    var key = a.getAttribute("data-link");
    if (isHidden(key)) { a.remove(); return; }
    a.setAttribute("href", linkFor(key));
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-my-part]"), function (el) {
    el.textContent = SITE.myPart;
  });

  window.Site = { esc: esc, projects: projects, projectUrl: projectUrl };
})();
