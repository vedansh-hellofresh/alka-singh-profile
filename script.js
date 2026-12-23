/* Builds the page from content.js. You should not need to edit this file. */
(function () {
  "use strict";
  var C = window.SITE_CONTENT;
  var main = document.getElementById("main");
  var nav = document.getElementById("site-nav");
  var navLinks = [];

  /* h("p.note", {id: "x"}, child, child...) creates an element safely. */
  function h(spec, attrs) {
    var parts = spec.split(".");
    var el = document.createElement(parts[0]);
    if (parts.length > 1) el.className = parts.slice(1).join(" ");
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] !== "" && attrs[k] != null) el.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, child) {
    if (Array.isArray(child)) child.forEach(function (c) { add(el, c); });
    else if (child) el.append(child);
  }
  function mailto(c) {
    return "mailto:" + c.email + (c.emailSubject ? "?subject=" + encodeURIComponent(c.emailSubject) : "");
  }
  function has(list) { return Array.isArray(list) && list.length > 0; }

  var ICONS = {
    mail: "M3 6h18v12H3zM3 7l9 7 9-7",
    phone: "M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z",
    link: "M9 5H5v14h14v-4M13 4h7v7M20 4l-9 9",
  };
  function icon(name) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "icon");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", ICONS[name]);
    svg.append(path);
    return svg;
  }

  function section(id, heading, navLabel, className, body) {
    var el = h("section" + (className ? "." + className : ""), { id: id, "aria-labelledby": id + "-h" },
      h("div.wrap.split", null,
        h("h2", { id: id + "-h" }, heading),
        h("div.body", null, body)));
    main.append(el);
    if (navLabel) navLinks.push([id, navLabel]);
  }

  /* Hides list items after the first few behind a "Show all" button. */
  function more(list, count, label) {
    var extra = count ? Array.prototype.slice.call(list.children, Math.max(count, 0)) : [];
    if (!extra.length) return list;
    extra.forEach(function (li) { li.classList.add("extra"); });
    list.id = list.id || "list-" + (more.n = (more.n || 0) + 1);
    var b = h("button.more", { type: "button", "aria-expanded": "false", "aria-controls": list.id }, label || "Show all " + list.children.length);
    b.addEventListener("click", function () {
      var open = list.classList.toggle("open");
      b.setAttribute("aria-expanded", String(open));
      b.textContent = open ? "Show fewer" : label || "Show all " + list.children.length;
      if (open) { extra[0].tabIndex = -1; extra[0].focus({ preventScroll: true }); }
      else b.scrollIntoView({ block: "center" });
    });
    return [list, b];
  }
  function linked(text, url) { return url ? h("a", { href: url, rel: "noopener" }, text) : text; }

  /* year | title / place rows */
  function rows(items, className) {
    return h("ul.rows" + (className || ""), null, items.map(function (i) {
      return h("li", null,
        h("span.year", null, i.year),
        h("div", null, h("p.title", null, linked(i.title, i.url)), h("p.meta", null, i.place), i.text && h("p", null, i.text)));
    }));
  }
  function pairs(heading, items) {
    if (!has(items)) return null;
    return h("div.block", null, h("h3", null, heading),
      more(h("dl.pairs", null, items.map(function (i) {
        return h("div", null, h("dt", null, i.name), h("dd", null, i.role));
      })), 3));
  }
  function works(heading, items, count) {
    if (!has(items)) return null;
    return h("div.block", null, h("h3", null, heading),
      more(h("ul.works", null, items.map(function (i) {
        return h("li", null, h("p.title", null, linked(i.title, i.url)), h("p.meta", null, i.detail));
      })), count));
  }

  /* index.html carries a short plain version for search engines; replace it. */
  main.replaceChildren();

  /* ---------- Hero ---------- */
  var p = C.person;
  var initials = p.name.split(/\s+/).map(function (w) { return w[0]; }).join("");
  var frame = h("div.frame", null, p.portrait.src
    ? h("img", { src: p.portrait.src, alt: p.portrait.alt, width: p.portrait.width, height: p.portrait.height, fetchpriority: "high" })
    : h("div.monogram", { role: "img", "aria-label": p.name + ", portrait to follow" }, initials));
  main.append(h("section.hero", { id: "top", "aria-labelledby": "name" },
    h("div.wrap.hero-grid", null,
      h("div.hero-text", null,
        h("p.eyebrow", null, p.schoolLogo && h("img.crest", { src: p.schoolLogo, alt: "", width: 77, height: 97 }), h("span", null, p.eyebrow)),
        h("h1", { id: "name" }, p.name),
        p.tagline && h("p.tagline", null, p.tagline),
        h("div.actions", null,
          h("a.button", { href: C.speakerKit ? "#invite" : "#contact" }, "Invite to speak"),
          h("a.button.quiet", { href: "#message" }, "Read her message"))),
      frame)));

  /* ---------- Proof strip ---------- */
  if (has(C.proof)) {
    main.append(h("section.proof", { "aria-label": "At a glance" },
      h("ul.wrap", null, C.proof.map(function (s) {
        return h("li", null, h("a", { href: s.href }, s.value), h("p", null, s.label));
      }))));
  }

  /* ---------- Message ---------- */
  var m = C.message;
  if (m && has(m.before)) {
    section("message", m.heading, "Message", "message", [
      h("p.lead", null, m.lead),
      m.before.map(function (t) { return h("p", null, t); }),
      m.pullQuote && h("blockquote.pull", null, h("p", null, m.pullQuote)),
      m.after.map(function (t) { return h("p", null, t); }),
      m.signature && h("p.signature", null, m.signature),
    ]);
  }

  /* ---------- Snapshot ---------- */
  if (has(C.snapshot)) {
    main.append(h("section.snapshot", { "aria-label": "Leadership snapshot" },
      h("dl.wrap", null, C.snapshot.map(function (s) {
        return h("div", null, h("dt", null, s.value), h("dd", null, s.label));
      }))));
  }

  /* ---------- Journey ---------- */
  var j = C.journey;
  if (j && has(j.items)) {
    section("journey", j.heading, "Career", "", [
      h("div", null, more(h("ol.timeline", null, j.items.map(function (i) {
        return h("li", null,
          i.when && h("p.when", null, i.when),
          h("h3", null, i.title), h("p.meta", null, i.place), i.text && h("p", null, i.text));
      })), 3, "Show earlier roles")),
      h("div.columns", null, pairs(j.affiliationsHeading, j.affiliations), pairs(j.boardHeading, j.board)),
    ]);
  }

  /* ---------- Education ---------- */
  var e = C.education;
  if (e && has(e.degrees)) {
    section("education", e.heading, "Education", "tint", [
      rows(e.degrees, ".large"),
      has(e.training) && h("div.block", null, h("h3", null, e.trainingHeading), more(rows(e.training), e.show)),
    ]);
  }

  /* ---------- Initiatives ---------- */
  var n = C.initiatives;
  if (n && has(n.groups)) {
    section("initiatives", n.heading, "Initiatives", "", [
      n.intro && h("p.lead", null, n.intro),
      has(n.stories) && h("ul.stories", null, n.stories.map(function (i) {
        return h("li", null,
          h("h3", null, i.name, i.since && h("span.since", null, " since " + i.since)),
          h("p.why", null, i.why), h("p", null, i.what), h("p.result", null, i.result));
      })),
      h("div", null, more(h("div.groups", null, n.groups.map(function (g) {
        return h("div.group", null, h("h3", null, g.title),
          h("ul", null, g.items.map(function (i) {
            return h("li", null,
              h("h4", null, i.name, i.since && h("span.since", null, " since " + i.since)),
              h("p", null, i.text));
          })));
      })), has(n.stories) ? -n.groups.length : 0, n.moreLabel)),
    ]);
  }

  /* ---------- Awards ---------- */
  var a = C.awards;
  if (a && has(a.items)) {
    section("awards", a.heading, "Awards", "dark", [
      h("div", null, more(rows(a.items, ".large"), a.show)),
      has(a.school) && h("div.block", null, h("h3", null, a.schoolHeading),
        h("ul.plain", null, a.school.map(function (t) { return h("li", null, t); }))),
    ]);
  }

  /* ---------- Speaking and publications ---------- */
  var s = C.speaking;
  if (s && (has(s.talks) || has(s.books) || has(s.articles))) {
    section("speaking", s.heading, "Speaking", "", [
      s.feature && h("div.feature", null, h("p.feature-title", null, s.feature.title), h("p.meta", null, s.feature.place)),
      has(s.talks) && h("div.block", null, h("h3", null, s.talksHeading), more(rows(s.talks), s.show)),
      h("div.columns", null, works(s.booksHeading, s.books), works(s.curriculumHeading, s.curriculum, 3)),
      works(s.articlesHeading, s.articles, 2),
    ]);
  }

  /* ---------- Gallery with lightbox (hidden while empty) ---------- */
  var g = C.gallery;
  if (g && has(g.items)) {
    var big = h("img", { alt: "" });
    var caption = h("p", { "aria-live": "polite" });
    var index = 0;
    var show = function (i) {
      index = (i + g.items.length) % g.items.length;
      big.src = g.items[index].src;
      big.alt = g.items[index].alt;
      caption.textContent = g.items[index].caption || "";
    };
    var control = function (label, fn) {
      var b = h("button", { type: "button" }, label);
      b.addEventListener("click", fn);
      return b;
    };
    var box = h("dialog.lightbox", { "aria-label": "Photo viewer" }, big, caption,
      h("div.controls", null,
        g.items.length > 1 && control("Previous", function () { show(index - 1); }),
        g.items.length > 1 && control("Next", function () { show(index + 1); }),
        control("Close", function () { box.close(); })));
    box.addEventListener("click", function (ev) { if (ev.target === box) box.close(); });
    box.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") show(index - 1);
      if (ev.key === "ArrowRight") show(index + 1);
    });
    section("gallery", g.heading, "Gallery", "tint", h("ul.gallery", null, g.items.map(function (i, k) {
      var b = h("button", { type: "button", "aria-label": "View larger: " + i.alt }, h("img", { src: i.src, alt: "", loading: "lazy" }));
      b.addEventListener("click", function () { show(k); box.showModal(); });
      return h("li", null, b, i.caption && h("p.meta", null, i.caption));
    })));
    document.body.append(box);
  }

  /* ---------- Testimonials (hidden while empty) ---------- */
  var t = C.testimonials;
  if (t && has(t.items)) {
    section("testimonials", t.heading, "", "", t.items.map(function (i) {
      return h("figure.testimonial", null, h("blockquote", null, h("p", null, i.quote)),
        h("figcaption.meta", null, [i.name, i.role].filter(Boolean).join(", ")));
    }));
  }

  /* ---------- Speaker kit ---------- */
  var k = C.speakerKit;
  if (k) {
    section("invite", k.heading, "Invite", "", [
      k.intro && h("p.lead", null, k.intro),
      has(k.topics) && h("div.block", null, h("h3", null, k.topicsHeading),
        h("ul.plain", null, k.topics.map(function (x) { return h("li", null, x); }))),
      has(k.bios) && h("div", null, more(h("div.bios", null, k.bios.map(function (bio) {
        var copy = h("button.more", { type: "button" }, "Copy " + bio.title.toLowerCase());
        var said = h("span.copied", { role: "status" });
        copy.addEventListener("click", function () {
          navigator.clipboard.writeText(bio.text).then(
            function () { said.textContent = "Copied"; setTimeout(function () { said.textContent = ""; }, 2500); },
            function () { said.textContent = "Please select the text and copy it"; });
        });
        return h("div.block.bio", null, h("h3", null, bio.title), h("p", null, bio.text), copy, said);
      })), 1, "Show full bio")),
      has(k.photos) && h("div.block", null, h("h3", null, k.photosHeading),
        h("ul.downloads", null, k.photos.map(function (x) {
          return h("li", null, h("a", { href: x.src, download: "" },
            h("img", { src: x.src, alt: "", loading: "lazy" }), h("span", null, x.label)));
        }))),
      C.contact && h("div.actions", null, h("a.button", { href: C.contact.email ? mailto(C.contact) : C.contact.linkedin || "#contact" }, C.contact.email || !C.contact.linkedin ? "Send an invitation" : "Invite on LinkedIn")),
    ]);
  }

  /* ---------- Contact ---------- */
  var c = C.contact;
  if (c) {
    section("contact", c.heading, "Contact", "tint", [
      c.intro && h("p.lead", null, c.intro),
      h("div.columns", null,
        has(c.address) && h("address", null,
          p.schoolLogo && h("img.crest", { src: p.schoolLogo, alt: c.addressName + " crest", width: 77, height: 97 }),
          h("strong", null, c.addressName),
          c.address.map(function (line) { return h("span", null, line); }),
          c.officeHours && h("span.hours", null, "Office hours: " + c.officeHours)),
        h("ul.links", null,
          c.email && h("li", null, h("a", { href: mailto(c) }, icon("mail"), c.email)),
          c.phone && h("li", null, h("a", { href: "tel:" + c.phone.replace(/[^+\d]/g, "") }, icon("phone"), c.phone)),
          c.linkedin && h("li", null, h("a", { href: c.linkedin, rel: "noopener me" }, icon("link"), "Alka Singh on LinkedIn")))),
    ]);
  }

  /* ---------- Footer ---------- */
  document.querySelector(".site-footer .wrap").append(
    h("p", null, "© " + new Date().getFullYear() + " " + p.name),
    h("a", { href: "#top" }, "Back to top"));

  /* ---------- Optional visitor counts ---------- */
  var code = C.analytics && C.analytics.goatcounter;
  if (code && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    document.body.append(h("script", { async: "async", src: "https://gc.zgo.at/count.js", "data-goatcounter": "https://" + code + ".goatcounter.com/count" }));
  }

  /* ---------- Navigation ---------- */
  var button = document.querySelector(".menu-button");
  navLinks.forEach(function (l) {
    nav.firstElementChild.append(h("li", null, h("a", { href: "#" + l[0] }, l[1])));
  });
  function setMenu(open) {
    button.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  }
  button.addEventListener("click", function () { setMenu(button.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (ev) { if (ev.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && button.getAttribute("aria-expanded") === "true") { setMenu(false); button.focus(); }
  });
  document.addEventListener("click", function (ev) { if (!ev.target.closest(".site-header")) setMenu(false); });
  document.querySelector(".site-header").addEventListener("focusout", function (ev) {
    if (ev.relatedTarget && !ev.currentTarget.contains(ev.relatedTarget)) setMenu(false);
  });

  /* Sections are created after load, so honour a #section link in the URL. */
  if (location.hash.length > 1) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  if ("IntersectionObserver" in window) {
    var links = nav.querySelectorAll("a");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) {
          if (l.getAttribute("href") === "#" + en.target.id) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-30% 0px -65% 0px" });
    main.querySelectorAll("section[id]").forEach(function (el) { spy.observe(el); });

    /* Gentle fade-up, only for content that starts below the fold. */
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var fade = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.remove("waiting"); fade.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      main.querySelectorAll(".body > *, .snapshot dl").forEach(function (el) {
        if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("reveal", "waiting"); fade.observe(el); }
      });
    }
  }
})();
