/* ==========================================================================
   EuroChina Auto Group — Business Journey animation
   Scroll-scrubbed cargo ship crossing a world stage, station milestones,
   delivery vehicle and floating stats. GSAP-enhanced with IO fallback.
   ========================================================================== */
(function () {
  "use strict";

  var stage = document.querySelector("[data-journey]");
  if (!stage) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var route = stage.querySelector("#journey-route");
  var carRoute = stage.querySelector("#journey-car-route");
  var ship = stage.querySelector("[data-journey-ship]");
  var car = stage.querySelector("[data-journey-car]");
  var stations = Array.prototype.slice.call(stage.querySelectorAll("[data-jstep]"));
  var chips = Array.prototype.slice.call(stage.querySelectorAll("[data-jchip]"));
  var counter = stage.querySelector("[data-journey-counter]");
  var label = stage.querySelector("[data-journey-label]");

  if (!route) return;

  var names = stations.map(function (s) {
    return s.getAttribute("data-jstep-name") || "";
  });

  function distAlong(path, target) {
    var total = path.getTotalLength();
    var step = total / 200;
    var best = 0;
    var d = Infinity;
    for (var i = 0; i <= 200; i++) {
      var pt = path.getPointAtLength(i * step);
      var dd = Math.hypot(pt.x - target.x, pt.y - target.y);
      if (dd < d) {
        d = dd;
        best = i * step;
      }
    }
    return best;
  }

  var totalLen = route.getTotalLength();
  var stationDists = stations.map(function (s) {
    var cx = parseFloat(s.getAttribute("data-cx"));
    var cy = parseFloat(s.getAttribute("data-cy"));
    return distAlong(route, { x: cx, y: cy });
  });
  var carTotal = carRoute ? carRoute.getTotalLength() : 0;

  function setActive(n) {
    stations.forEach(function (s, i) {
      var active = i === n;
      s.classList.toggle("is-active", active);
      s.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (counter) counter.textContent = String(n + 1).padStart(2, "0") + " / 10";
    if (label && names[n]) label.textContent = names[n];
  }

  var svg = route.ownerSVGElement;
  var VB_W = 1600;
  var VB_H = 560;
  function scaleFactors() {
    var r = svg ? svg.getBoundingClientRect() : { width: 1600, height: 560 };
    return { x: r.width / VB_W || 1, y: r.height / VB_H || 1 };
  }

  function placeAlong(el, path, progress) {
    var s = scaleFactors();
    var pt = path.getPointAtLength(path.getTotalLength() * progress);
    el.style.transform = "translate(" + pt.x * s.x + "px, " + pt.y * s.y + "px)";
  }

  function placeRotated(el, path, progress) {
    var s = scaleFactors();
    var total = path.getTotalLength();
    var p = Math.max(0.0001, Math.min(0.9999, progress));
    var a = path.getPointAtLength(total * (p - 0.001));
    var b = path.getPointAtLength(total * (p + 0.001));
    var ang = (Math.atan2((b.y - a.y) * s.y, (b.x - a.x) * s.x) * 180) / Math.PI;
    el.style.transform = "translate(" + b.x * s.x + "px, " + b.y * s.y + "px) rotate(" + ang + "deg)";
  }

  function apply(progress) {
    progress = Math.max(0, Math.min(1, progress));
    placeRotated(ship, route, progress);

    var active = 0;
    for (var i = 0; i < stationDists.length; i++) {
      if (stationDists[i] / totalLen <= progress) active = i;
    }

    if (carRoute && car) {
      var cp = (progress - 0.8) / 0.2;
      if (cp > 0.05) active = Math.min(9, 7 + Math.floor(cp * 3.01));
    }
    setActive(active);

    chips.forEach(function (chip) {
      var at = parseFloat(chip.getAttribute("data-jchip") || "1");
      chip.classList.toggle("is-visible", progress >= at);
    });

    if (carRoute && car) {
      var cp = (progress - 0.8) / 0.2;
      if (cp <= 0) {
        car.classList.remove("is-moving");
      } else {
        car.classList.add("is-moving");
        placeRotated(car, carRoute, Math.min(cp, 1));
      }
    }
  }

  function initStatic() {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            io.unobserve(en.target);
            var i = 0;
            var timer = setInterval(function () {
              setActive(i);
              i++;
              if (i >= stations.length) {
                clearInterval(timer);
                ship.style.opacity = "1";
                ship.style.transform = "translate(0px, 0px)";
              }
            }, 260);
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(stage);
  }

  if (!reduced && typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    var proxy = { p: 0 };
    ScrollTrigger.create({
      trigger: stage,
      start: "top 78%",
      end: "bottom 62%",
      scrub: 0.8,
      onUpdate: function (self) {
        proxy.p = self.progress;
        apply(self.progress);
      },
    });
    /* Keep ship/car placement in sync on resize */
    window.addEventListener("resize", function () {
      totalLen = route.getTotalLength();
      carTotal = carRoute ? carRoute.getTotalLength() : 0;
      stationDists = stations.map(function (s) {
        return distAlong(route, { x: parseFloat(s.getAttribute("data-cx")), y: parseFloat(s.getAttribute("data-cy")) });
      });
      apply(proxy.p);
    });
    apply(0);
    setActive(0);
  } else {
    initStatic();
  }
})();
