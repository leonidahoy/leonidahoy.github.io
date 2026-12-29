/* Leónida Hoy — juegos de acción de /minijuegos-gta-6/: reparto, pantano, galería y saltos. Los arranca games.js. Dibujo y código propios. */
window.LHAccion = (K) => {
  "use strict";
  const { X, U, el, btn, num, clamp, rnd, shuffle, fill, esc, tone, good, bad, buzz, finish, unit } = K, Q = U.acc, TAU = Math.PI * 2;
  const norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const pick = (a) => a[rnd(a.length)];

  // Lienzo que llena la ventana (360 de ancho lógico), con pausa, avisos, mando táctil y teclado
  function arena(host, id, hudHtml, opt) {
    const hud = el("fg-hud", hudHtml), wrap = el("fg-wrap ac-wrap"), cv = el("", undefined, "canvas"), msg = el("fg-msg"), pause = btn("fg-pause btn btn--primary", U.resume, () => resume());
    cv.setAttribute("role", "img"); cv.setAttribute("aria-label", X.names[id] + ". " + X.how[id]); msg.setAttribute("role", "status"); pause.hidden = true;
    wrap.append(cv, msg, pause); host.append(hud, wrap);
    const g = cv.getContext("2d"), keys = new Set();
    const A = { g, W: 360, H: 560, k: 1, hud, wrap, keys, on: true, held: false, stick: null, dead: false };
    let raf = 0, last = 0, msgT = 0, over = 0;
    const size = () => { const w = wrap.clientWidth, h = wrap.clientHeight, d = Math.min(2, window.devicePixelRatio || 1), s = w / 360; A.H = Math.round(h / s); cv.style.width = w + "px"; cv.style.height = h + "px"; cv.width = Math.round(w * d); cv.height = Math.round(h * d); A.k = s * d; if (A.resize) A.resize(); };
    size(); window.addEventListener("resize", size);
    A.say = (s) => { msg.textContent = s; msg.classList.add("is-on"); clearTimeout(msgT); msgT = setTimeout(() => msg.classList.remove("is-on"), 1400); };
    A.q = (s) => hud.querySelector(s);
    A.txt = (s, v) => { const n = A.q(s); if (n.textContent !== String(v)) n.textContent = v; };
    const loop = (t) => { if (!A.on) return; const dt = clamp((t - last) / 1000, 0.001, 0.034); last = t; if (!A.frozen) A.update(dt); if (!A.on) return; g.setTransform(A.k, 0, 0, A.k, 0, 0); A.draw(); raf = requestAnimationFrame(loop); };
    const hold = () => { if (!A.on || A.dead || A.frozen || !pause.hidden) return; cancelAnimationFrame(raf); keys.clear(); A.stick = null; A.held = false; pause.hidden = false; pause.focus({ preventScroll: true }); };
    const resume = () => { pause.hidden = true; last = performance.now(); raf = requestAnimationFrame(loop); };
    const vis = () => { if (document.hidden) hold(); };
    document.addEventListener("visibilitychange", vis); window.addEventListener("blur", hold);
    const at = (e) => { const r = cv.getBoundingClientRect(), s = 360 / r.width; return { x: (e.clientX - r.left) * s, y: (e.clientY - r.top) * s }; };
    wrap.addEventListener("pointerdown", (e) => {
      if (!pause.hidden || e.target.closest("button") || A.frozen) return;
      const p = at(e); A.held = true;
      if (opt.stick && !A.stick) A.stick = { id: e.pointerId, ox: p.x, oy: p.y, x: 0, y: 0 };
      if (A.tap) A.tap(p, e);
      try { wrap.setPointerCapture(e.pointerId); } catch (x) {}
    });
    wrap.addEventListener("pointermove", (e) => {
      const p = at(e); if (A.move) A.move(p, e);
      const s = A.stick; if (!s || s.id !== e.pointerId) return;
      let dx = p.x - s.ox, dy = p.y - s.oy; const d = Math.hypot(dx, dy);
      if (d > 46) { s.ox += dx * (1 - 46 / d); s.oy += dy * (1 - 46 / d); dx *= 46 / d; dy *= 46 / d; } // el mando sigue al dedo
      s.x = dx / 46; s.y = dy / 46;
    });
    const up = (e) => { if (A.stick && A.stick.id === e.pointerId) A.stick = null; A.held = false; };
    wrap.addEventListener("pointerup", up); wrap.addEventListener("pointercancel", up);
    wrap.addEventListener("contextmenu", (e) => e.preventDefault());
    const DIR = { ArrowLeft: "l", a: "l", ArrowRight: "r", d: "r", ArrowUp: "u", w: "u", ArrowDown: "d", s: "d", " ": "f" };
    const code = (key) => DIR[key] || DIR[key.toLowerCase()];
    const ku = (e) => keys.delete(code(e.key)); window.addEventListener("keyup", ku);
    // Dirección pedida, con el dedo o con las flechas
    A.dir = () => { if (A.stick) return Math.hypot(A.stick.x, A.stick.y) > 0.18 ? { x: A.stick.x, y: A.stick.y } : { x: 0, y: 0 }; const x = (keys.has("r") ? 1 : 0) - (keys.has("l") ? 1 : 0), y = (keys.has("d") ? 1 : 0) - (keys.has("u") ? 1 : 0), d = Math.hypot(x, y) || 1; return { x: x / d, y: y / d }; };
    A.drawStick = () => { const s = A.stick; if (!s) return; g.globalAlpha = 0.35; g.fillStyle = "#fff"; g.beginPath(); g.arc(s.ox, s.oy, 46, 0, TAU); g.globalAlpha = 0.14; g.fill(); g.globalAlpha = 0.6; g.beginPath(); g.arc(s.ox + s.x * 46, s.oy + s.y * 46, 20, 0, TAU); g.fill(); g.globalAlpha = 1; };
    A.end = (o, ms) => { if (A.dead) return; A.dead = true; over = setTimeout(() => { if (A.on) finish(o()); }, ms || 800); };
    A.start = () => { last = performance.now(); raf = requestAnimationFrame(loop); };
    A.game = {
      key: (key, e) => { const c = code(key); if (!c || !pause.hidden || A.frozen) return false; if (c === "f" && e.target.closest && e.target.closest(".gm-top")) return false; if (!keys.has(c)) { keys.add(c); if (A.press && !e.repeat) A.press(c); } return true; },
      stop: () => { A.on = false; cancelAnimationFrame(raf); clearTimeout(msgT); clearTimeout(over); window.removeEventListener("resize", size); window.removeEventListener("blur", hold); window.removeEventListener("keyup", ku); document.removeEventListener("visibilitychange", vis); },
    };
    return A;
  }
  const painter = (g) => {
    const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); };
    const dot = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
    const oval = (x, y, a, b, r) => { g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, TAU); g.fill(); };
    const palm = (x, y, s, r) => { g.save(); g.translate(x, y); g.fillStyle = "rgba(0,0,0,.22)"; dot(5, 7, 17 * s); g.rotate(r); g.fillStyle = "#23946c"; for (let j = 0; j < 7; j++) { g.rotate(TAU / 7); oval(12 * s, 0, 13 * s, 4.200 * s); } g.fillStyle = "#8a5a34"; dot(0, 0, 3.600 * s); g.restore(); };
    // Chispas y textos que suben
    const fx = [];
    const burst = (x, y, c, n, v) => { for (let i = 0; i < n && fx.length < 160; i++) { const a = Math.random() * TAU, s = (0.3 + Math.random()) * (v || 110); fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0.5, c }); } };
    const label = (x, y, s, c) => fx.push({ x, y, vx: 0, vy: -42, t: 0.9, c: c || "#fff", s });
    const fxStep = (dt) => { for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.t -= dt; f.x += f.vx * dt; f.y += f.vy * dt; if (f.t <= 0) fx.splice(i, 1); } };
    const fxDraw = () => { fx.forEach((f) => { g.globalAlpha = clamp(f.t * 2.2, 0, 1); g.fillStyle = f.c; if (f.s) { g.font = "800 15px Inter, sans-serif"; g.textAlign = "center"; g.fillText(f.s, f.x, f.y); } else g.fillRect(f.x - 2.500, f.y - 2.500, 5, 5); }); g.globalAlpha = 1; };
    return { rr, dot, oval, palm, burst, label, fxStep, fxDraw };
  };

  return {
    // ================= Reparto exprés: ciudad vista desde arriba =================
    reparto(host) {
      const A = arena(host, "reparto", `<span><b data-n>0</b> <small>${esc(X.units.reparto)}</small></span><span class="fg-stars" data-s></span><b data-t></b>`, { stick: true });
      const { g, W } = A, D = painter(g);
      const CELL = 270, ROAD = 104, N = 6, SIZE = N * CELL + ROAD, B = CELL - ROAD; // N manzanas por lado, calles alrededor
      const road = (i) => i * CELL + ROAD / 2, near = (v) => clamp(Math.round((v - ROAD / 2) / CELL), 0, N);
      const inRoad = (v) => { const m = ((v % CELL) + CELL) % CELL; return m < ROAD; };
      const ROOF = ["#e59a7f", "#7fb8c9", "#d9c48f", "#b99bd6", "#8fc4a4", "#d98aa8", "#a9b4cc"];
      const blocks = [];
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const x = i * CELL + ROAD, y = j * CELL + ROAD, h = hash(i + 7, j + 3), park = h < 0.2, kids = [];
        if (!park) { const two = h > 0.55, c = (n) => ROOF[Math.floor(hash(i * 9 + n, j * 5) * ROOF.length)]; if (two) { const w = 50 + hash(i, j + 40) * 40; kids.push([14, 14, w, B - 28, c(1)], [w + 24, 14, B - 38 - w, B - 28, c(2)]); } else kids.push([14, 14, B - 28, B - 28, c(3)]); }
        blocks.push({ x, y, park, kids, h });
      }
      const P = { x: road(3), y: road(3) + 60, a: -Math.PI / 2, vx: 0, vy: 0, r: 13 };
      let time = 42, done = 0, cash = 0, hp = 100, stars = 0, cops = [], cars = [], t = 0, safe = 0, spawn = 2, shake = 0, skid = [], drop = null, has = false, legs = 0;
      const PAINT = ["#ffb84d", "#31d0e0", "#a98bff", "#3ee0a1", "#ff8a6b", "#e6ecfb"];
      // Un punto en mitad de una calle, a cierta distancia del jugador
      const spot = (min, max) => { for (let n = 0; n < 60; n++) { const v = Math.random() < 0.5, i = rnd(N + 1), o = rnd(N) * CELL + ROAD + B / 2, p = v ? { x: road(i), y: o } : { x: o, y: road(i) }, d = Math.hypot(p.x - P.x, p.y - P.y); if (d > min && d < max) return p; } return { x: road(rnd(N + 1)), y: road(rnd(N + 1)) }; };
      drop = spot(200, 420);
      for (let i = 0; i < 22; i++) { const v = i % 2, s = Math.random() < 0.5 ? 1 : -1; cars.push({ v, s, i: rnd(N + 1), o: Math.random() * SIZE, sp: 52 + rnd(30), c: pick(PAINT), hit: 0, x: 0, y: 0, a: 0 }); }
      // Choque de un círculo con las manzanas y con el borde del mapa
      function walls(o) {
        let hitV = 0;
        if (o.x < o.r || o.x > SIZE - o.r) { hitV = Math.abs(o.vx); o.x = clamp(o.x, o.r, SIZE - o.r); o.vx *= -0.35; }
        if (o.y < o.r || o.y > SIZE - o.r) { hitV = Math.max(hitV, Math.abs(o.vy)); o.y = clamp(o.y, o.r, SIZE - o.r); o.vy *= -0.35; }
        const i = Math.floor(o.x / CELL), j = Math.floor(o.y / CELL);
        for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) {
          if (a < 0 || b < 0 || a >= N || b >= N) continue;
          const x = a * CELL + ROAD, y = b * CELL + ROAD, m = 8; // la acera se puede pisar
          const cx = clamp(o.x, x + m, x + B - m), cy = clamp(o.y, y + m, y + B - m), dx = o.x - cx, dy = o.y - cy, d = Math.hypot(dx, dy);
          if (d === 0) { o.x = x - o.r; continue; }
          if (d < o.r) { const nx = dx / d, ny = dy / d, vn = o.vx * nx + o.vy * ny; o.x = cx + nx * o.r; o.y = cy + ny * o.r; if (vn < 0) { hitV = Math.max(hitV, -vn); o.vx -= 1.3 * vn * nx; o.vy -= 1.3 * vn * ny; } }
        }
        return hitV;
      }
      // Conducción: el coche gira hacia donde se le pide y derrapa un poco
      function drive(o, dx, dy, dt, top, acc, grip, turn) {
        const want = Math.hypot(dx, dy) > 0.1;
        if (want) { const d = norm(Math.atan2(dy, dx) - o.a); o.a += clamp(d, -turn * dt, turn * dt); const off = Math.abs(d), push = acc * (off > 1.9 ? 0.25 : off > 0.6 ? 0.55 : 1); if (off > 0.6) { const k = Math.exp(-(off > 1.4 ? 3.4 : 1.7) * dt); o.vx *= k; o.vy *= k; } // frena solo en las curvas
          o.vx += Math.cos(o.a) * push * dt; o.vy += Math.sin(o.a) * push * dt; }
        const c = Math.cos(o.a), s = Math.sin(o.a); let f = o.vx * c + o.vy * s, l = -o.vx * s + o.vy * c;
        o.slip = Math.abs(l); l *= Math.exp(-grip * dt); f *= Math.exp(-(want ? 0.5 : 1.7) * dt); f = clamp(f, -80, top);
        o.vx = f * c - l * s; o.vy = f * s + l * c; o.x += o.vx * dt; o.y += o.vy * dt;
      }
      const damage = (n) => { if (safe > 0 || A.dead) return; hp -= n; safe = 0.7; shake = 0.25; bad(); D.burst(P.x, P.y, "#ffd27a", 8); if (hp <= 0) { hp = 0; D.burst(P.x, P.y, "#ff5c9a", 26, 190); stop(Q.wreck); } };
      const stop = (why) => A.end(() => ({ title: why, big: unit("reparto", done), note: fill(Q.earned, { n: num(cash) }), metric: done, xp: done * 9 }), 900);
      A.update = (dt) => {
        t += dt; safe -= dt; shake -= dt;
        const d = A.dead ? { x: 0, y: 0 } : A.dir();
        drive(P, d.x, d.y, dt, 250, 430, 5, 5.4);
        const crash = walls(P); if (crash > 170) damage(Math.round(crash / 24));
        if (P.slip > 55 && skid.length < 240) skid.push([P.x - Math.cos(P.a) * 11, P.y - Math.sin(P.a) * 11, 1.6]);
        for (let i = skid.length - 1; i >= 0; i--) if ((skid[i][2] -= dt) <= 0) skid.splice(i, 1);
        // tráfico: cada coche va por su carril y para si tiene algo delante
        cars.forEach((c) => {
          const lane = road(c.i) + (c.v ? -c.s : c.s) * 31; c.hit -= dt;
          const x = c.v ? lane : c.o, y = c.v ? c.o : lane, fx = c.v ? 0 : c.s, fy = c.v ? c.s : 0;
          const ahead = (o, n) => { const px = o.x - x, py = o.y - y, f = px * fx + py * fy; return f > 0 && f < n && Math.abs(px * fy - py * fx) < 22; };
          if (c.ghost > 0 || (c.hit <= 0 && !ahead(P, 58))) { // si dos se bloquean en un cruce, uno acaba pasando
            if ((c.go = (c.go || 0) - dt) > 0 || !cars.some((o) => o !== c && ahead(o, 46))) { c.o += c.s * c.sp * dt; c.wait = 0; } else if ((c.wait = (c.wait || 0) + dt) > 2 + (c.i % 3)) { c.go = 1.2; c.wait = 0; }
          }
          if (c.o < -30) c.o = SIZE + 30; if (c.o > SIZE + 30) c.o = -30;
          c.x = c.v ? lane : c.o; c.y = c.v ? c.o : lane; c.a = c.v ? (c.s > 0 ? Math.PI / 2 : -Math.PI / 2) : c.s > 0 ? 0 : Math.PI;
          const dx = P.x - c.x, dy = P.y - c.y, q = Math.hypot(dx, dy);
          // nadie se queda encajado: si un coche te atasca más de un segundo, se vuelve transparente y sigue
          c.ghost = (c.ghost || 0) - dt; c.jam = q < 44 && Math.hypot(P.vx, P.vy) < 90 ? (c.jam || 0) + dt : 0; if (c.jam > 0.9) { c.ghost = 1.8; c.jam = 0; }
          if (q < 23 && q > 0 && c.ghost <= 0) { const v = Math.hypot(P.vx, P.vy); P.x = c.x + (dx / q) * 23; P.y = c.y + (dy / q) * 23; P.vx = P.vx * -0.2 + (dx / q) * 50; P.vy = P.vy * -0.2 + (dy / q) * 50; if (c.hit <= 0 && v > 90) { damage(Math.round(v / 26)); c.hit = 0.9; } }
        });
        // patrullas: por la calle hasta el cruce y, si te tienen en la misma calle, directas
        const most = Math.min(5, stars);
        if ((spawn -= dt) <= 0 && cops.length < most && !A.dead) { spawn = 3.2; const s = spot(300, 560); cops.push({ x: s.x, y: s.y, a: 0, vx: 0, vy: 0, r: 13, stun: 0 }); if (cops.length === 1) A.say(U.star); tone(740, 0.1, "square"); tone(560, 0.14, "square", 0.12); }
        cops.forEach((c, n) => {
          c.stun -= dt;
          let tx = P.x, ty = P.y; const cv = inRoad(c.x), ch = inRoad(c.y), pv = inRoad(P.x), ph = inRoad(P.y), ci = near(c.x), cj = near(c.y), pi = near(P.x), pj = near(P.y);
          const same = Math.hypot(P.x - c.x, P.y - c.y) < 95 || (cv && pv && ci === pi) || (ch && ph && cj === pj);
          if (!same) {
            if (cv && ch) { if (Math.abs(P.x - c.x) > Math.abs(P.y - c.y) ? ci !== pi : cj === pj) { tx = road(ci + Math.sign(P.x - c.x)); ty = road(cj); } else { tx = road(ci); ty = road(cj + (Math.sign(P.y - c.y) || 1)); } }
            else if (cv) { tx = road(ci); ty = road(clamp(ph ? pj : Math.floor((c.y - ROAD / 2) / CELL) + (P.y > c.y ? 1 : 0), 0, N)); }
            else if (ch) { ty = road(cj); tx = road(clamp(pv ? pi : Math.floor((c.x - ROAD / 2) / CELL) + (P.x > c.x ? 1 : 0), 0, N)); }
          }
          let dx = tx - c.x, dy = ty - c.y; const q = Math.hypot(dx, dy) || 1; dx /= q; dy /= q;
          cops.forEach((o, m) => { if (m !== n) { const ax = c.x - o.x, ay = c.y - o.y, e = Math.hypot(ax, ay); if (e < 34 && e > 0) { c.x += (ax / e) * 60 * dt; c.y += (ay / e) * 60 * dt; } } });
          if (c.stun > 0) { dx = dy = 0; }
          drive(c, dx, dy, dt, 172 + stars * 9, 330, 4, 4.2); walls(c);
          cars.forEach((o) => { const ax = c.x - o.x, ay = c.y - o.y, e = Math.hypot(ax, ay); if (e < 25 && e > 0) { c.x = o.x + (ax / e) * 25; c.y = o.y + (ay / e) * 25; c.vx *= 0.9; c.vy *= 0.9; o.hit = Math.max(o.hit, 0.4); } });
          const ax = P.x - c.x, ay = P.y - c.y, e = Math.hypot(ax, ay);
          if (e < 27 && e > 0) { P.x += (ax / e) * (27 - e); P.y += (ay / e) * (27 - e); P.vx += (ax / e) * 90; P.vy += (ay / e) * 90; c.vx -= (ax / e) * 120; c.vy -= (ay / e) * 120; if (c.stun <= 0) damage(12); c.stun = 0.9; }
        });
        // recoger y entregar
        if (!A.dead && Math.hypot(P.x - drop.x, P.y - drop.y) < 34) {
          legs++; good();
          if (!has) { has = true; drop = spot(420, 900); time += 3; A.say(Q.deliver); D.label(P.x, P.y - 22, "+3 s", "#bff5dd"); }
          else { has = false; done++; const pay = 150 + done * 50; cash += pay; time += Math.max(7, 13 - done * 0.45); D.burst(P.x, P.y, "#3ee0a1", 18, 150); D.label(P.x, P.y - 22, "+" + num(pay) + " $", "#bff5dd"); hp = Math.min(100, hp + 8); if (done % 2 === 0 && stars < 5) stars++; drop = spot(220, 520); }
        }
        if (!A.dead) { time -= dt; if (time <= 0) { time = 0; stop(Q.late); } }
        D.fxStep(dt);
        A.txt("[data-n]", done); A.txt("[data-s]", "★".repeat(stars) + "☆".repeat(5 - stars)); A.txt("[data-t]", Math.ceil(time) + " s"); A.q("[data-t]").classList.toggle("is-low", time < 10);
      };
      function body(x, y, a, c, o) {
        g.save(); g.translate(x, y); g.rotate(a);
        g.fillStyle = "rgba(0,0,0,.28)"; D.rr(-17 + 2, -9 + 4, 36, 19, 6);
        g.fillStyle = c; D.rr(-18, -10, 36, 20, 6);
        g.fillStyle = "#0d1530"; D.rr(3, -7.500, 7, 15, 2); D.rr(-13, -7, 5, 14, 2);
        g.fillStyle = o.top || "rgba(255,255,255,.2)"; D.rr(-7, -7, 9, 14, 2);
        g.fillStyle = "#fff3c4"; g.fillRect(15, -8, 3, 5); g.fillRect(15, 3, 3, 5); g.fillStyle = "#ff3b5c"; g.fillRect(-18, -8, 2, 5); g.fillRect(-18, 3, 2, 5);
        if (o.cop) { const f = Math.floor(t * 7) % 2; g.fillStyle = f ? "#ff3b5c" : "#6d2436"; g.fillRect(-5, -7, 5, 7); g.fillStyle = f ? "#23407f" : "#4aa0ff"; g.fillRect(-5, 0, 5, 7); }
        g.restore();
      }
      A.draw = () => {
        const H = A.H, sx = shake > 0 ? (Math.random() - 0.5) * 8 : 0, z = 0.92, vw = W / z, vh = H / z;
        const camX = clamp(P.x + P.vx * 0.22 - vw / 2, -60, SIZE + 60 - vw), camY = clamp(P.y + P.vy * 0.22 - vh / 2, -60, SIZE + 60 - vh);
        g.fillStyle = "#1d6f86"; g.fillRect(0, 0, W, H); // mar
        g.save(); g.scale(z, z); g.translate(-camX + sx, -camY);
        g.fillStyle = "#e8c48a"; g.fillRect(-22, -22, SIZE + 44, SIZE + 44); g.fillStyle = "#28314f"; g.fillRect(0, 0, SIZE, SIZE);
        const see = (x, y, w, h) => x < camX + vw && x + w > camX && y < camY + vh && y + h > camY;
        g.fillStyle = "#6876a0";
        for (let i = 0; i <= N; i++) { for (let y = 0; y < SIZE; y += 34) { if (y % CELL > ROAD - 12) { if (see(road(i) - 2, y, 4, 18)) g.fillRect(road(i) - 1.500, y, 3, 18); if (see(y, road(i) - 2, 18, 4)) g.fillRect(y, road(i) - 1.500, 18, 3); } } }
        blocks.forEach((b) => {
          if (!see(b.x, b.y, B, B)) return;
          g.fillStyle = "#59648a"; D.rr(b.x, b.y, B, B, 12); g.fillStyle = b.park ? "#2f7d5b" : "#465078"; D.rr(b.x + 8, b.y + 8, B - 16, B - 16, 8);
          if (b.park) { g.fillStyle = "#48b3c6"; D.oval(b.x + B / 2, b.y + B / 2, 34, 22, b.h * 9); for (let n = 0; n < 5; n++) D.palm(b.x + 28 + hash(n, b.x) * (B - 56), b.y + 28 + hash(b.y, n) * (B - 56), 0.95, n); return; }
          b.kids.forEach(([x, y, w, h, c]) => { g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(b.x + x + 5, b.y + y + 6, w, h); g.fillStyle = c; g.fillRect(b.x + x, b.y + y, w, h); g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(b.x + x + 5, b.y + y + 5, w - 10, h - 10); g.fillStyle = "rgba(20,28,56,.34)"; g.fillRect(b.x + x + w * 0.2, b.y + y + h * 0.18, 18, 13); g.fillRect(b.x + x + w * 0.5, b.y + y + h * 0.62, 14, 20); });
        });
        g.fillStyle = "rgba(8,12,28,.45)"; skid.forEach((s) => g.fillRect(s[0] - 2, s[1] - 2, 4, 4));
        // destino
        const pul = 24 + Math.sin(t * 5) * 4; g.fillStyle = has ? "rgba(62,224,161,.28)" : "rgba(255,210,122,.3)"; D.dot(drop.x, drop.y, pul + 10); g.strokeStyle = has ? "#3ee0a1" : "#ffd27a"; g.lineWidth = 4; g.beginPath(); g.arc(drop.x, drop.y, pul, 0, TAU); g.stroke();
        if (!has) { g.fillStyle = "#c98a4b"; D.rr(drop.x - 10, drop.y - 10, 20, 20, 3); g.fillStyle = "#f3d9ae"; g.fillRect(drop.x - 2.500, drop.y - 10, 5, 20); } else { g.fillStyle = "#eafff6"; g.fillRect(drop.x - 7, drop.y - 13, 3, 26); g.fillStyle = "#3ee0a1"; g.fillRect(drop.x - 4, drop.y - 13, 15, 11); }
        cars.forEach((c) => { if (!see(c.x - 20, c.y - 20, 40, 40)) return; g.globalAlpha = c.ghost > 0 ? 0.45 : 1; body(c.x, c.y, c.a, c.c, {}); g.globalAlpha = 1; });
        cops.forEach((c) => body(c.x, c.y, c.a, "#eef3ff", { cop: true, top: "#1a2750" }));
        if (!(safe > 0 && !A.dead && Math.floor(t * 14) % 2)) body(P.x, P.y, P.a, A.dead && hp <= 0 ? "#5b2a44" : "#ff5c9a", { top: "#ff9cc2" });
        if (has) { g.fillStyle = "#c98a4b"; g.save(); g.translate(P.x, P.y); g.rotate(P.a); g.fillRect(-9, -5, 10, 10); g.restore(); }
        D.fxDraw(); g.restore();
        // flecha hacia el destino
        const px = (P.x - camX) * z, py = (P.y - camY) * z, a = Math.atan2(drop.y - P.y, drop.x - P.x), far = Math.hypot(drop.x - P.x, drop.y - P.y);
        if (far > 120) { g.save(); g.translate(px, py); g.rotate(a); g.translate(48, 0); g.fillStyle = has ? "#3ee0a1" : "#ffd27a"; g.strokeStyle = "#0b1020"; g.lineWidth = 3; g.beginPath(); g.moveTo(14, 0); g.lineTo(-6, -11); g.lineTo(-1, 0); g.lineTo(-6, 11); g.closePath(); g.stroke(); g.fill(); g.restore(); }
        g.fillStyle = "rgba(8,12,28,.6)"; D.rr(12, 12, 104, 12, 6); g.fillStyle = hp > 35 ? "#3ee0a1" : "#ff6b81"; if (hp > 6) D.rr(14, 14, hp, 8, 4);
        A.drawStick();
      };
      A.start(); A.say(Q.pickup); return Object.assign(A.game, { state: () => ({ P, cops, cars, drop, time, hp, done, has, road, near, inRoad, stars, N, CELL, ROAD }) });
    },

    // ================= Noche en el pantano: supervivencia desde arriba =================
    pantano(host) {
      const A = arena(host, "pantano", `<span><b data-t>0:00</b></span><span class="ac-xp" aria-hidden="true"><i></i></span><span><b data-k>0</b> <small>${esc(Q.kills)}</small></span>`, { stick: true });
      const { g, W } = A, D = painter(g), tm = [];
      const P = { x: 0, y: 0, hp: 100, max: 100, a: 0, walk: 0 }, S = { rate: 0.52, dmg: 10, shots: 1, speed: 122, pull: 62, pierce: 0, orbit: 0, boom: 0 };
      let foes = [], shots = [], gems = [], t = 0, cool = 0, next = 0, xp = 0, lvl = 1, kills = 0, safe = 0, boss = 60, orb = 0, shake = 0, slow = 0;
      const need = () => 3 + lvl * 2;
      const KIND = { croc: { hp: 18, v: 58, r: 15, d: 11, xp: 1 }, bug: { hp: 8, v: 94, r: 9, d: 6, xp: 1 }, boar: { hp: 36, v: 64, r: 15, d: 15, xp: 2 }, boss: { hp: 420, v: 62, r: 34, d: 24, xp: 16 } };
      const add = (k) => { const d = A.dir(), a = (d.x || d.y) && Math.random() < 0.45 ? Math.atan2(d.y, d.x) + (Math.random() - 0.5) * 1.6 : Math.random() * TAU, // muchos salen por donde vas
        q = Math.hypot(W, A.H) / 2 + 40, b = KIND[k], h = b.hp * (1 + t / 95); foes.push({ k, x: P.x + Math.cos(a) * q, y: P.y + Math.sin(a) * q, hp: h, max: h, v: b.v * (0.88 + Math.random() * 0.24), r: b.r, d: b.d, xp: b.xp, a: 0, hit: 0, ph: Math.random() * 9, rush: 2 + Math.random() * 2, orb: 0 }); };
      let vig = null; A.resize = () => { vig = null; };
      const shade = () => { vig = document.createElement("canvas"); vig.width = 180; vig.height = Math.max(1, Math.round(A.H / 2)); const c = vig.getContext("2d"), r = c.createRadialGradient(90, vig.height / 2, 40, 90, vig.height / 2, Math.hypot(90, vig.height / 2)); r.addColorStop(0, "rgba(4,8,22,0)"); r.addColorStop(1, "rgba(4,8,22,.78)"); c.fillStyle = r; c.fillRect(0, 0, 180, vig.height); };
      const UP = {
        rate: () => { S.rate *= 0.8; }, dmg: () => { S.dmg *= 1.35; }, shots: () => { S.shots++; }, speed: () => { S.speed *= 1.12; S.pull += 6; }, pull: () => { S.pull *= 1.7; }, pierce: () => { S.pierce++; }, orbit: () => { S.orbit++; }, boom: () => { S.boom++; }, heal: () => { P.max += 15; P.hp = Math.min(P.max, P.hp + 55); },
      };
      const LIMIT = { shots: 5, pierce: 3, orbit: 5, boom: 4, rate: 6, pull: 3, speed: 4 }, got = {};
      function level() {
        xp -= need(); lvl++; A.frozen = true; A.stick = null; A.keys.clear(); good();
        const box = el("ac-up", `<p class="gm-k">${esc(fill(Q.level, { n: lvl }))}</p><b>${esc(Q.choose)}</b>`), at = performance.now();
        box.setAttribute("role", "group");
        shuffle(Object.keys(UP).filter((k) => (got[k] || 0) < (LIMIT[k] || 99))).slice(0, 3).forEach((k) => { const b = el("", `<b>${esc(Q.up[k][0])}</b><small>${esc(Q.up[k][1])}</small>`, "button"); b.type = "button"; b.addEventListener("click", () => { if (performance.now() - at < 350) return; got[k] = (got[k] || 0) + 1; UP[k](); box.remove(); A.frozen = false; safe = Math.max(safe, 0.8); }); box.appendChild(b); });
        A.wrap.appendChild(box); box.querySelector("button").focus({ preventScroll: true });
      }
      function wound(f, n, fromX, fromY) {
        f.hp -= n; f.hit = 0.1; const a = Math.atan2(f.y - fromY, f.x - fromX), p = f.k === "boss" ? 1 : 5; f.x += Math.cos(a) * p; f.y += Math.sin(a) * p;
        if (f.hp <= 0 && !f.dead) { f.dead = true; kills++; D.burst(f.x, f.y, f.k === "bug" ? "#c3a6ff" : "#8fe3b0", f.k === "boss" ? 40 : 7, f.k === "boss" ? 220 : 110); tone(f.k === "boss" ? 120 : 260, 0.07, "square"); for (let i = 0; i < (f.k === "boss" ? 8 : 1); i++) gems.push({ x: f.x + rnd(i * 8 + 1) - i * 4, y: f.y + rnd(i * 8 + 1) - i * 4, n: f.k === "boss" ? 3 : f.xp, heal: false }); if (f.k === "boss" || Math.random() < 0.018) gems.push({ x: f.x, y: f.y + 16, n: 0, heal: true }); }
      }
      A.update = (dt) => {
        t += dt; safe -= dt; shake -= dt; orb += dt * 2.6;
        if (!A.dead) {
          const d = A.dir(), m = Math.min(1, Math.hypot(d.x, d.y)), q = Math.hypot(d.x, d.y) || 1; P.x += (d.x / q) * m * S.speed * dt; P.y += (d.y / q) * m * S.speed * dt; if (m > 0.1) P.walk += dt * 11;
          // disparo automático al más cercano
          let best = null, bd = 1e9; foes.forEach((f) => { const e = Math.hypot(f.x - P.x, f.y - P.y) - f.r; if (e < bd) { bd = e; best = f; } });
          if (best && bd < 270) P.a += norm(Math.atan2(best.y - P.y, best.x - P.x) - P.a) * Math.min(1, dt * 16); else if (m > 0.1) P.a += norm(Math.atan2(d.y, d.x) - P.a) * Math.min(1, dt * 10);
          cool -= dt;
          if (best && bd < 230 && cool <= 0) { cool = S.rate; const a = Math.atan2(best.y - P.y, best.x - P.x); for (let i = 0; i < S.shots; i++) { const b = a + (i - (S.shots - 1) / 2) * 0.17; shots.push({ x: P.x + Math.cos(b) * 16, y: P.y + Math.sin(b) * 16, vx: Math.cos(b) * 430, vy: Math.sin(b) * 430, t: 0.75, n: S.pierce, seen: [] }); } tone(880, 0.035, "square"); }
          // oleadas
          next -= dt; if (next <= 0 && foes.length < 95) { next = Math.max(0.15, 0.85 - t * 0.0062); const r = Math.random(); add(t > 45 && r < 0.18 ? "boar" : t > 16 && r < 0.5 ? "bug" : "croc"); if (t > 90 && Math.random() < 0.4) add("bug"); }
          boss -= dt; if (boss <= 0) { boss = 60; add("boss"); A.say(Q.boss); tone(90, 0.5, "sawtooth"); }
        }
        foes.forEach((f) => {
          f.hit -= dt; f.orb -= dt; f.ph += dt * 6;
          let v = f.v; if (f.k === "boar") { f.rush -= dt; if (f.rush < 0) { v *= 3.1; if (f.rush < -0.55) f.rush = 2.4; } else if (f.rush < 0.4) v *= 0.1; }
          const want = Math.atan2(P.y - f.y, P.x - f.x) + (f.k === "bug" ? Math.sin(f.ph) * 0.8 : 0); f.a += norm(want - f.a) * Math.min(1, dt * (v > 150 ? 1.5 : 7)); f.x += Math.cos(f.a) * v * dt; f.y += Math.sin(f.a) * v * dt;
          const e = Math.hypot(P.x - f.x, P.y - f.y);
          if (e > 620) { const a = Math.random() * TAU; f.x = P.x + Math.cos(a) * 400; f.y = P.y + Math.sin(a) * 400; }
          if (e < f.r + 10 && safe <= 0 && !A.dead) { P.hp -= f.d; safe = 0.55; shake = 0.2; bad(); D.burst(P.x, P.y, "#ff6b81", 8); if (P.hp <= 0) { P.hp = 0; D.burst(P.x, P.y, "#ffd27a", 26, 180); const s = Math.floor(t); A.end(() => ({ title: U.over, big: unit("pantano", s), note: fill(Q.killed, { n: num(kills), l: lvl }), metric: s, xp: s / 2 }), 1000); } }
          if (S.orbit && f.orb <= 0) for (let i = 0; i < S.orbit; i++) { const a = orb + (i * TAU) / S.orbit; if (Math.hypot(P.x + Math.cos(a) * 58 - f.x, P.y + Math.sin(a) * 58 - f.y) < f.r + 11) { f.orb = 0.4; wound(f, S.dmg * 0.9, P.x, P.y); break; } }
        });
        // que no se amontonen
        for (let i = 0; i < foes.length; i++) for (let j = i + 1; j < foes.length; j++) { const a = foes[i], b = foes[j], dx = a.x - b.x, m = (a.r + b.r) * 0.8; if (Math.abs(dx) > m) continue; const dy = a.y - b.y, e = Math.hypot(dx, dy); if (e < m && e > 0) { const p = ((m - e) / e) * 0.25; a.x += dx * p; a.y += dy * p; b.x -= dx * p; b.y -= dy * p; } }
        shots.forEach((s) => {
          s.t -= dt; s.x += s.vx * dt; s.y += s.vy * dt;
          for (const f of foes) if (!f.dead && s.t > 0 && !s.seen.includes(f) && Math.hypot(f.x - s.x, f.y - s.y) < f.r + 5) {
            s.seen.push(f); wound(f, S.dmg, s.x - s.vx, s.y - s.vy);
            if (S.boom) { const R = 26 + S.boom * 12; D.burst(s.x, s.y, "#ffb84d", 4, 90); foes.forEach((o) => { if (o !== f && !o.dead && Math.hypot(o.x - s.x, o.y - s.y) < R + o.r) wound(o, S.dmg * 0.4, s.x, s.y); }); }
            if (s.n-- <= 0) s.t = 0;
          }
        });
        shots = shots.filter((s) => s.t > 0); foes = foes.filter((f) => !f.dead);
        gems.forEach((o) => { const dx = P.x - o.x, dy = P.y - o.y, e = Math.hypot(dx, dy) || 1; if (e < S.pull || o.go) { o.go = true; o.x += (dx / e) * 330 * dt; o.y += (dy / e) * 330 * dt; } if (e < 15) { o.got = true; if (o.heal) { P.hp = Math.min(P.max, P.hp + 30); good(); } else { xp += o.n; tone(1100, 0.03); } } });
        gems = gems.filter((o) => !o.got); if (gems.length > 140) gems.splice(0, gems.length - 140);
        D.fxStep(dt);
        const s = Math.floor(t); if (!A.dead) A.txt("[data-t]", Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0")); A.txt("[data-k]", kills); A.q(".ac-xp i").style.width = clamp((xp / need()) * 100, 0, 100) + "%";
        if (xp >= need() && !A.dead) level();
      };
      const croc = (f, c, s) => { g.save(); g.scale(s, s); g.fillStyle = c; const w = Math.sin(f.ph) * 5; g.beginPath(); g.moveTo(-8, -7); g.quadraticCurveTo(-20, -4 + w, -31, w); g.quadraticCurveTo(-20, 4 + w, -8, 7); g.fill(); [[-7, 1], [7, 1]].forEach(([x]) => { D.oval(x, -10 + Math.sin(f.ph + x) * 2, 3, 5); D.oval(x, 10 - Math.sin(f.ph + x) * 2, 3, 5); }); D.oval(0, 0, 14, 9); D.rr(9, -5.500, 19, 11, 5); g.fillStyle = "rgba(0,0,0,.2)"; for (let i = -8; i < 9; i += 5) g.fillRect(i, -4, 2, 8); g.fillStyle = "#ffe066"; D.dot(11, -5, 2.600); D.dot(11, 5, 2.600); g.fillStyle = "#101828"; D.dot(12, -5, 1.200); D.dot(12, 5, 1.200); g.restore(); };
      A.draw = () => {
        const H = A.H, ox = W / 2 - P.x + (shake > 0 ? (Math.random() - 0.5) * 7 : 0), oy = H / 2 - P.y;
        g.fillStyle = "#123c3a"; g.fillRect(0, 0, W, H); g.save(); g.translate(ox, oy);
        const T = 120, x0 = Math.floor((P.x - W / 2) / T) - 1, y0 = Math.floor((P.y - H / 2) / T) - 1;
        for (let i = x0; i < x0 + W / T + 3; i++) for (let j = y0; j < y0 + H / T + 3; j++) { // charcas, juncos y nenúfares, siempre en el mismo sitio
          const h = hash(i, j), x = i * T + hash(i, j + 99) * 80, y = j * T + hash(i + 99, j) * 80;
          if (h < 0.3) { g.fillStyle = "#1b5a63"; D.oval(x + 30, y + 30, 46, 28, h * 9); g.fillStyle = "#2f8f62"; D.dot(x + 18, y + 28, 8); D.dot(x + 44, y + 38, 6); g.fillStyle = "#ff8fbd"; D.dot(x + 18, y + 28, 3); }
          else if (h < 0.62) { g.strokeStyle = "#2c7a55"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); for (let n = 0; n < 4; n++) { g.moveTo(x + n * 6, y + 14); g.lineTo(x + n * 8 - 4, y - 2 + (n % 2) * 5); } g.stroke(); }
          else if (h > 0.9) D.palm(x + 30, y + 30, 1.25, h * 30);
        }
        gems.forEach((o) => { if (o.heal) { g.fillStyle = "#fff"; D.rr(o.x - 9, o.y - 9, 18, 18, 4); g.fillStyle = "#ff5c7a"; g.fillRect(o.x - 6, o.y - 2, 12, 4); g.fillRect(o.x - 2, o.y - 6, 4, 12); } else { g.fillStyle = o.n > 1 ? "#ffd27a" : "#4fe3f0"; g.save(); g.translate(o.x, o.y); g.rotate(0.785); g.fillRect(-4, -4, 8, 8); g.restore(); } });
        foes.forEach((f) => {
          g.save(); g.translate(f.x, f.y); g.rotate(f.a); const hit = f.hit > 0;
          if (f.k === "croc") croc(f, hit ? "#fff" : "#5fb45a", 0.95); else if (f.k === "boss") croc(f, hit ? "#fff" : "#d9e6c8", 2.300);
          else if (f.k === "bug") { g.globalAlpha = 0.55; g.fillStyle = "#e6ecff"; const w = Math.sin(f.ph * 9) * 4; D.oval(-2, -7, 5, 8 + w, 0.5); D.oval(-2, 7, 5, 8 + w, -0.5); g.globalAlpha = 1; g.fillStyle = hit ? "#fff" : "#a98bff"; D.oval(-3, 0, 9, 4.500); D.dot(6, 0, 4.500); g.fillStyle = "#ff5c7a"; D.dot(8, -2, 1.500); D.dot(8, 2, 1.500); g.fillRect(9, -0.700, 8, 1.400); }
          else { if (f.rush < 0.4 && f.rush > 0) g.translate(Math.sin(t * 60) * 1.500, 0); g.fillStyle = hit ? "#fff" : "#8a5a44"; D.oval(-2, 0, 17, 11); D.oval(13, 0, 8, 7); g.fillStyle = "#5e3b2d"; D.oval(-4, 0, 12, 3); g.fillStyle = "#fff"; g.fillRect(17, -6, 6, 2.500); g.fillRect(17, 3.500, 6, 2.500); g.fillStyle = f.rush < 0.4 ? "#ff3b5c" : "#101828"; D.dot(11, -4, 1.700); D.dot(11, 4, 1.700); }
          g.restore();
          if (f.k === "boss") { g.fillStyle = "rgba(8,12,28,.7)"; g.fillRect(f.x - 32, f.y - 52, 64, 6); g.fillStyle = "#ff6b81"; g.fillRect(f.x - 31, f.y - 51, 62 * clamp(f.hp / f.max, 0, 1), 4); }
        });
        g.strokeStyle = "#ffe9a8"; g.lineWidth = 3.500; g.lineCap = "round"; g.beginPath(); shots.forEach((s) => { g.moveTo(s.x, s.y); g.lineTo(s.x - s.vx * 0.022, s.y - s.vy * 0.022); }); g.stroke();
        if (!A.dead) {
          for (let i = 0; i < S.orbit; i++) { const a = orb + (i * TAU) / S.orbit, x = P.x + Math.cos(a) * 58, y = P.y + Math.sin(a) * 58; g.strokeStyle = "#ff5c9a"; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.stroke(); g.fillStyle = "#ffd0e2"; D.dot(x + 9, y - 4, 4); }
          if (!(safe > 0 && Math.floor(t * 16) % 2)) { g.save(); g.translate(P.x, P.y); g.fillStyle = "rgba(0,0,0,.3)"; D.oval(2, 5, 13, 10); g.rotate(P.a); const w = Math.sin(P.walk) * 5; g.fillStyle = "#27325c"; D.oval(w, -5, 6, 3.500); D.oval(-w, 5, 6, 3.500); g.fillStyle = "#ff5c9a"; D.oval(0, 0, 8, 12); g.fillStyle = "#d99b72"; D.oval(10, 5, 6, 3, -0.3); D.oval(10, -4, 6, 3, 0.5); g.fillStyle = "#cfd8ee"; D.rr(12, -1.500, 13, 4.500, 1.500); g.fillStyle = "#d99b72"; D.dot(1, 0, 7); g.fillStyle = "#ffd27a"; D.dot(-0.500, 0, 7); D.rr(2, -5, 8, 10, 3); g.restore(); }
        }
        D.fxDraw(); g.restore();
        if (!vig) shade(); g.drawImage(vig, 0, 0, W, H);
        g.fillStyle = "rgba(8,12,28,.7)"; D.rr(W / 2 - 24, H / 2 + 20, 48, 7, 3); g.fillStyle = P.hp / P.max > 0.35 ? "#3ee0a1" : "#ff6b81"; if (P.hp > 4) g.fillRect(W / 2 - 22, H / 2 + 22, 44 * (P.hp / P.max), 3);
        A.drawStick();
      };
      A.start(); A.say(Q.auto); return Object.assign(A.game, { state: () => ({ P, foes, gems, t, kills, lvl, S }) });
    },

    // ================= Galería de tiro =================
    galeria(host) {
      const A = arena(host, "galeria", `<span><b data-p>0</b> <small>${esc(U.score)}</small></span><b data-c></b><b data-t></b>`, {});
      const { g, W } = A, D = painter(g);
      let time = 45, pts = 0, combo = 0, top = 0, ammo = 8, load = 0, t = 0, list = [], next = 0, holes = [], aim = { x: 180, y: 260 }, kick = 0, hits = 0, fired = 0, keyAim = false;
      const TYPE = { diana: { r: 25, p: 10 }, botella: { r: 17, p: 20 }, lata: { r: 14, p: 30 }, oro: { r: 13, p: 100 }, flamenco: { r: 21, p: -50 } };
      const rows = () => [0.2, 0.41, 0.62].map((f) => Math.round(A.H * f) + 18);
      function spawn() {
        const r = Math.random(), k = r < 0.05 + (45 - time) * 0.001 ? "oro" : r < 0.24 ? "flamenco" : r < 0.55 ? "diana" : r < 0.8 ? "botella" : "lata", row = rnd(3), s = row === 1 ? -1 : 1, v = (k === "oro" ? 150 : 62 + rnd(45)) * (1 + (45 - time) / 60);
        if (Math.random() < 0.24 && k !== "oro") { const x = 40 + rnd(280); if (list.every((o) => Math.abs(o.x - x) > 60 || o.row !== row)) { list.push({ k, row, x, v: 0, up: 0, life: 1.9 }); return; } }
        if (list.some((o) => o.row === row && o.v && (s > 0 ? o.x < 40 : o.x > W - 40))) return;
        list.push({ k, row, x: s > 0 ? -30 : W + 30, v: v * s, up: 1, life: 99 });
      }
      const where = (o) => ({ x: o.x, y: rows()[o.row] - TYPE[o.k].r * (2 * o.up - 1) - 3 });
      const reload = () => { if (load > 0 || ammo === 8) return; load = 0.9; tone(300, 0.06, "square"); tone(420, 0.06, "square", 0.6); };
      function shoot(p) {
        if (A.dead) return; aim = p;
        if (load > 0) return; if (ammo <= 0) { reload(); return; }
        ammo--; fired++; kick = 0.12; tone(180, 0.08, "square"); tone(90, 0.1, "sawtooth"); buzz(8);
        const o = list.filter((x) => !x.down && x.up > 0.5).map((x) => [x, where(x)]).filter(([x, c]) => Math.hypot(c.x - p.x, c.y - p.y) < TYPE[x.k].r + 8).sort((a, b) => Math.hypot(a[1].x - p.x, a[1].y - p.y) - Math.hypot(b[1].x - p.x, b[1].y - p.y))[0];
        if (!o) { combo = 0; holes.push([p.x, p.y, 2.5]); }
        else if (o[0].k === "flamenco") { o[0].down = 0.5; combo = 0; pts = Math.max(0, pts - 50); bad(); D.label(o[1].x, o[1].y - 26, "−50", "#ff8fa3"); D.burst(o[1].x, o[1].y, "#ff8fbd", 12); }
        else { const c = Math.hypot(o[1].x - p.x, o[1].y - p.y), bull = o[0].k === "diana" && c < 8; o[0].down = 0.5; hits++; combo++; top = Math.max(top, combo); const m = Math.min(5, 1 + Math.floor(combo / 4)), n = (TYPE[o[0].k].p + (bull ? 20 : 0)) * m; pts += n; tone(500 + combo * 25, 0.08); D.label(o[1].x, o[1].y - 26, (bull ? Q.bull + " " : "") + "+" + n, bull || o[0].k === "oro" ? "#ffd27a" : "#fff"); D.burst(o[1].x, o[1].y, o[0].k === "botella" ? "#5fd4a0" : o[0].k === "oro" ? "#ffd27a" : "#ffb08a", 12, 150); }
        if (ammo === 0) reload();
      }
      A.tap = (p) => { keyAim = false; const by = A.H - 52; if (p.y > A.H - 92) { aim = { x: p.x, y: by }; reload(); return; } shoot(p); };
      A.move = (p, e) => { if (e.pointerType === "mouse") { aim = p; keyAim = false; } };
      A.press = (c) => { if (c === "f") shoot({ x: aim.x, y: aim.y }); };
      A.update = (dt) => {
        t += dt; kick -= dt; if (load > 0) { load -= dt; if (load <= 0) ammo = 8; }
        const d = A.dir(); if (d.x || d.y) { keyAim = true; aim = { x: clamp(aim.x + d.x * 300 * dt, 6, W - 6), y: clamp(aim.y + d.y * 300 * dt, 6, A.H - 96) }; }
        if (!A.dead) { time -= dt; if ((next -= dt) <= 0) { next = 0.42 - (45 - time) * 0.003; spawn(); } if (time <= 0) { time = 0; A.end(() => ({ title: Q.closed, big: num(pts), note: fill(Q.acc, { n: fired ? Math.round((hits / fired) * 100) : 0, c: top }), metric: pts, xp: pts / 60 }), 700); } }
        list.forEach((o) => { if (o.down !== undefined) { o.down -= dt; return; } o.x += o.v * dt; if (!o.v) { o.life -= dt; o.up = o.life < 0.25 ? Math.max(0, o.life * 4) : Math.min(1, o.up + dt * 6); } });
        list = list.filter((o) => (o.down === undefined ? o.life > 0 && o.x > -40 && o.x < W + 40 : o.down > 0));
        holes.forEach((h) => { h[2] -= dt; }); holes = holes.filter((h) => h[2] > 0); D.fxStep(dt);
        A.txt("[data-p]", num(pts)); A.txt("[data-c]", combo >= 4 ? "×" + Math.min(5, 1 + Math.floor(combo / 4)) : ""); A.txt("[data-t]", Math.ceil(time) + " s"); A.q("[data-t]").classList.toggle("is-low", time < 10);
      };
      function target(o) {
        const c = where(o), R = TYPE[o.k].r; g.save(); g.translate(c.x, c.y); if (o.down !== undefined) { g.translate(0, R); g.scale(1, Math.max(0.05, o.down * 2 - 0.4)); g.translate(0, -R); g.globalAlpha = clamp(o.down * 3, 0, 1); }
        if (o.k === "diana") { [["#f6f2ea", 25], ["#ff5c7a", 20], ["#f6f2ea", 14], ["#ff5c7a", 8]].forEach(([k, r]) => { g.fillStyle = k; D.dot(0, 0, r); }); }
        else if (o.k === "botella") { g.fillStyle = "#2fae7a"; D.rr(-9, -7, 18, 24, 5); D.rr(-4, -19, 8, 15, 2); g.fillStyle = "#f6f2ea"; g.fillRect(-9, 0, 18, 9); g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(-6, -5, 3, 20); }
        else if (o.k === "lata" || o.k === "oro") { g.fillStyle = o.k === "oro" ? "#ffc93c" : "#31b8d0"; D.rr(-10, -13, 20, 27, 4); g.fillStyle = o.k === "oro" ? "#fff2b8" : "#dff8fc"; g.fillRect(-10, -3, 20, 6); g.fillRect(-7, -13, 14, 2); if (o.k === "oro") { g.globalAlpha = 0.4 + Math.sin(t * 9) * 0.3; g.strokeStyle = "#fff2b8"; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 21, 0, TAU); g.stroke(); } }
        else { if (o.v < 0) g.scale(-1, 1); g.strokeStyle = "#ff7ab0"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); g.moveTo(6, 0); g.quadraticCurveTo(19, -7, 9, -14); g.quadraticCurveTo(4, -21, 12, -21); g.stroke(); g.fillStyle = "#ff5c9a"; D.oval(-2, 3, 14, 9); g.fillStyle = "#101828"; g.fillRect(14, -21, 6, 3); g.strokeStyle = "#d63f7d"; g.lineWidth = 2.500; g.beginPath(); g.moveTo(-2, 11); g.lineTo(-2, 21); g.stroke(); }
        g.restore();
      }
      A.draw = () => {
        const H = A.H, R = rows(); g.fillStyle = "#3a1f57"; g.fillRect(0, 0, W, H); g.fillStyle = "#442663"; for (let x = 0; x < W; x += 40) g.fillRect(x, 0, 20, H);
        R.forEach((y, i) => { list.filter((o) => o.row === i).forEach(target); g.fillStyle = "#c98a4b"; g.fillRect(0, y, W, 11); g.fillStyle = "#8a5a34"; g.fillRect(0, y + 11, W, 7); });
        g.fillStyle = "rgba(10,8,24,.8)"; holes.forEach((h) => D.dot(h[0], h[1], 4));
        for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "#fff1e2" : "#ff5c7a"; g.beginPath(); g.moveTo(i * 40, 0); g.lineTo(i * 40 + 40, 0); g.lineTo(i * 40 + 40, 24); g.arc(i * 40 + 20, 24, 20, 0, Math.PI); g.fill(); }
        for (let i = 0; i < 12; i++) { g.fillStyle = Math.floor(t * 3 + i) % 3 ? "#8a6a3a" : "#ffe08a"; D.dot(15 + i * 30, 52, 3.500); }
        g.fillStyle = "#23143a"; g.fillRect(0, H - 84, W, 84); g.fillStyle = "#c98a4b"; g.fillRect(0, H - 88, W, 7);
        for (let i = 0; i < 8; i++) { g.globalAlpha = i < ammo && load <= 0 ? 1 : 0.2; g.fillStyle = "#ffc93c"; D.rr(24 + i * 17, H - 58, 10, 26, 4); g.fillStyle = "#c98a4b"; g.fillRect(24 + i * 17, H - 38, 10, 6); } g.globalAlpha = 1;
        g.fillStyle = "#fff"; g.font = "700 15px Inter, sans-serif"; g.textAlign = "right"; g.fillText(load > 0 ? Q.loading : Q.reload, W - 22, H - 40);
        D.fxDraw();
        const s = 16 + Math.max(0, kick) * 70; g.strokeStyle = "#fff"; g.lineWidth = 2.500; g.beginPath(); g.arc(aim.x, aim.y, s, 0, TAU); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { g.moveTo(aim.x + x * (s - 6), aim.y + y * (s - 6)); g.lineTo(aim.x + x * (s + 7), aim.y + y * (s + 7)); }); g.stroke(); g.fillStyle = "#ff5c7a"; D.dot(aim.x, aim.y, 2.500);
      };
      A.start(); A.say(Q.nofla); return Object.assign(A.game, { state: () => ({ list, where, time, ammo, load, shoot }) });
    },

    // ================= Salto mortal: moto por las dunas =================
    saltos(host) {
      const A = arena(host, "saltos", `<span><b data-p>0</b> <small>${esc(U.score)}</small></span><b data-c></b><span data-m></span>`, {});
      const { g, W } = A, D = painter(g), G = 1050;
      const hy = (x) => { const r = Math.min(1, x / 1400); return Math.sin(x / 210) * 34 * r + Math.sin(x / 97 + 1.3) * 11 * r + Math.sin(x / 560) * 60 * r; };
      const sl = (x) => (hy(x + 2) - hy(x - 2)) / 4;
      const P = { x: 60, y: hy(60), v: 215, vy: 0, a: 0, air: false, spin: 0, coy: 0 };
      let t = 0, pts = 0, flips = 0, buf = 0, things = [], far = 700, camY = 0, boost = 0, coins = 0, best = 0, airT = 0, dust = 0;
      const jump = () => { buf = 0.13; };
      A.tap = jump; A.press = (c) => { if (c === "f" || c === "u") jump(); };
      const more = () => { while (far < P.x + 900) { far += Math.max(210, 330 - t * 1.5) + rnd(230); const r = Math.random(); if (r < 0.62) things.push({ k: Math.random() < 0.5 ? "croc" : "box", x: far, w: 15 }); const n = 3 + rnd(3), x = far + (r < 0.62 ? -40 : 0); for (let i = 0; i < n; i++) things.push({ k: "coin", x: x + i * 27, up: r < 0.62 ? 68 + Math.sin((i / (n - 1)) * Math.PI) * 26 : 24, w: 0 }); } };
      const fall = (x, y) => { D.burst(x, y - 14, "#ffd27a", 26, 200); bad(); A.end(() => ({ title: Q.fall, big: num(Math.floor(pts)), note: fill(Q.trip, { m: num(Math.floor(P.x / 12)), n: flips }), metric: Math.floor(pts), xp: pts / 40 }), 1100); };
      A.update = (dt) => {
        t += dt; buf -= dt; boost = Math.max(0, boost - dt); more();
        if (A.dead) { P.v *= Math.exp(-3 * dt); P.x += P.v * dt; P.vy += G * dt; P.y = Math.min(hy(P.x), P.y + P.vy * dt); if (P.y >= hy(P.x)) P.vy = 0; else P.a += 6 * dt; D.fxStep(dt); return; }
        const top = Math.min(440, 225 + t * 2.600) + (boost > 0 ? 75 : 0); P.v += (top - P.v) * Math.min(1, dt * 2);
        P.x += P.v * dt; pts += (P.v * dt) / 12;
        const held = A.held || A.keys.has("f") || A.keys.has("u");
        P.vy += G * dt * (P.air && held ? 0.82 : 1); P.y += P.vy * dt; P.coy -= dt;
        const gy = hy(P.x), s = sl(P.x), ang = Math.atan(s);
        if (P.y >= gy - (P.air ? 0 : 3)) {
          if (P.air && airT > 0.12) {
            const off = Math.abs(norm(P.a - ang)); if (off > 0.95) { P.y = gy; fall(P.x, gy); return; }
            const n = Math.floor((Math.abs(P.spin) + 1.1) / TAU); if (n) { flips += n; const w = n * n * 100; pts += w; boost = 1.6 + n * 0.5; good(); D.label(P.x, gy - 60, (n > 1 ? "×" + n + " " : "") + "+" + w, "#ffd27a"); A.say(n > 1 ? Q.multi : Q.flip); }
            D.burst(P.x, gy, "#f3d9ae", 6, 80);
          }
          P.y = gy; P.vy = P.v * s; P.air = false; airT = 0; P.spin = 0; P.coy = 0.09; P.a += norm(ang - P.a) * Math.min(1, dt * 16);
          if ((dust -= dt) < 0) { dust = 0.05; D.burst(P.x - 16, gy - 2, "#e8c48a", 1, 40); }
        } else { P.air = true; airT += dt; if (held && airT > 0.12) { P.a -= 8.200 * dt; P.spin -= 8.200 * dt; } else if (airT > 0.1) P.a += clamp(norm(ang - P.a), -1.100 * dt, 1.100 * dt); }
        if (buf > 0 && P.coy > 0) { buf = 0; P.coy = 0; P.vy = Math.min(P.vy, 0) * 0.5 - 430; P.y -= 4; P.air = true; airT = 0.02; tone(420, 0.1); tone(620, 0.1, "triangle", 0.05); }
        for (const o of things) {
          if (o.got) continue;
          if (o.k === "coin") { if (Math.hypot(o.x - P.x, hy(o.x) - o.up - (P.y - 16)) < 28) { o.got = true; coins++; pts += 10; tone(1175, 0.05); } }
          else if (Math.abs(o.x - P.x) < o.w + 10 && P.y > hy(o.x) - (o.k === "croc" ? 17 : 23)) { fall(P.x, P.y); return; }
          else if (!o.past && P.x > o.x + 25) { o.past = true; }
        }
        things = things.filter((o) => !o.got && o.x > P.x - 160); D.fxStep(dt);
        A.txt("[data-p]", num(Math.floor(pts))); A.txt("[data-c]", boost > 0 ? Q.turbo : ""); A.txt("[data-m]", num(Math.floor(P.x / 12)) + " m");
      };
      A.draw = () => {
        const H = A.H, base = H * 0.66, ox = 104 - P.x; camY += (P.y - camY) * 0.12; const lift = clamp(camY * 0.75 + Math.min(0, P.y - camY + 150) * 0.6, -400, 200), oy = base - lift;
        const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#2a1650"); sky.addColorStop(0.45, "#b03a7d"); sky.addColorStop(0.75, "#ff9a5c"); g.fillStyle = sky; g.fillRect(0, 0, W, H);
        g.fillStyle = "#ffd27a"; D.dot(250, H * 0.36, 52);
        g.fillStyle = "#6d2a73"; for (let i = -1; i < 9; i++) { const n = i + Math.floor((P.x * 0.12) / 52), x = n * 52 - P.x * 0.12, h = 50 + hash(n, 5) * 110; g.fillRect(x, H * 0.62 - h, 38, h + H); }
        g.fillStyle = "#d9628a"; g.fillRect(0, H * 0.6, W, H);
        g.save(); g.translate(ox, oy);
        for (let n = Math.floor((P.x - 150) / 230); n < (P.x + 330) / 230; n++) { const x = n * 230 + hash(n, 1) * 110, y = hy(x), h = 78 + hash(n, 2) * 40; g.strokeStyle = "#5e2a55"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y + 6); g.quadraticCurveTo(x + 4, y - h / 2, x + 12, y - h); g.stroke(); g.fillStyle = "#5e2a55"; for (let j = 0; j < 6; j++) { const a = Math.PI + (j / 5) * Math.PI; D.oval(x + 12 + Math.cos(a) * 17, y - h + 3 + Math.sin(a) * 8, 18, 4.500, Math.cos(a) * Math.sin(a) + (Math.cos(a) < 0 ? -0.35 : 0.35)); } }
        g.beginPath(); g.moveTo(P.x - 130, 900); for (let x = P.x - 130; x < P.x + 290; x += 7) g.lineTo(x, hy(x)); g.lineTo(P.x + 290, 900); g.closePath(); g.fillStyle = "#e8b878"; g.fill(); g.strokeStyle = "#fbe0ae"; g.lineWidth = 5; g.stroke();
        things.forEach((o) => {
          const y = hy(o.x); if (o.x > P.x + 300) return;
          if (o.k === "coin") { g.fillStyle = "#1f9d6b"; g.save(); g.translate(o.x, y - o.up); g.scale(Math.abs(Math.cos(t * 4 + o.x)) * 0.7 + 0.3, 1); D.rr(-10, -7, 20, 14, 3); g.fillStyle = "#bff5dd"; D.dot(0, 0, 3.500); g.restore(); return; }
          g.save(); g.translate(o.x, y); g.rotate(Math.atan(sl(o.x)));
          if (o.k === "box") { g.fillStyle = "#8a5a34"; D.rr(-14, -26, 28, 28, 3); g.strokeStyle = "#d9a566"; g.lineWidth = 3; g.strokeRect(-11, -23, 22, 22); g.beginPath(); g.moveTo(-11, -23); g.lineTo(11, -1); g.stroke(); }
          else { const m = Math.abs(Math.sin(t * 5 + o.x)) * 0.35; g.fillStyle = "#3c8a4b"; D.oval(6, -7, 19, 8); g.save(); g.translate(-6, -9); g.rotate(m); D.rr(-24, -5, 26, 7, 3); g.restore(); D.rr(-29, -6, 26, 6, 3); g.fillStyle = "#ffe066"; D.dot(-3, -15, 3); g.fillStyle = "#101828"; D.dot(-4, -15, 1.300); }
          g.restore();
        });
        // moto y piloto
        g.save(); g.translate(P.x, P.y - 9); g.rotate(P.a);
        if (boost > 0) { g.fillStyle = "#ffd27a"; g.beginPath(); g.moveTo(-20, -8); g.lineTo(-38 - Math.random() * 12, -4); g.lineTo(-20, -1); g.fill(); }
        g.fillStyle = "#101828"; D.dot(-14, 0, 9); D.dot(15, 0, 9); g.fillStyle = "#cfd8ee"; D.dot(-14, 0, 4); D.dot(15, 0, 4);
        g.strokeStyle = "#cfd8ee"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); g.moveTo(15, 0); g.lineTo(9, -17); g.lineTo(5, -19); g.stroke();
        g.fillStyle = "#31d0e0"; g.beginPath(); g.moveTo(-18, -10); g.lineTo(-4, -13); g.lineTo(9, -14); g.lineTo(5, -4); g.lineTo(-10, -3); g.fill();
        g.strokeStyle = "#27325c"; g.lineWidth = 6; g.beginPath(); g.moveTo(-6, -14); g.lineTo(2, -9); g.lineTo(-1, -2); g.stroke(); g.strokeStyle = "#ff5c9a"; g.lineWidth = 9; g.beginPath(); g.moveTo(-6, -16); g.lineTo(-1, -27); g.stroke(); g.lineWidth = 4.500; g.beginPath(); g.moveTo(0, -26); g.lineTo(7, -18); g.stroke();
        g.fillStyle = "#fff"; D.dot(2, -35, 7); g.fillStyle = "#101828"; D.rr(3, -38, 7, 5, 2); g.restore();
        D.fxDraw(); g.restore();
      };
      A.start(); return Object.assign(A.game, { state: () => ({ P, things, hy, sl, A, jump, pts, flips }) });
    },
  };
};
