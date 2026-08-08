/* ==========================================================================
   EuroChina Auto Group — Core interactions
   Navigation, reveal engine, counters, accordion, tabs, sliders, wizards,
   forms, ripple, floating actions, tracking simulation, helpers
   ========================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  /* ---------- Helpers ---------- */
  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }
  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }
  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  /* ---------- Loader ---------- */
  function initLoader() {
    var loader = $(".loader");
    if (!loader) return;
    window.addEventListener("load", function () {
      setTimeout(function () {
        loader.classList.add("is-done");
        setTimeout(function () {
          loader.parentNode && loader.parentNode.removeChild(loader);
        }, 700);
      }, 350);
    });
    setTimeout(function () {
      loader.classList.add("is-done");
    }, 5000);
  }

  /* ---------- Header state + progress ---------- */
  function initHeader() {
    var header = $(".site-header");
    var progress = $(".scroll-progress");
    if (!header) return;
    var onScroll = function () {
      var y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 20);
      if (progress) {
        var h = document.documentElement;
        var max = h.scrollHeight - h.clientHeight;
        progress.style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile drawer ---------- */
  function initDrawer() {
    var toggle = $(".nav-toggle");
    var drawer = $("#site-drawer");
    var overlay = $("#site-drawer-overlay");
    if (!toggle || !drawer) return;

    var close = function () {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      drawer.classList.remove("is-open");
      overlay && overlay.classList.remove("is-open");
      document.body.style.overflow = "";
    };
    var open = function () {
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      drawer.classList.add("is-open");
      overlay && overlay.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };

    toggle.addEventListener("click", function () {
      if (drawer.classList.contains("is-open")) close();
      else open();
    });
    if (overlay) overlay.addEventListener("click", close);

    $$(".d-group > button", drawer).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sub = btn.nextElementSibling;
        var open = sub.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) {
          var max = sub.scrollHeight;
          sub.style.maxHeight = max + "px";
        } else {
          sub.style.maxHeight = "0";
        }
      });
    });

    $$("a", drawer).forEach(function (a) {
      a.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    /* Keyboard focus on header dropdowns */
    $$(".dropdown > a").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var open = link.getAttribute("aria-expanded") === "true";
        link.setAttribute("aria-expanded", String(!open));
      });
      link.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
          link.setAttribute("aria-expanded", "true");
          var first = link.nextElementSibling && link.nextElementSibling.querySelector("a");
          if (first) first.focus();
          e.preventDefault();
        }
      });
      link.nextElementSibling &&
        $$("a", link.nextElementSibling).forEach(function (item, i, arr) {
          item.addEventListener("keydown", function (e) {
            if (e.key === "ArrowDown" || e.key === "Tab") {
              var next = arr[i + 1];
              if (next) {
                e.preventDefault();
                next.focus();
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                link.focus();
              }
            } else if (e.key === "ArrowUp" || e.key === "Shift+Tab") {
              e.preventDefault();
              var prev = arr[i - 1];
              if (prev) prev.focus();
              else link.focus();
            } else if (e.key === "Escape") {
              link.setAttribute("aria-expanded", "false");
              link.focus();
            }
          });
        });
    });
  }

  /* ---------- Reveal engine ---------- */
  function initReveal() {
    var items = $$("[data-reveal]");
    if (!items.length) return;

    if (reduced) {
      items.forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    if (hasGsap) {
      gsap.registerPlugin(ScrollTrigger);
      var map = { left: -36, right: 36, zoom: 0.94, up: 26 };
      gsap.set(items, function (i) {
        var v = items[i].getAttribute("data-reveal") || "up";
        return { autoAlpha: 0, x: map[v] || 0, y: v === "up" || !map[v] ? 26 : 0 };
      });
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.09,
            overwrite: true,
          });
        },
      });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.classList.add("is-revealed");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      items.forEach(function (el) {
        io.observe(el);
      });
    }
  }

  /* ---------- Counters ---------- */
  function initCounters() {
    var els = $$("[data-count]");
    if (!els.length) return;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          var el = en.target;
          var to = parseFloat(el.getAttribute("data-count"));
          var dur = parseInt(el.getAttribute("data-duration") || "1600", 10);
          var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
          if (reduced) {
            el.textContent = to.toFixed(dec);
            return;
          }
          var start = performance.now();
          var tick = function (now) {
            var p = clamp((now - start) / dur, 0, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (to * eased).toFixed(dec);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Accordion ---------- */
  function initAccordions() {
    $$("[data-accordion]").forEach(function (root) {
      var items = $$(".acc-item", root);
      var multi = root.getAttribute("data-multi") === "true";
      items.forEach(function (item) {
        var head = $(".acc-head", item);
        var body = $(".acc-body", item);
        if (!head || !body) return;
        head.addEventListener("click", function () {
          var isOpen = item.getAttribute("data-open") === "true";
          if (!multi) {
            items.forEach(function (other) {
              if (other !== item) {
                other.setAttribute("data-open", "false");
                other.querySelector(".acc-head").setAttribute("aria-expanded", "false");
                $(".acc-body", other).style.maxHeight = "0px";
              }
            });
          }
          item.setAttribute("data-open", String(!isOpen));
          head.setAttribute("aria-expanded", String(!isOpen));
          body.style.maxHeight = isOpen ? "0px" : body.scrollHeight + "px";
        });
        head.setAttribute("aria-expanded", "false");
      });
      if (root.getAttribute("data-open-first") === "true" && items[0]) {
        items[0].querySelector(".acc-head").click();
      }
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    $$("[data-tabs]").forEach(function (root) {
      var btns = $$("[data-tab]", root);
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          btns.forEach(function (b) {
            b.classList.toggle("is-active", b === btn);
            b.setAttribute("aria-selected", b === btn ? "true" : "false");
          });
          var panelId = btn.getAttribute("data-tab");
          $$(".tab-panel", root).forEach(function (p) {
            p.classList.toggle("is-active", p.id === panelId);
          });
        });
      });
      var first = $(".tab-panel.is-active", root) || $(".tab-panel", root);
      var firstBtn = $(".tab-btn.is-active", root);
      if (!firstBtn && btns[0]) {
        btns[0].classList.add("is-active");
        btns[0].setAttribute("aria-selected", "true");
      }
      if (!first) {
        var fp = $$(".tab-panel", root)[0];
        if (fp) fp.classList.add("is-active");
      }
      /* Deep-link to a panel via location hash */
      if (window.location.hash) {
        var target = window.location.hash.slice(1);
        var panel = document.getElementById(target);
        if (panel && root.contains(panel)) {
          btns.forEach(function (b) {
            var active = b.getAttribute("data-tab") === target;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", active ? "true" : "false");
          });
          $$(".tab-panel", root).forEach(function (p) {
            p.classList.toggle("is-active", p.id === target);
          });
        }
      }
    });
  }

  /* ---------- Slider ---------- */
  function initSliders() {
    $$("[data-slider]").forEach(function (root) {
      var viewport = $(".slider__viewport", root);
      var track = $(".slider__track", root);
      var slides = $$(".slide", track);
      if (!viewport || !track || slides.length < 2) return;

      var perView = 1;
      function computePerView() {
        var w = root.offsetWidth;
        if (w >= 1280) perView = 3;
        else if (w >= 900) perView = 2;
        else perView = 1;
      }
      var index = 0;
      var pages = 0;

      function layout() {
        computePerView();
        pages = Math.max(1, slides.length - perView + 1);
        index = clamp(index, 0, pages - 1);
        slides.forEach(function (s) {
          s.style.flexBasis = 100 / perView + "%";
        });
        go();
      }

      function go() {
        track.style.transform = "translateX(-" + index * (100 / perView) + "%)";
        $$(".slider__dot", root).forEach(function (d, i) {
          d.classList.toggle("is-active", i === index);
        });
      }

      var dots = $(".slider__nav", root);
      if (dots) dots.innerHTML = "";
      for (var i = 0; i < slides.length; i++) {
        var d = document.createElement("button");
        d.type = "button";
        d.className = "slider__dot";
        d.setAttribute("aria-label", "Go to slide " + (i + 1));
        d.addEventListener("click", function (idx) {
          return function () {
            index = idx;
            go();
          };
        }(i));
        if (dots) dots.appendChild(d);
      }

      var prev = root.querySelector("[data-slider-prev]");
      var next = root.querySelector("[data-slider-next]");
      if (prev) prev.addEventListener("click", function () {
        index = (index - 1 + pages) % pages;
        go();
      });
      if (next) next.addEventListener("click", function () {
        index = (index + 1) % pages;
        go();
      });

      /* Touch / drag */
      var startX = 0,
        dx = 0,
        dragging = false;
      track.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && root.offsetWidth > 720) return;
        dragging = true;
        startX = e.clientX;
        track.style.transition = "none";
        track.setPointerCapture(e.pointerId);
      });
      track.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        dx = e.clientX - startX;
        var base = -index * (100 / perView);
        track.style.transform = "translateX(calc(" + base + "% + " + dx + "px))";
      });
      track.addEventListener("pointerup", function (e) {
        if (!dragging) return;
        dragging = false;
        track.style.transition = "";
        if (Math.abs(dx) > 40) {
          index = dx < 0 ? Math.min(index + 1, pages - 1) : Math.max(index - 1, 0);
        }
        dx = 0;
        go();
      });

      /* Autoplay */
      var autoplay = root.getAttribute("data-autoplay");
      if (autoplay && !reduced) {
        setInterval(function () {
          if (root.matches(":hover")) return;
          index = (index + 1) % pages;
          go();
        }, parseInt(autoplay, 10) || 6000);
      }

      window.addEventListener("resize", layout);
      layout();
    });
  }

  /* ---------- Wizard ---------- */
  function initWizards() {
    $$("[data-wizard]").forEach(function (root) {
      var panels = $$(".wizard__panel", root);
      var dots = $$(".wizard__dot", root);
      var idx = 0;

      function show(i, dir) {
        idx = clamp(i, 0, panels.length - 1);
        panels.forEach(function (p, n) {
          p.classList.toggle("is-active", n === idx);
          p.style.animationDirection = dir === "back" ? "reverse" : "normal";
        });
        dots.forEach(function (d, n) {
          d.classList.toggle("is-active", n <= idx);
        });
        root.querySelectorAll(".wizard__panel.is-active [data-reveal]").forEach(function (el) {
          el.classList.add("is-revealed");
        });
      }

      function validatePanel() {
        var panel = panels[idx];
        var ok = true;
        $$("[required]", panel).forEach(function (input) {
          if (!validateField(input)) ok = false;
        });
        return ok;
      }

      $$("[data-wiz-next]", root).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (!validatePanel()) return;
          show(idx + 1, "next");
        });
      });
      $$("[data-wiz-back]", root).forEach(function (btn) {
        btn.addEventListener("click", function () {
          show(idx - 1, "back");
        });
      });
      if (dots.length) dots.forEach(function (d, n) {
        d.title = "Step " + (n + 1);
      });
      show(0);
    });
  }

  /* ---------- Forms ---------- */
  function validateField(input) {
    var field = input.closest(".field");
    var value = input.value.trim();
    var ok = true;

    if (input.required && !value) ok = false;
    if (ok && input.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) ok = false;
    if (ok && input.hasAttribute("minlength") && value.length < parseInt(input.getAttribute("minlength"), 10)) ok = false;
    if (ok && input.type === "tel" && value && !/^[+\d][\d\s\-()]{6,}$/.test(value)) ok = false;

    if (field) {
      field.classList.toggle("is-invalid", !ok && value !== "" ? true : !ok);
      field.classList.toggle("is-valid", ok && value !== "");
    }
    input.setAttribute("aria-invalid", String(!ok));
    return ok;
  }

  function initForms() {
    $$("input, select, textarea").forEach(function (input) {
      if (input.type === "checkbox" || input.type === "submit") return;
      input.addEventListener("blur", function () {
        if (input.value.trim()) validateField(input);
      });
      input.addEventListener("input", function () {
        var field = input.closest(".field");
        if (field && field.classList.contains("is-invalid")) validateField(input);
      });
    });

    $$("[data-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;
        $$("[required]", form).forEach(function (input) {
          if (!validateField(input)) ok = false;
        });
        if (!ok) return;
        var btn = $("[type='submit']", form);
        var original = btn ? btn.innerHTML : "";
        if (btn) {
          btn.disabled = true;
          btn.innerHTML = '<span class="skeleton" style="width:120px;height:16px;border-radius:8px;display:inline-block;margin-inline:auto"></span>';
        }
        var submitFn = form.getAttribute("data-fake-submit") !== "false";
        var done = function () {
          if (btn) {
            btn.disabled = false;
            btn.innerHTML = original;
          }
          var success = form.parentNode.querySelector("[data-form-success]");
          if (success) {
            success.classList.remove("hidden");
            success.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          if (submitFn && !success) {
            form.innerHTML =
              '<div class="glass-card glass-card--pad text-center" style="padding:48px 24px" data-form-success>' +
              '<div class="orb-badge" style="margin-inline:auto"><svg class="icon"><use href="assets/icons/icons.svg#i-check"></use></svg></div>' +
              '<h3 class="mt-4" style="font-size:26px">Thank you</h3>' +
              '<p class="text-2 mt-2">Your request has been received. Our team will contact you within one business day.</p>' +
              '<a class="btn btn--gold btn--sm mt-4" href="index.html">Back to home</a>' +
              "</div>";
          }
        };
        if (submitFn) setTimeout(done, 1400);
        else done();
      });
    });

    $$("[data-newsletter]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = $("input[type='email']", form);
        if (!input || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
          input.setAttribute("aria-invalid", "true");
          input.style.borderColor = "var(--red)";
          return;
        }
        form.classList.add("is-ok");
        input.value = "Subscribed ✓";
        form.querySelector("button").textContent = "Done";
        input.disabled = true;
      });
    });

    $$("[data-track]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = $("[required]", form);
        if (!validateField(input)) return;
        var result = form.closest(".container").querySelector("[data-track-result]");
        if (result) {
          result.classList.remove("is-hidden");
          result.setAttribute("data-reveal", "up");
          result.classList.add("is-revealed");
          result.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    $$("[data-quote]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var panel = $(".wizard__panel.is-active", form);
        var ok = true;
        if (panel) {
          $$("[required]", panel).forEach(function (input) {
            if (!validateField(input)) ok = false;
          });
        }
        if (!ok) return;
        form.innerHTML =
          '<div class="glass-card glass-card--pad text-center" data-form-success style="padding:48px 24px">' +
          '<div class="orb-badge" style="margin-inline:auto"><svg class="icon"><use href="assets/icons/icons.svg#i-check"></use></svg></div>' +
          '<h3 class="mt-4" style="font-size:26px">Request received</h3>' +
          '<p class="text-2 mt-2">We\u2019re preparing your quote. Expect pricing and a timeline within 24 hours.</p>' +
          '<a class="btn btn--gold btn--sm mt-4" href="index.html">Back to home</a>' +
          "</div>";
      });
    });
  }

  /* ---------- Ripple ---------- */
  function initRipple() {
    $$(".btn").forEach(function (btn) {
      btn.addEventListener("pointerdown", function (e) {
        if (btn.classList.contains("btn--block")) return;
        var rect = btn.getBoundingClientRect();
        var span = document.createElement("span");
        span.className = "btn__ripple";
        var size = Math.max(rect.width, rect.height);
        span.style.width = span.style.height = size + "px";
        span.style.left = e.clientX - rect.left - size / 2 + "px";
        span.style.top = e.clientY - rect.top - size / 2 + "px";
        btn.appendChild(span);
        setTimeout(function () {
          span.remove();
        }, 650);
      });
    });
  }

  /* ---------- Floating conversion bar + back to top ---------- */
  function initFloating() {
    var conv = $(".conv-bar");
    var top = $(".back-top");
    var hero = $(".hero");
    if (hero && conv) {
      var shown = false;
      var onScroll = function () {
        if (window.scrollY > hero.offsetHeight * 0.85 && !shown) {
          shown = true;
          conv.classList.add("is-visible");
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    if (top) {
      var onScroll2 = function () {
        top.classList.toggle("is-visible", window.scrollY > 600);
      };
      window.addEventListener("scroll", onScroll2, { passive: true });
      top.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------- Copy to clipboard ---------- */
  function initCopy() {
    $$("[data-copy]").forEach(function (el) {
      el.addEventListener("click", function () {
        var text = el.getAttribute("data-copy");
        var done = function () {
          var old = el.innerHTML;
          el.innerHTML = "Copied";
          setTimeout(function () {
            el.innerHTML = old;
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done);
        } else {
          var ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          done();
        }
      });
    });
  }

  /* ---------- Shipment tracking simulation ---------- */
  function initTracking() {
    var form = $("[data-track-form]");
    var results = $("[data-track-results]");
    if (!form || !results) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var id = $("input[name='tracking']", form).value.trim().toUpperCase();
      if (!id) return;
      results.classList.remove("hidden");
      results.setAttribute("aria-live", "polite");
      $("[data-track-id]", results).textContent = id;
      /* Simulate live refresh */
      var progress = $("[data-track-progress]", results);
      if (progress) {
        var labels = ["Documentation", "Customs Clearance", "Ocean Shipping", "Arrived at Destination"];
        var n = 0;
        progress.setAttribute("aria-live", "polite");
        var timer = setInterval(function () {
          n++;
          if (n >= labels.length) {
            clearInterval(timer);
            return;
          }
          $("[data-track-last]", results).textContent = labels[n];
        }, 2600);
      }
      results.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- Lottie ---------- */
  function initLottie() {
    if (typeof window.lottie === "undefined") return;
    $$("[data-lottie]").forEach(function (el) {
      try {
        lottie.loadAnimation({
          container: el,
          renderer: "svg",
          loop: el.getAttribute("data-loop") !== "false",
          autoplay: el.getAttribute("data-autoplay") !== "false",
          path: el.getAttribute("data-lottie"),
        });
      } catch (err) {
        /* ignore */
      }
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initLoader();
    initHeader();
    initDrawer();
    initReveal();
    initCounters();
    initAccordions();
    initTabs();
    initSliders();
    initWizards();
    initForms();
    initRipple();
    initFloating();
    initCopy();
    initTracking();
    initLottie();
  });
})();
