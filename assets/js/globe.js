/* ==========================================================================
   EuroChina Auto Group — Interactive dot-globe (Global Coverage)
   Three.js scene with animated shipping arcs. Graceful no-JS fallback.
   ========================================================================== */
(function () {
  "use strict";

  var canvasHost = document.querySelector("[data-globe]");
  if (!canvasHost || typeof window.THREE === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var width = canvasHost.clientWidth || 520;
  var height = canvasHost.clientHeight || 520;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.z = 3.4;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch (e) {
    return;
  }
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  canvasHost.appendChild(renderer.domElement);

  var group = new THREE.Group();
  scene.add(group);

  /* ---- Dot sphere ---- */
  var radius = 1;
  var dots = [];
  var N = 900;
  var golden = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++) {
    var y = 1 - (i / (N - 1)) * 2;
    var r = Math.sqrt(1 - y * y);
    var theta = golden * i;
    dots.push(Math.cos(theta) * r, y, Math.sin(theta) * r);
  }
  var geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(dots, 3));
  var mat = new THREE.PointsMaterial({
    color: 0xd8b25a,
    size: 0.012,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    sizeAttenuation: true,
  });
  var points = new THREE.Points(geo, mat);
  group.add(points);

  /* Subtle wireframe shell */
  var shell = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.985, 48, 48),
    new THREE.MeshBasicMaterial({ color: 0x59c4f5, wireframe: true, transparent: true, opacity: 0.06 })
  );
  group.add(shell);

  /* ---- Coordinates ---- */
  function latLon(x, y, r) {
    var phi = ((90 - x) * Math.PI) / 180;
    var theta = ((y + 180) * Math.PI) / 180;
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    );
  }

  var shanghai = latLon(31.23, 121.47, radius);
  var cities = [
    { name: "Hamburg", lat: 53.55, lon: 9.99, gold: true },
    { name: "Rotterdam", lat: 51.92, lon: 4.47, gold: true },
    { name: "Frankfurt", lat: 50.11, lon: 8.68, gold: true },
    { name: "Los Angeles", lat: 34.05, lon: -118.24, gold: true },
    { name: "Dubai", lat: 25.2, lon: 55.27, gold: false },
  ];

  /* City markers */
  cities.forEach(function (c) {
    var pos = latLon(c.lat, c.lon, radius * 1.015);
    var marker = new THREE.Mesh(
      new THREE.SphereGeometry(0.02, 12, 12),
      new THREE.MeshBasicMaterial({ color: c.gold ? 0xf2d98e : 0x8bddff })
    );
    marker.position.copy(pos);
    group.add(marker);
    var ring = new THREE.Mesh(
      new THREE.RingGeometry(0.02, 0.035, 24),
      new THREE.MeshBasicMaterial({ color: 0xf2d98e, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })
    );
    ring.position.copy(pos.clone().multiplyScalar(1.001));
    ring.lookAt(0, 0, 0);
    group.add(ring);
  });
  var shMarker = new THREE.Mesh(
    new THREE.SphereGeometry(0.026, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xf2d98e })
  );
  shMarker.position.copy(shanghai.clone().multiplyScalar(1.015));
  group.add(shMarker);

  /* ---- Arcs + travelling beacons ---- */
  var arcs = [];
  var beacons = [];
  cities.forEach(function (c, idx) {
    var end = latLon(c.lat, c.lon, radius * 1.015);
    var start = shanghai.clone().normalize().multiplyScalar(radius * 1.015);
    var mid = start.clone().add(end).multiplyScalar(0.5);
    var lift = radius * (0.28 + (idx % 2) * 0.06);
    mid.normalize().multiplyScalar(radius + lift);
    var curve = new THREE.QuadraticBezierCurve3(start, mid, end);

    var pts = curve.getPoints(48);
    var lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
    var line = new THREE.Line(
      lineGeo,
      new THREE.LineBasicMaterial({
        color: c.gold ? 0xd8b25a : 0x59c4f5,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      })
    );
    group.add(line);

    var beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.018, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1 })
    );
    group.add(beacon);

    arcs.push({ curve: curve, line: line, beacon: beacon, offset: idx * 0.18, speed: 0.35 + idx * 0.04 });
  });

  var tracerGeo = new THREE.BufferGeometry().setFromPoints(new THREE.Vector3().set(0, 0, 0).toArray ? [new THREE.Vector3(), new THREE.Vector3()] : []);
  var trail = new THREE.Line(tracerGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 }));
  group.add(trail);

  /* ---- Interaction ---- */
  var mouse = { x: 0, y: 0 };
  canvasHost.addEventListener("pointermove", function (e) {
    var r = canvasHost.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    mouse.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
  });
  canvasHost.addEventListener("pointerleave", function () {
    mouse.x = 0;
    mouse.y = 0;
  });

  /* ---- Render loop ---- */
  var clock = new THREE.Clock();
  var running = false;
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (en) {
        running = en.isIntersecting;
        if (running) clock.getDelta();
      });
    },
    { threshold: 0.15 }
  );
  io.observe(canvasHost);

  function animate() {
    requestAnimationFrame(animate);
    if (!running) return;
    var t = clock.getElapsedTime();
    group.rotation.y = t * 0.08 + mouse.x * 0.25;
    group.rotation.x = mouse.y * 0.18;
    arcs.forEach(function (a) {
      var p = (t * a.speed + a.offset) % 1;
      var pos = a.curve.getPoint(p);
      a.beacon.position.copy(pos);
    });
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", function () {
    var w = canvasHost.clientWidth || 520;
    var h = canvasHost.clientHeight || 520;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
})();
