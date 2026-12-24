/* Leónida Hoy · Navidad: copos suaves detrás del contenido y un manto liso sobre la barra de abajo, que cede al dedo y resbala al inclinar el móvil.
   Solo se carga en temporada (fechas en site.config.json → navidad). El visitante la quita y la pone cuando quiere. */
(function () {
  "use strict";
  var root = document.documentElement, KEY = "lh-navidad", PILE = "lh-nieve", ASK = "lh-nieve-giro";
  var sysReduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var get = function (s, k) { try { return window[s].getItem(k); } catch (e) { return null; } };
  var put = function (s, k, v) { try { window[s].setItem(k, v); } catch (e) {} };
  var rnd = Math.random, clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };

  // Tres lienzos: el manto (fijo abajo), los copos de los márgenes (solo en pantallas anchas) y los de la portada (detrás del texto, y se desplaza con ella)
  var canvas = null, pile = null, sky = null, front = null, stage = null;
  var W = 0, H = 0, FX = 1, raf = 0, last = 0, still = false, clock = 0, slow = 0.016;
  var DEEP = 110;                   // alto del lienzo del manto
  var SIDES = 1100;                 // desde este ancho hay márgenes libres a los lados del contenido
  var COL = 4;                      // el manto se calcula cada 4 px
  var snow = [], full = [], speed = 0, dirty = true;
  var flakes = [], bits = [], dots = {};
  var g = { x: 0, y: 1 };           // gravedad en la pantalla (1 = móvil de pie)
  var target = { x: 0, y: 1 }, dir = { x: 0, y: 1 }, push = { x: 0, y: 0 };
  var hand = { x: 0, y: 0, vx: 0, vy: 0, at: -1e9 }; // dedo o ratón
  var ads = [], adsAt = 0, scrollAt = 0;

  var on = function () { return root.hasAttribute("data-navidad"); };
  var quiet = function () { return sysReduced || root.getAttribute("data-motion") === "off"; };
  var light = function () { return root.getAttribute("data-theme-now") === "light"; };

  // ---------- lienzos ----------
  function layer(cls) {
    var c = document.createElement("canvas");
    c.className = cls; c.setAttribute("aria-hidden", "true");
    return c;
  }
  function fit(c, w, h) { // cambiar el tamaño borra el lienzo: solo si hace falta
    var a = Math.round(w * FX), b = Math.round(h * FX);
    if (c.width !== a || c.height !== b) { c.width = a; c.height = b; }
  }
  function size() {
    var w = root.clientWidth, h = Math.round(sky.offsetHeight) || innerHeight;
    // En el iPhone la barra del navegador cambia innerHeight al desplazar: el alto sale del CSS (100lvh) y no se mueve
    if (stage) fit(front, stage.clientWidth, stage.clientHeight);
    if (w === W && h === H) return;
    var ow = W;
    W = w; H = h; FX = Math.min(window.devicePixelRatio || 1, 2);
    fit(pile, W, DEEP); if (W >= SIDES) fit(sky, W, H); if (stage) fit(front, stage.clientWidth, stage.clientHeight);
    if (ow !== W) {
      var n = Math.ceil(W / COL) + 1, top = W < 860 ? 14 : 19;
      full = []; for (var i = 0; i < n; i++) { var x = i * COL; full.push(top * (1 + 0.34 * Math.sin(x / 96 + 0.6) + 0.22 * Math.sin(x / 47 + 2) + 0.07 * Math.sin(x / 23))); }
      snow = full.map(function (v) { return v * 0.6; });
    }
    var many = Math.round(clamp(W * H / 7800, 40, 110));
    while (flakes.length < many) flakes.push(flake({}, true));
    flakes.length = many;
    dirty = true;
  }

  // ---------- copos ----------
  function flake(f, anywhere) {
    f.d = Math.pow(rnd(), 1.5);     // 0 = lejos (pequeño y lento), 1 = cerca (grande, desenfocado y tenue)
    f.r = f.d > 0.9 ? 4 + rnd() * 2.5 : 0.9 + f.d * 1.9;
    f.o = f.d > 0.9 ? 0.26 : 0.5 + f.d * 0.45;
    f.s = 20 + f.d * 46 + rnd() * 10;
    f.t = rnd() * 6.28; f.w = 0.4 + rnd() * 0.8; f.vx = f.vy = 0;
    if (anywhere) { f.x = rnd() * W; f.y = rnd() * H; return f; }
    var ax = Math.abs(dir.x) * H, ay = Math.abs(dir.y) * W; // nacen en el borde contrario a donde caen
    if (rnd() * (ax + ay) < ay) { f.x = rnd() * W; f.y = dir.y > 0 ? -8 : H + 8; }
    else { f.y = rnd() * H; f.x = dir.x > 0 ? -8 : W + 8; }
    return f;
  }
  function fly(dt, now) {
    var wind = Math.sin(clock * 0.23) * 9 + Math.sin(clock * 0.61 + 2) * 5;
    var sy = window.pageYOffset, ds = clamp(sy - scrollAt, -120, 120), drag = Math.pow(0.12, dt), stir = now - hand.at < 120;
    scrollAt = sy;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i], side = Math.sin((f.t += f.w * dt)) * (6 + 9 * f.d) + wind * (0.4 + f.d);
      if (stir) { // el aire que mueve la mano arrastra los copos
        var hx = f.x - hand.x, hy = f.y - hand.y, q = 1 - (hx * hx + hy * hy) / 8100;
        if (q > 0) { f.vx += (hand.vx * 0.4 - hy) * q * 6 * dt; f.vy += (hand.vy * 0.4 + hx) * q * 6 * dt; }
      }
      f.vx = (f.vx + push.x * 400 * dt) * drag; f.vy = (f.vy + push.y * 400 * dt) * drag;
      f.x += (dir.x * f.s - dir.y * side + f.vx) * dt; f.y += (dir.y * f.s + dir.x * side + f.vy) * dt - ds * (0.08 + 0.3 * f.d);
      if (ds) { if (f.y < -10) f.y += H + 18; else if (f.y > H + 10) f.y -= H + 18; }
      if (f.x < -14 || f.x > W + 14 || f.y < -14 || f.y > H + 14) flake(f);
    }
  }
  function dot(color) { // un copo es un punto de luz con el borde fundido, dibujado una sola vez
    if (dots[color]) return dots[color];
    var c = document.createElement("canvas"), x = c.getContext("2d"), l = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    c.width = c.height = 32;
    l.addColorStop(0, "rgba(" + color + ",1)"); l.addColorStop(0.45, "rgba(" + color + ",.85)"); l.addColorStop(1, "rgba(" + color + ",0)");
    x.fillStyle = l; x.fillRect(0, 0, 32, 32);
    return (dots[color] = c);
  }
  function sprinkle(c, color, top, h, k) {
    var x = c.getContext("2d"), img = dot(color);
    x.setTransform(FX, 0, 0, FX, 0, 0); x.clearRect(0, 0, W, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i], y = f.y - top;
      if (y < -8 || y > h + 8) continue;
      x.globalAlpha = f.o * k; x.drawImage(img, f.x - f.r * 1.3, y - f.r * 1.3, f.r * 2.6, f.r * 2.6);
    }
    x.globalAlpha = 1;
  }
  function drawSky() {
    var day = light(), r = stage && stage.getBoundingClientRect();
    if (r && r.bottom > 0) sprinkle(front, "255,255,255", r.top, r.height, day ? 1 : 0.85);
    if (W >= SIDES && (!r || r.bottom < H)) sprinkle(sky, day ? "132,168,214" : "214,230,255", 0, H, day ? 0.6 : 0.5); // en el móvil, la zona de lectura queda limpia
  }

  // ---------- manto: una sola superficie lisa ----------
  function settle(dt) {
    var n = snow.length, i, lean = Math.abs(dir.x) - 0.2, moving = false, d;
    // Hasta unos 12° aguanta; a partir de ahí resbala hacia ese lado y sale de la pantalla
    var want = lean > 0 ? (dir.x > 0 ? 1 : -1) * Math.min(1, lean / 0.5) * 620 : 0;
    want += Math.abs(push.x) > 0.25 ? push.x * 260 : 0;
    speed += (want - speed) * (1 - Math.pow(want ? 0.2 : 0.004, dt));
    if (Math.abs(speed) > 2) {
      var next = new Array(n), off = speed * dt / COL;
      for (i = 0; i < n; i++) {
        d = i - off;
        if (d < 0 || d > n - 1) { next[i] = lean > 0 ? 0 : snow[d < 0 ? 0 : n - 1]; continue; }
        var a = Math.floor(d), b = Math.min(n - 1, a + 1); next[i] = snow[a] + (snow[b] - snow[a]) * (d - a);
      }
      snow = next; moving = true;
    }
    if (dir.y < -0.25) for (i = 0; i < n; i++) if (snow[i] > 0.05) { // boca abajo: se desprende
      if (rnd() < 0.05) bit(i * COL, DEEP - snow[i], (rnd() - 0.5) * 60, -40 - rnd() * 80);
      snow[i] *= Math.pow(0.05, dt); moving = true;
    }
    for (var pass = 0; pass < 2; pass++) for (i = 1; i < n; i++) { // las paredes empinadas se desmoronan
      d = snow[i] - snow[i - 1];
      if (Math.abs(d) > 1.5) { var m = (d - (d > 0 ? 1.5 : -1.5)) * 0.25; snow[i] -= m; snow[i - 1] += m; moving = true; }
    }
    if (lean <= 0 && dir.y > 0.3 && Math.abs(speed) < 6) for (i = 0; i < n; i++) { // vuelve a cuajar poco a poco
      d = full[i] - snow[i];
      if (Math.abs(d) > 0.04) { snow[i] += d * Math.min(1, dt * (d > 0 ? 0.16 : 0.8)); moving = true; }
    }
    return moving;
  }
  function carve(x, y, r, vx, vy) { // el dedo hunde la nieve y la amontona a los lados
    var top = pile.getBoundingClientRect().top, ly = y - top, c = Math.round(x / COL), k = Math.ceil(r / COL), moved = 0, i, e;
    if (ly < -r || ly > DEEP + 40) return;
    for (i = Math.max(0, c - k); i <= Math.min(snow.length - 1, c + k); i++) {
      e = (i - c) / k;
      var floor = Math.max(0, DEEP - ly - r * Math.sqrt(Math.max(0, 1 - e * e))), cut = (snow[i] - floor) * 0.6;
      if (cut > 0) { snow[i] -= cut; moved += cut; }
    }
    if (moved < 0.5) return;
    for (i = 1; i <= k; i++) [c - k - i, c + k + i].forEach(function (j) { if (snow[j] !== undefined) snow[j] = Math.min(34, snow[j] + moved / k * 0.32 * (1 - i / (k + 1)) * 2); });
    for (i = 0; i < Math.min(5, moved / 6); i++) bit(x + (rnd() - 0.5) * r * 1.6, DEEP - 14 - rnd() * 8, vx * 0.25 + (rnd() - 0.5) * 90, Math.min(0, vy * 0.2) - 50 - rnd() * 90);
    dirty = true;
  }
  function bit(x, y, vx, vy) { if (bits.length < 90) bits.push({ x: x, y: y, vx: vx, vy: vy, r: 1.1 + rnd() * 1.7, a: 1 }); }
  function scatter(dt) {
    var out = [];
    for (var i = 0; i < bits.length; i++) {
      var b = bits[i];
      b.vx += dir.x * 420 * dt; b.vy += dir.y * 420 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a -= dt * 0.9;
      var h = snow[clamp(Math.round(b.x / COL), 0, snow.length - 1)] || 0;
      if (b.a > 0 && b.x > -5 && b.x < W + 5 && !(b.vy > 0 && b.y > DEEP - h)) out.push(b);
    }
    bits = out;
  }
  function drawPile() {
    var x = pile.getContext("2d"), day = light(), n = snow.length, i, max = 0;
    x.setTransform(FX, 0, 0, FX, 0, 0); x.clearRect(0, 0, W, DEEP);
    for (i = 0; i < n; i++) if (snow[i] > max) max = snow[i];
    if (max > 0.4) {
      var path = function (dy) {
        x.moveTo(-6, DEEP - snow[0] + dy);
        for (var j = 0; j < n - 1; j++) { var px = j * COL, a = DEEP - snow[j] + dy, b = DEEP - snow[j + 1] + dy; x.quadraticCurveTo(px, a, px + COL / 2, (a + b) / 2); }
        x.lineTo(W + 6, DEEP - snow[n - 1] + dy);
      };
      var fill = x.createLinearGradient(0, DEEP - max, 0, DEEP);
      fill.addColorStop(0, day ? "#ffffff" : "#f4f8ff"); fill.addColorStop(1, day ? "#dde9f7" : "#bccfeb");
      x.beginPath(); path(0); x.lineTo(W + 6, DEEP + 6); x.lineTo(-6, DEEP + 6); x.closePath();
      x.shadowColor = day ? "rgba(38,76,130,.3)" : "rgba(2,8,24,.55)"; x.shadowBlur = 9 * FX; x.shadowOffsetY = -1 * FX;
      x.fillStyle = fill; x.fill();
      x.shadowColor = "transparent"; x.shadowBlur = 0; x.shadowOffsetY = 0;
    }
    x.fillStyle = day ? "#c3d6ee" : "#f4f8ff";
    for (i = 0; i < bits.length; i++) { var b = bits[i]; x.globalAlpha = Math.min(1, b.a * 1.6); x.beginPath(); x.arc(b.x, b.y, b.r, 0, 6.29); x.fill(); }
    x.globalAlpha = 1;
  }

  // ---------- la mano ----------
  function touchAt(x, y, r, now) {
    var dt = clamp((now - hand.at) / 1000, 0.008, 0.1), fresh = now - hand.at > 150;
    hand.vx = fresh ? 0 : clamp((x - hand.x) / dt, -900, 900); hand.vy = fresh ? 0 : clamp((y - hand.y) / dt, -900, 900);
    hand.x = x; hand.y = y; hand.at = now;
    carve(x, y, r, hand.vx, hand.vy);
  }
  function puff(x, y) {
    flakes.forEach(function (f) { var dx = f.x - x, dy = f.y - y, d = Math.hypot(dx, dy) + 1; if (d < 110) { f.vx += dx / d * (130 - d); f.vy += dy / d * (130 - d); } });
  }
  function shake(k) {
    for (var i = 0; i < 46; i++) { var c = Math.floor(rnd() * snow.length); bit(c * COL, DEEP - snow[c] - 2, (rnd() - 0.5) * 160 * k, -60 - rnd() * 150 * k); }
    for (var j = 0; j < snow.length; j++) snow[j] *= 0.55;
    dirty = true;
  }

  // ---------- bucle ----------
  function frame(now) {
    raf = requestAnimationFrame(frame);
    var real = (now - last) / 1000 || 0.016, dt = Math.min(0.04, real);
    last = now; clock += dt;
    if (real < 0.2) slow = slow * 0.96 + real * 0.04;
    if (slow > 0.03 && flakes.length > 24) { slow = 0.016; flakes.length = Math.round(flakes.length * 0.7); } // si el móvil va justo, menos copos
    if (now - adsAt > 1500) { adsAt = now; ads = document.querySelectorAll("ins.adsbygoogle, .google-auto-placed"); size(); }

    var k = 1 - Math.pow(0.0008, dt), fade = Math.pow(0.002, dt);
    g.x += (target.x - g.x) * k; g.y += (target.y - g.y) * k;
    push.x *= fade; push.y *= fade;
    var m = Math.hypot(g.x, g.y);
    if (m > 0.2) { dir.x = g.x / m; dir.y = g.y / m; } // tumbado en la mesa: se queda como estaba

    fly(dt, now); drawSky();
    if (settle(dt)) dirty = true;
    if (bits.length) { scatter(dt); dirty = true; }
    if (dirty) { dirty = false; drawPile(); }
    noAds();
  }
  function noAds() { // nunca se tapa un anuncio: si pasa uno por debajo, el manto se retira
    var over = false, line = 0;
    for (var i = 0; i < ads.length; i++) {
      var r = ads[i].getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (!line) line = pile.getBoundingClientRect().bottom;
      if (r.bottom > line - 90 && r.top < line + 40) { over = true; break; }
    }
    pile.classList.toggle("is-off", over);
  }

  // ---------- al pasar de página, la nieve sigue como estaba ----------
  function save() {
    if (!canvas || !snow.length || quiet()) return;
    var two = function (n) { return Math.round(n * 100) / 100; };
    put("sessionStorage", PILE, JSON.stringify({ w: W, t: Date.now(), h: snow.map(two), f: flakes.map(function (f) { return ["x", "y", "d", "r", "o", "s", "t", "w"].map(function (k) { return two(f[k]); }); }) }));
  }
  function load() {
    var s = null;
    try { s = JSON.parse(get("sessionStorage", PILE)); } catch (e) {}
    if (!s || s.w !== W || !Array.isArray(s.h) || s.h.length !== snow.length) return;
    snow = s.h.map(function (v) { return clamp(+v || 0, 0, 40); });
    if (Array.isArray(s.f) && Date.now() - s.t < 8000) s.f.slice(0, flakes.length).forEach(function (a, i) {
      ["x", "y", "d", "r", "o", "s", "t", "w"].forEach(function (k, n) { flakes[i][k] = +a[n] || 0; });
    });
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
    if (!a || a.x == null) return;
    var f = Math.hypot(a.x, a.y || 0, a.z || 0);
    if (f > 0.7) { // inercia: al mover el móvil de golpe, la nieve se queda atrás
      var t = ((screen.orientation && screen.orientation.angle) || +window.orientation || 0) * Math.PI / 180, x = -a.x / 9.8, y = (a.y || 0) / 9.8;
      var sx = x * Math.cos(t) + y * Math.sin(t), sy = y * Math.cos(t) - x * Math.sin(t);
      push.x = Math.max(-2, Math.min(2, push.x * 0.6 + sx * 0.7)); push.y = Math.max(-2, Math.min(2, push.y * 0.6 + sy * 0.7));
    }
    if (f > 14 && now - shookAt > 350) { shookAt = now; shake(Math.min(1.4, f / 18)); }
  }
  // Dedo y ratón: solo se escucha, sin bloquear toques ni desplazamiento
  function finger(e) {
    var t = e.touches && e.touches[0], now = performance.now();
    if (!raf || !t) return;
    touchAt(t.clientX, t.clientY, 22, now);
    if (e.type === "touchstart") puff(t.clientX, t.clientY);
  }
  function mouse(e) {
    if (!raf || e.pointerType !== "mouse") return;
    touchAt(e.clientX, e.clientY, 18, performance.now());
    if (e.type === "pointerdown") puff(e.clientX, e.clientY);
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
    if (get("sessionStorage", ASK)) return; // una vez por visita, cuando ya se ha visto la página, y se va solo
    setTimeout(function () {
      if (sensed || document.hidden || root.classList.contains("sheet-lock")) return;
      put("sessionStorage", ASK, "1"); showChip(true);
      setTimeout(function () { showChip(false); }, 9000);
    }, 3500);
  }
  function showChip(yes) { if (chip) chip.hidden = !(yes && on() && !quiet()); }

  // ---------- poner y quitar ----------
  var btn;
  function start(byTap) {
    stop();
    stage = document.querySelector(".hero__sky") || document.querySelector(".page-head");
    pile = pile || layer("nieve"); sky = sky || layer("nieve-cielo"); front = front || layer("nieve-portada");
    canvas = pile;
    document.body.appendChild(sky); if (stage) stage.appendChild(front); document.body.appendChild(pile);
    W = H = 0; flakes = []; bits = []; speed = 0; scrollAt = window.pageYOffset;
    size();
    still = quiet();
    if (still) { rest(); return; }
    load();
    drawPile(); drawSky();
    last = performance.now(); slow = 0.016;
    raf = requestAnimationFrame(frame);
    ask(byTap);
  }
  function rest() { snow = full.slice(); drawPile(); } // «Sin animaciones»: solo el manto, quieto
  function stop() {
    cancelAnimationFrame(raf); raf = 0; listen(false); showChip(false);
    [pile, sky, front].forEach(function (c) { if (c && c.parentNode) c.parentNode.removeChild(c); });
  }
  function sync() { if (btn) btn.setAttribute("aria-pressed", String(on())); }
  function toggle(yes, byTap) {
    if (yes === on()) return;
    if (yes) root.setAttribute("data-navidad", ""); else root.removeAttribute("data-navidad");
    put("localStorage", KEY, yes ? "on" : "off");
    sync();
    window.dispatchEvent(new CustomEvent("lh-navidad-cambio")); // app.js pone o quita el tema «Invierno»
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
    window.addEventListener("resize", function () { if (canvas && canvas.parentNode) { size(); if (still) rest(); else { drawPile(); drawSky(); } } });
    window.addEventListener("pagehide", save);
    ["touchstart", "touchmove"].forEach(function (t) { window.addEventListener(t, finger, { passive: true }); });
    ["pointermove", "pointerdown"].forEach(function (t) { window.addEventListener(t, mouse, { passive: true }); });
    document.addEventListener("visibilitychange", function () { if (document.hidden || !on()) return; if (!canvas) start(false); else { last = performance.now(); size(); if (still) rest(); else dirty = true; } });
    window.addEventListener("pageshow", function (e) {
      if (!e.persisted) return;
      var yes = get("localStorage", KEY) !== "off";
      if (yes !== on()) toggle(yes, false); else if (yes && raf) { load(); last = performance.now(); dirty = true; } // atrás/adelante: el montón de ahora, no el de entonces
    });
    new MutationObserver(function () { if (on() && quiet() !== still) start(false); else if (on() && canvas) { if (still) rest(); else { drawPile(); drawSky(); } } })
      .observe(root, { attributes: true, attributeFilter: ["data-motion", "data-theme-now"] });
    if (on()) start(false);
  }
  function ready() { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true }); else init(); }
  if (document.prerendering) document.addEventListener("prerenderingchange", ready, { once: true }); else ready();
})();
