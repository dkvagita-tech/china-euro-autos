/* ==========================================================================
   EuroChina Auto Group — Shared layout (header + footer injection)
   ========================================================================== */
(function () {
  "use strict";

  var BASE = "assets/img/logo.svg";
  var SITE = {
    name: "EuroChina Auto Group",
    phone: "+49 40 5550 1890",
    phoneLink: "tel:+494055501890",
    whatsapp: "+86 138 0000 4455",
    whatsappLink: "https://wa.me/8613800004455",
    email: "sales@eurochinaauto.com",
  };

  var NAV = [
    { href: "index.html", label: "Home", key: "home" },
    {
      label: "Services",
      key: "services",
      children: [
        { href: "services.html", label: "All Services", note: "Overview" },
        { href: "vehicle-sourcing.html", label: "Vehicle Sourcing", note: "Factory direct" },
        { href: "export-process.html", label: "Export & Logistics", note: "End to end" },
        { href: "import-assistance.html", label: "Import Assistance", note: "Duty & customs" },
        { href: "wedding-rental.html", label: "Wedding Car Rental", note: "Luxury fleet" },
        { href: "executive-chauffeur.html", label: "Executive Chauffeur", note: "Corporate" },
        { href: "shipment-tracking.html", label: "Shipment Tracking", note: "Live" },
      ],
    },
    { href: "luxury-fleet.html", label: "Fleet", key: "fleet" },
    { href: "about.html", label: "About", key: "about" },
    { href: "blog.html", label: "Insights", key: "blog" },
    { href: "contact.html", label: "Contact", key: "contact" },
  ];

  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="assets/icons/icons.svg#i-' + name + '"></use></svg>';
  }

  function buildHeader(active) {
    var links = NAV.map(function (item) {
      if (item.children) {
        var children = item.children
          .map(function (c) {
            return '<a href="' + c.href + '"><span>' + c.label + "</span>" + (c.note ? "<i>" + c.note + "</i>" : "") + "</a>";
          })
          .join("");
        var open = item.children.some(function (c) {
          return c.href === active;
        });
        return (
          '<div class="dropdown">' +
          '<a class="nav-link' + (open ? " is-active" : "") + '" href="#" aria-haspopup="true" aria-expanded="false">' +
          item.label +
          icon("chevron-down") +
          "</a>" +
          '<div class="dropdown__menu dropdown__menu--grid">' + children + "</div></div>"
        );
      }
      return '<a class="nav-link' + (item.key === active ? " is-active" : "") + '" href="' + item.href + '">' + item.label + "</a>";
    }).join("");

    var drawerGroups = NAV.map(function (item) {
      if (item.children) {
        var children = item.children
          .map(function (c) {
            return '<a href="' + c.href + '">' + c.label + "</a>";
          })
          .join("");
        return (
          '<div class="d-group">' +
          '<button type="button" aria-expanded="false">' +
          item.label +
          icon("chevron-down") +
          "</button>" +
          '<div class="d-sub">' + children + "</div></div>"
        );
      }
      return '<a href="' + item.href + '">' + item.label + "</a>";
    }).join("");

    document.getElementById("site-header").outerHTML =
      '<header class="site-header">' +
      '<div class="container header-inner">' +
      '<a class="brand" href="index.html" aria-label="EuroChina Auto Group — Home">' +
      '<img class="brand__logo" src="' + BASE + '" alt="">' +
      '<span class="brand__text"><span class="brand__name">EuroChina Auto Group</span><br><span class="brand__sub">Export · Logistics · Luxury</span></span>' +
      "</a>" +
      '<nav class="main-nav" aria-label="Primary">' + links + "</nav>" +
      '<div class="header-actions">' +
      '<a class="btn-call" href="' + SITE.phoneLink + '">' + icon("phone") + '<span class="num">' + SITE.phone + "</span></a>" +
      '<a class="btn btn--gold btn--sm" href="request-quote.html">Request Quote</a>' +
      '<button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-drawer">' +
      '<span class="burger">' + icon("menu") + "</span><span class=\"x\">" + icon("x") + "</span>" +
      "</button>" +
      "</div>" +
      "</div>" +
      "</header>";

    document.getElementById("site-drawer").outerHTML =
      '<div class="drawer__overlay" id="site-drawer-overlay"></div>' +
      '<aside class="drawer" id="site-drawer" aria-label="Mobile menu">' +
      "<nav>" + drawerGroups + "</nav>" +
      '<div class="drawer__cta">' +
      '<a class="btn btn--gold btn--block" href="request-quote.html">Request Quote</a>' +
      '<a class="btn btn--ghost btn--block" href="' + SITE.phoneLink + '">' + icon("phone") + " " + SITE.phone + "</a>" +
      "</div>" +
      "</aside>";
  }

  function buildFooter() {
    var cols = [
      {
        title: "Company",
        links: [
          ["About Us", "about.html"],
          ["Our Services", "services.html"],
          ["Export Process", "export-process.html"],
          ["Luxury Fleet", "luxury-fleet.html"],
          ["Insights", "blog.html"],
          ["Contact", "contact.html"],
        ],
      },
      {
        title: "Services",
        links: [
          ["Vehicle Sourcing", "vehicle-sourcing.html"],
          ["Import Assistance", "import-assistance.html"],
          ["Wedding Car Rental", "wedding-rental.html"],
          ["Executive Chauffeur", "executive-chauffeur.html"],
          ["Shipment Tracking", "shipment-tracking.html"],
          ["Request a Quote", "request-quote.html"],
        ],
      },
    ];

    var html =
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div class="footer-col footer-brand">' +
      '<a class="brand" href="index.html">' +
      '<img class="brand__logo" src="' + BASE + '" alt="">' +
      '<span class="brand__text"><span class="brand__name">EuroChina Auto Group</span><br><span class="brand__sub">Export · Logistics · Luxury</span></span>' +
      "</a>" +
      "<p>International automotive company exporting premium Chinese vehicles to Germany, Europe and the United States — with end-to-end logistics and a luxury chauffeured fleet.</p>" +
      '<form class="footer-newsletter" data-newsletter novalidate>' +
      '<label class="sr-only" for="nl-email">Email address</label>' +
      '<input id="nl-email" type="email" name="email" placeholder="Your email for market updates" autocomplete="email" required>' +
      '<button type="submit">Subscribe</button>' +
      "</form>" +
      '<div class="flex gap-3" style="margin-top:18px">' +
      '<a class="float-btn float-btn--social" style="width:40px;height:40px" href="#" aria-label="LinkedIn">' + icon("linkedin") + "</a>" +
      '<a class="float-btn float-btn--social" style="width:40px;height:40px" href="#" aria-label="Instagram">' + icon("instagram") + "</a>" +
      '<a class="float-btn float-btn--social" style="width:40px;height:40px" href="#" aria-label="YouTube">' + icon("youtube") + "</a>" +
      '<a class="float-btn float-btn--social" style="width:40px;height:40px" href="#" aria-label="X">' + icon("xsocial") + "</a>" +
      "</div>" +
      "</div>";

    cols.forEach(function (col) {
      html += '<div class="footer-col"><h3 class="footer-col__title">' + col.title + "</h3><ul class=\"footer-links\">";
      col.links.forEach(function (l) {
        html += '<li><a href="' + l[1] + '">' + l[0] + "</a></li>";
      });
      html += "</ul></div>";
    });

    html +=
      '<div class="footer-col"><h3 class="footer-col__title">Head Office</h3>' +
      '<div class="footer-links">' +
      '<a href="contact.html">' + icon("pin") + ' No. 1199 Century Avenue, Pudong, Shanghai, China</a>' +
      '<a href="' + SITE.phoneLink + '">' + icon("phone") + " " + SITE.phone + "</a>" +
      '<a href="mailto:' + SITE.email + '">' + icon("mail") + " " + SITE.email + "</a>" +
      '<a href="' + SITE.whatsappLink + '">' + icon("whatsapp") + " WhatsApp: " + SITE.whatsapp + "</a>" +
      '<span>' + icon("clock") + " Mon–Sat 09:00–19:00 CET</span>" +
      "</div>" +
      '<div class="flex gap-3" style="margin-top:18px">' +
      '<a class="badge badge--green" href="testimonials.html">' + icon("star") + " 4.9 · 2,400+ reviews</a>" +
      "</div>" +
      "</div></div>";

    html +=
      '<div class="footer-bottom">' +
      "<span>© <span data-year></span> EuroChina Auto Group GmbH. All rights reserved.</span>" +
      "<nav aria-label=\"Legal\">" +
      '<a href="privacy-policy.html">Privacy Policy</a>' +
      '<a href="terms.html">Terms &amp; Conditions</a>' +
      '<a href="shipment-tracking.html">Track a Shipment</a>' +
      "</nav>" +
      "</div></div>";

    document.getElementById("site-footer").outerHTML =
      '<footer class="site-footer"><div class="aurora" aria-hidden="true"><div class="aurora__orb aurora__orb--gold" style="top:-200px;right:-100px"></div><div class="aurora__orb aurora__orb--cyan" style="bottom:-220px;left:-140px"></div></div>' +
      html +
      "</footer>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.getElementById("site-header");
    var footer = document.getElementById("site-footer");
    if (header) buildHeader(header.getAttribute("data-active") || "");
    if (footer) buildFooter();
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });
})();
