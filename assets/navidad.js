/* Leónida Hoy · Navidad: nieve que cae, se amontona abajo y sigue la inclinación del móvil.
   Solo se carga en temporada (fechas en site.config.json → navidad). El visitante la quita y la pone cuando quiere. */
(function () {
  "use strict";
  var root = document.documentElement, KEY = "lh-navidad", PILE = "lh-nieve", ASK = "lh-nieve-giro";
  var sysReduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var get = function (s, k) { try { return window[s].getItem(k); } catch (e) { return null; } };
  var put = function (s, k, v) { try { window[s].setItem(k, v); } catch (e) {} };

  var canvas, ctx, W = 0, H = 0, FX = 1, raf = 0, last = 0, still = false;
  var R = 3.4;                      // radio de cada copo amontonado
  var MAX = 0;                      // cuántos copos caben en el montón
  var flakes = [], grains = [];
  var g = { x: 0, y: 1 };           // gravedad en la pantalla (1 = móvil de pie)
  var target = { x: 0, y: 1 }, calm = { x: 0, y: 1 }, dir = { x: 0, y: 1 };
  var ads = [], adsAt = 0, slow = 0;
  var soft;

  var on = function () { return root.hasAttribute("data-navidad"); };
  var quiet = function () { return sysReduced || root.getAttribute("data-motion") === "off"; };

  // ---------- lienzo ----------
  function floorGap() { // la nieve descansa sobre la barra de pestañas (y sobre el anuncio fijo, si lo hay)
    var bar = document.querySelector(".tabbar"), r = bar && bar.getBoundingClientRect();
    if (r && r.height) return Math.max(0, innerHeight - r.top);
    return parseFloat(getComputedStyle(root).getPropertyValue("--anchor-h")) || 0;
  }
  function size() {
    var w = root.clientWidth, h = Math.max(80, Math.round(innerHeight - floorGap()));
    if (w === W && h === H) return;
    var ow = W, oh = H;
    W = w; H = h;
    FX = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * FX); canvas.height = Math.round(H * FX);
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    R = W < 700 ? 3.4 : 4.6;
    MAX = Math.min(900, Math.round((W * (W < 700 ? 23 : 28)) / (R * R * 3.7)));
    if (ow) {
      grains.forEach(function (p) {
        p.x = p.px = p.x * W / ow; p.y = p.py = p.y + (H - oh);
        if (ow !== W) p.z = 0;
      });
      flakes.forEach(function (f) { f.x *= W / ow; });
    }
    var n = Math.round(Math.min(130, Math.max(42, W * H / 8500)));
    while (flakes.length < n) flakes.push(flake({}, true));
    flakes.length = n;
  }
  function sprite() {
    soft = document.createElement("canvas"); soft.width = soft.height = 32;
    var c = soft.getContext("2d"), gr = c.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.45, "rgba(255,255,255,.92)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = gr; c.fillRect(0, 0, 32, 32);
  }

  // ---------- copos en el aire ----------
  function flake(f, anywhere) {
    f.d = 0.45 + Math.random() * 0.55; // cercanía: tamaño, velocidad y brillo
    f.r = 1.7 + f.d * f.d * 3.8;
    f.s = 34 + f.d * 62;
    f.t = Math.random() * 6.28; f.w = 0.6 + Math.random() * 1.1;
    if (anywhere) { f.x = Math.random() * W; f.y = Math.random() * H; return f; }
    // nacen en el borde contrario a donde caen
    var ax = Math.abs(dir.x) * H, ay = Math.abs(dir.y) * W;
    if (Math.random() * (ax + ay) < ay) { f.x = Math.random() * W; f.y = dir.y > 0 ? -8 : H + 8; }
    else { f.y = Math.random() * H; f.x = dir.x > 0 ? -8 : W + 8; }
    return f;
  }

  // ---------- montón: copos con peso, choque y rozamiento ----------
  var cell = 8, cols = 0, grid = [];
  function index() {
    cell = R * 2; cols = Math.ceil(W / cell) + 2;
    var n = cols * (Math.ceil(H / cell) + 2);
    if (grid.length !== n) { grid = new Array(n); for (var k = 0; k < n; k++) grid[k] = []; }
    else for (var j = 0; j < n; j++) if (grid[j].length) grid[j].length = 0;
    for (var i = 0; i < grains.length; i++) { grains[i].i = i; grid[at(grains[i].x, grains[i].y)].push(grains[i]); }
  }
  function at(x, y) {
    var cx = Math.max(0, Math.min(cols - 1, Math.floor(x / cell) + 1)), rows = grid.length / cols;
    return Math.max(0, Math.min(rows - 1, Math.floor(y / cell) + 1)) * cols + cx;
  }
  function near(x, y, fn) {
    var c = at(x, y);
    for (var dy = -1; dy < 2; dy++) for (var dx = -1; dx < 2; dx++) {
      var b = grid[c + dy * cols + dx];
      if (b) for (var i = 0; i < b.length; i++) if (fn(b[i])) return true;
    }
    return false;
  }
  function wall(p) {
    var f = 0.5; // agarre contra el borde
    if (p.y > H - R) { p.y = H - R; p.x -= (p.x - p.px) * f; } else if (p.y < R) { p.y = R; p.x -= (p.x - p.px) * f; }
    if (p.x > W - R) { p.x = W - R; p.y -= (p.y - p.py) * f; } else if (p.x < R) { p.x = R; p.y -= (p.y - p.py) * f; }
  }
  function step(dt) {
    var i, p, awake = 0, G = 900 * dt * dt, cap = R * 1.5;
    for (i = 0; i < grains.length; i++) {
      p = grains[i];
      if (p.z > 24) continue;
      awake++;
      var vx = (p.x - p.px) * 0.985 + g.x * G, vy = (p.y - p.py) * 0.985 + g.y * G, v = Math.hypot(vx, vy);
      if (v > cap) { vx *= cap / v; vy *= cap / v; }
      p.px = p.x; p.py = p.y; p.x += vx; p.y += vy;
    }
    if (!awake) return;
    for (var it = 0; it < 3; it++) {
      index();
      for (i = 0; i < grains.length; i++) {
        p = grains[i];
        if (p.z > 24) continue;
        near(p.x, p.y, function (q) {
          var fixed = q.z > 24;
          if (q === p || (!fixed && q.i < p.i)) return;
          var dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy, min = R * 2;
          if (d2 >= min * min) return;
          var d = Math.sqrt(d2) || 0.01, nx = d2 ? dx / d : 1, ny = d2 ? dy / d : 0, o = min - d;
          var a = fixed ? 1 : 0.5;
          p.x += nx * o * a; p.y += ny * o * a;
          if (!fixed) { q.x -= nx * o * a; q.y -= ny * o * a; }
          // rozamiento: frena el deslizamiento entre copos para que hagan montón y no agua
          var tx = -ny, ty = nx, s = ((p.x - p.px) - (q.x - q.px)) * tx + ((p.y - p.py) - (q.y - q.py)) * ty;
          s *= 0.3 * a;
          p.x -= tx * s; p.y -= ty * s;
          if (!fixed) { q.x += tx * s; q.y += ty * s; }
        });
        wall(p);
      }
    }
    for (i = 0; i < grains.length; i++) {
      p = grains[i];
      if (p.z > 24) continue;
      wall(p);
      if (Math.hypot(p.x - p.px, p.y - p.py) < 0.16) p.z++; else p.z = 0;
    }
  }
  function wake() { for (var i = 0; i < grains.length; i++) grains[i].z = 0; calm.x = g.x; calm.y = g.y; }
  function shake(k) {
    for (var i = 0; i < grains.length; i++) {
      var p = grains[i];
      p.z = 0;
      p.px = p.x + dir.x * R * k * Math.random() + (Math.random() - 0.5) * R * k;
      p.py = p.y + dir.y * R * k * Math.random() + (Math.random() - 0.5) * R * k;
    }
  }

  // ---------- pintar ----------
  function draw() {
    var i, p, light = root.getAttribute("data-theme-now") === "light";
    ctx.setTransform(FX, 0, 0, FX, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!quiet()) {
      for (i = 0; i < flakes.length; i++) {
        p = flakes[i];
        if (light) { ctx.globalAlpha = 0.75 * p.d; ctx.fillStyle = "#6f9cc9"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.95, 0, 6.29); ctx.fill(); }
        ctx.globalAlpha = 0.35 + p.d * 0.6;
        ctx.drawImage(soft, p.x - p.r * 1.35, p.y - p.r * 1.35, p.r * 2.7, p.r * 2.7);
      }
      ctx.globalAlpha = 1;
    }
    // dos pasadas: borde azulado y nieve blanca encima, para que el montón se lea como una sola masa
    blobs(R * 2.15, light ? "#8db4da" : "#a9c8ea");
    blobs(R * 1.85, "#fbfdff");
    // Nunca se pinta encima de un anuncio
    for (i = 0; i < ads.length; i++) {
      var r = ads[i].getBoundingClientRect();
      if (r.width && r.height && r.bottom > 0 && r.top < H) ctx.clearRect(r.left, r.top, r.width, r.height);
    }
  }
  function blobs(rad, color) {
    ctx.fillStyle = color; ctx.beginPath();
    for (var i = 0; i < grains.length; i++) { var p = grains[i]; ctx.moveTo(p.x + rad, p.y); ctx.arc(p.x, p.y, rad, 0, 6.29); }
    ctx.fill();
  }

  // ---------- bucle ----------
  function frame(now) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min(0.04, (now - last) / 1000 || 0.016);
    last = now;
    // Si el móvil va justo, menos copos en el aire
    slow = slow * 0.96 + dt * 0.04;
    if (slow > 0.03 && flakes.length > 24) { flakes.length = Math.max(24, Math.round(flakes.length * 0.75)); slow = 0.016; }
    if (now - adsAt > 1500) { adsAt = now; ads = document.querySelectorAll("ins.adsbygoogle, .google-auto-placed"); size(); }

    var k = 1 - Math.pow(0.0025, dt);
    g.x += (target.x - g.x) * k; g.y += (target.y - g.y) * k;
    var m = Math.hypot(g.x, g.y);
    if (m > 0.2) { dir.x = g.x / m; dir.y = g.y / m; } // tumbado en la mesa: se queda como estaba
    if (Math.hypot(g.x - calm.x, g.y - calm.y) > 0.09) wake();

    index();
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i], sway = Math.sin((f.t += f.w * dt)) * 16 * f.d, sp = f.s * (0.35 + 0.65 * Math.min(1, m));
      f.x += (dir.x * sp - dir.y * sway) * dt; f.y += (dir.y * sp + dir.x * sway) * dt;
      var hit = (dir.y > 0.3 && f.y > H - R) || (dir.y < -0.3 && f.y < R) || (dir.x > 0.3 && f.x > W - R) || (dir.x < -0.3 && f.x < R) ||
        near(f.x, f.y, function (q) { return q.z > 6 && Math.hypot(q.x - f.x, q.y - f.y) < R * 1.8; });
      if (hit) {
        if (grains.length < MAX && f.x > 0 && f.x < W && f.y > 0 && f.y < H + 12) {
          var y = Math.min(H - R, f.y);
          grains.push({ x: f.x, y: y, px: f.x - dir.x * 0.6, py: y - dir.y * 0.6, z: 0, i: grains.length });
        }
        flake(f);
      } else if (f.x < -20 || f.x > W + 20 || f.y < -20 || f.y > H + 20) flake(f);
    }
    step(dt / 2); step(dt / 2);
    draw();
  }

  // ---------- el montón se conserva al pasar de página ----------
  function save() {
    if (!canvas || !grains.length || quiet()) return;
    put("sessionStorage", PILE, JSON.stringify({ w: W, r: R, p: grains.map(function (p) { return [Math.round(p.x * 10) / 10, Math.round((H - p.y) * 10) / 10]; }) }));
  }
  function load() {
    var s = null;
    try { s = JSON.parse(get("sessionStorage", PILE)); } catch (e) {}
    if (!s || s.w !== W || s.r !== R || !Array.isArray(s.p)) return;
    grains = s.p.slice(0, MAX).map(function (a, i) { var x = +a[0] || 0, y = H - (+a[1] || 0); return { x: x, y: y, px: x, py: y, z: 25, i: i }; });
  }
  function settled() { // «Sin animaciones»: nieve ya posada y quieta
    grains = [];
    for (var i = 0; i < MAX; i++) {
      var per = Math.floor(W / (R * 2)), x = (i % per) * R * 2 + R + (Math.random() - 0.5) * 2, y = H - R - Math.floor(i / per) * R * 1.75 - Math.random() * R * 2 * Math.max(0, Math.sin(x / 90));
      grains.push({ x: x, y: y, px: x, py: y, z: 25, i: i });
    }
  }

  // ---------- giro y sacudida del móvil ----------
  var listening = false, sensed = false, shookAt = 0;
  function tilt(e) {
    if (e.beta == null || e.gamma == null) return;
    if (!sensed) { sensed = true; showChip(false); } // ya llegan datos: no hay nada que pedir
    var b = e.beta * Math.PI / 180, c = e.gamma * Math.PI / 180, x = Math.cos(b) * Math.sin(c), y = Math.sin(b);
    var a = ((screen.orientation && screen.orientation.angle) || +window.orientation || 0) * Math.PI / 180;
    target.x = x * Math.cos(a) + y * Math.sin(a);
    target.y = y * Math.cos(a) - x * Math.sin(a);
  }
  function motion(e) {
    var a = e.acceleration, now = Date.now();
    if (!a || a.x == null || now - shookAt < 350) return;
    var f = Math.hypot(a.x, a.y || 0, a.z || 0);
    if (f > 13) { shookAt = now; shake(Math.min(1.5, f / 16)); }
  }
  function listen(yes) {
    if (yes === listening) return;
    listening = yes;
    var fn = yes ? "addEventListener" : "removeEventListener";
    window[fn]("deviceorientation", tilt); window[fn]("devicemotion", motion);
    if (!yes) { target.x = 0; target.y = 1; }
  }
  // iPhone, iPad y algunos Chrome piden permiso, y solo lo pueden pedir tras un toque
  var O = window.DeviceOrientationEvent, needsAsk = !!(O && typeof O.requestPermission === "function");
  var chip = null;
  function ask(byTap) {
    listen(true); // se escucha siempre: sin permiso, el navegador no manda datos y la nieve cae recta
    if (!needsAsk) return;
    var p;
    try { p = O.requestPermission(); } catch (e) { p = Promise.reject(e); }
    p.then(function (r) {
      if (r === "prompt") { offer(byTap); return; }
      if (byTap) put("localStorage", ASK, r === "granted" ? "si" : "no");
      showChip(false);
    }, function () { offer(byTap); });
  }
  function offer(byTap) { // solo en pantallas táctiles, si no ha dicho que no y tras comprobar que no llegan datos
    if (byTap || get("localStorage", ASK) === "no" || !window.matchMedia || !matchMedia("(pointer: coarse)").matches) { showChip(false); return; }
    setTimeout(function () { if (!sensed) showChip(true); }, 900);
  }
  function showChip(yes) { if (chip) chip.hidden = !(yes && on() && !quiet()); }

  // ---------- poner y quitar ----------
  var btn;
  function start(byTap) {
    stop();
    if (!canvas) {
      canvas = document.createElement("canvas"); canvas.className = "nieve"; canvas.setAttribute("aria-hidden", "true");
      ctx = canvas.getContext("2d"); sprite();
    }
    document.body.appendChild(canvas);
    W = H = 0; grains = []; flakes = [];
    size();
    still = quiet();
    if (still) { settled(); draw(); return; }
    load();
    last = performance.now(); slow = 0.016;
    raf = requestAnimationFrame(frame);
    ask(byTap);
  }
  function stop() {
    cancelAnimationFrame(raf); raf = 0; listen(false); showChip(false);
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
  }
  function sync() { if (btn) btn.setAttribute("aria-pressed", String(on())); }
  function toggle(yes, byTap) {
    if (yes === on()) return;
    if (yes) root.setAttribute("data-navidad", ""); else root.removeAttribute("data-navidad");
    put("localStorage", KEY, yes ? "on" : "off");
    sync();
    if (yes) start(byTap); else { stop(); try { sessionStorage.removeItem(PILE); } catch (e) {} }
  }

  function init() {
    btn = document.querySelector("[data-navidad-btn]");
    chip = document.querySelector("[data-navidad-giro]");
    sync();
    if (btn) btn.addEventListener("click", function () { toggle(!on(), true); });
    if (chip) chip.addEventListener("click", function (e) {
      if (e.target.closest("[data-navidad-no]")) { put("localStorage", ASK, "no"); showChip(false); } else ask(true);
    });
    window.addEventListener("lh-navidad", function (e) { toggle(!!e.detail, true); }); // interruptor del panel de ajustes
    window.addEventListener("storage", function (e) {
      if (e.key === KEY) { var yes = e.newValue !== "off"; if (yes !== on()) toggle(yes, false); }
    });
    window.addEventListener("resize", function () { if (canvas && canvas.parentNode) { size(); if (still) { settled(); } draw(); } });
    window.addEventListener("pagehide", save);
    window.addEventListener("pageshow", function (e) {
      if (!e.persisted) return;
      var yes = get("localStorage", KEY) !== "off";
      if (yes !== on()) toggle(yes, false);
    });
    new MutationObserver(function () { if (on() && quiet() !== still) start(false); else if (on() && still) draw(); })
      .observe(root, { attributes: true, attributeFilter: ["data-motion", "data-theme-now"] });
    if (on()) start(false);
  }
  function ready() { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true }); else init(); }
  if (document.prerendering) document.addEventListener("prerenderingchange", ready, { once: true }); else ready();
})();
