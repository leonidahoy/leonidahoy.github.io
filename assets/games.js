/* Leónida Hoy — minijuegos (/minijuegos-gta-6/). Solo se carga en esa página. Dibujo y código propios. */
(() => {
  "use strict";
  const app = document.querySelector("[data-games]");
  if (!app) return;
  const X = JSON.parse(app.querySelector("[data-gm-x]").textContent), U = X.ui, T = X.t;
  const KEY = "lh-juegos", root = document.documentElement;
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } };
  const obj = (v) => (v && typeof v === "object" ? v : {});
  let S = read();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m));
  const num = (n) => new Intl.NumberFormat(X.loc, { useGrouping: "always" }).format(n);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const unit = (g, n) => num(n) + " " + (n === 1 ? X.one[g] : X.units[g]);
  const rnd = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // Día 1 = 29 de diciembre de 2026, según la fecha del dispositivo. app.js usa la misma cuenta para la portada
  const today = () => { const d = new Date(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 28)) / 864e5); };
  const mod = (a, n) => ((a % n) + n) % n;
  const missionId = () => X.ids[mod(today() - 1, X.ids.length)];
  const GOAL = { fuga: 1000, reparto: 5, pantano: 90, galeria: 1500, saltos: 1000, caja: 2, palabra: 1, doble: 8, precio: 6, parejas: 16, truco: 5 };
  const LESS = { parejas: true }; // aquí gana la marca más baja
  const RANKS = [0, 100, 300, 700, 1500, 3000, 6000];
  const rankOf = (xp) => { let r = 0; RANKS.forEach((n, i) => { if (xp >= n) r = i; }); return r; };
  const buzz = (n) => { try { if (navigator.vibrate) navigator.vibrate(n || 10); } catch (e) {} };

  // ---------- sonido: apagado hasta que se pide ----------
  let ac = null;
  const tone = (f, d, type, at) => {
    if (!S.snd) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      const t = ac.currentTime + (at || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = type || "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d);
    } catch (e) {}
  };
  const good = () => { tone(660, 0.12); tone(990, 0.16, "triangle", 0.08); buzz(12); };
  const bad = () => { tone(150, 0.25, "sawtooth"); buzz(40); };

  // ---------- portada de los juegos ----------
  const q = (s) => app.querySelector(s);
  function paint() {
    const xp = S.xp || 0, r = rankOf(xp), top = r === RANKS.length - 1, best = obj(S.best);
    q("[data-gm-rank]").textContent = X.ranks[r];
    q("[data-gm-bar]").style.width = (top ? 100 : Math.round(((xp - RANKS[r]) / (RANKS[r + 1] - RANKS[r])) * 100)) + "%";
    q("[data-gm-next]").textContent = top ? T.top : fill(T.next, { n: num(RANKS[r + 1] - xp), r: X.ranks[r + 1] });
    const st = obj(S.days), alive = st.last >= today() - 1 && st.n;
    q("[data-gm-streak]").textContent = !alive ? T.streak0 : st.n > 1 ? fill(T.streak, { n: st.n }) : st.last === today() ? T.streak1 : T.streak0;
    const m = missionId(), done = S.mis === today();
    q("[data-gm-mt]").textContent = done ? T.missionDone : T.mission[m];
    q("[data-gm-mgo]").hidden = done;
    q("[data-gm-mgo]").setAttribute("href", "#" + m);
    app.querySelectorAll("[data-gm-best]").forEach((b) => {
      const v = best[b.getAttribute("data-gm-best")];
      b.hidden = !v; if (v) b.textContent = fill(b.getAttribute("data-gm-best") === "palabra" ? T.solvedN : T.best, { n: num(v) });
    });
  }

  // ---------- ventana del juego ----------
  let stage = null, game = null, cur = "", opener = null, inPage = false;
  const el = (cls, html, tag) => { const n = document.createElement(tag || "div"); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
  const btn = (cls, text, fn) => { const b = el(cls, esc(text), "button"); b.type = "button"; b.addEventListener("click", fn); return b; };
  const ICON = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    on: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    off: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    life: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 20.500S3.500 15 3.500 9A4.500 4.500 0 0 1 12 6.800 4.500 4.500 0 0 1 20.500 9c0 6-8.500 11.500-8.500 11.500z"/></svg>',
  };
  const lives = (n, of) => `<span class="gm-lives" role="img" aria-label="${esc(U.lives)}: ${n}">${Array.from({ length: of || 3 }, (_, i) => `<i class="${i < n ? "" : "is-off"}">${ICON.life}</i>`).join("")}</span>`;

  function open(id) {
    if (!GAMES[id]) return;
    if (!stage) {
      stage = el("gm-stage", '<div class="gm-win"><div class="gm-top"><b id="gm-name"></b><button type="button" class="gm-ib" data-snd></button><button type="button" class="gm-ib" data-x></button></div><div class="gm-body"></div></div>');
      stage.setAttribute("role", "dialog"); stage.setAttribute("aria-modal", "true"); stage.setAttribute("aria-labelledby", "gm-name");
      const x = stage.querySelector("[data-x]"), s = stage.querySelector("[data-snd]");
      x.innerHTML = ICON.x; x.setAttribute("aria-label", U.close);
      const ps = () => { s.innerHTML = S.snd ? ICON.on : ICON.off; s.setAttribute("aria-label", S.snd ? U.soundOff : U.soundOn); };
      s.addEventListener("click", () => { S.snd = !S.snd; save(); ps(); tone(660, 0.12); }); ps();
      x.addEventListener("click", close);
      stage.addEventListener("click", (e) => { if (e.target === stage) close(); });
      // Los gestos de la web (deslizar, tirar para actualizar) no actúan dentro del juego
      ["touchstart", "touchmove"].forEach((t) => stage.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
    }
    if (game && game.stop) game.stop();
    game = null;
    if (!stage.isConnected) {
      opener = app.querySelector('[data-gm-open="' + id + '"]');
      document.body.appendChild(stage);
      Array.prototype.forEach.call(document.body.children, (n) => { if (n !== stage && !n.inert) { n.inert = true; n.setAttribute("data-gm-inert", ""); } });
      root.classList.add("sheet-lock", "gm-on");
    }
    cur = id;
    stage.querySelector("#gm-name").textContent = X.names[id];
    intro();
  }
  const body = () => stage.querySelector(".gm-body");
  function intro() {
    const b = body(), box = el("gm-intro", `<span class="gm-intro__pic">${app.querySelector('[data-gm-open="' + cur + '"] .gm-card__pic').innerHTML}</span><p>${esc(X.how[cur])}</p>`);
    const m = missionId();
    if (m === cur && S.mis !== today()) box.appendChild(el("gm-goal", esc(T.mission[m]), "p"));
    const best = obj(S.best)[cur];
    if (best && cur !== "palabra") box.appendChild(el("muted small", esc(fill(U.bestIs, { n: num(best) })), "p"));
    const go = btn("btn btn--primary btn--big", U.start, start);
    box.appendChild(go); b.className = "gm-body"; b.replaceChildren(box); go.focus({ preventScroll: true });
  }
  function start() {
    if (game && game.stop) game.stop();
    const b = body(); b.className = "gm-body gm-body--" + cur; b.replaceChildren(); b.scrollTop = 0;
    game = GAMES[cur](b);
  }
  function shut() {
    if (!stage || !stage.isConnected) return;
    if (game && game.stop) game.stop();
    game = null; cur = "";
    stage.remove();
    document.querySelectorAll("[data-gm-inert]").forEach((n) => { n.inert = false; n.removeAttribute("data-gm-inert"); });
    root.classList.remove("sheet-lock", "gm-on");
    paint();
    if (opener) opener.focus({ preventScroll: true });
  }
  function close() {
    if (inPage) { inPage = false; history.back(); return; } // «atrás» quita el #juego y cierra
    history.replaceState(null, "", location.pathname + location.search); shut();
  }
  function route() { const id = location.hash.slice(1); if (GAMES[id]) { if (id !== cur) open(id); } else { inPage = false; shut(); } }
  window.addEventListener("hashchange", route);
  q("[data-gm-rand]").addEventListener("click", () => { const id = X.ids[rnd(X.ids.length)]; history.pushState(null, "", "#" + id); inPage = true; open(id); });
  app.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.getAttribute("href").slice(1);
    if (!GAMES[id]) return;
    e.preventDefault(); // sin el salto del navegador hasta la ficha
    history.pushState(null, "", "#" + id); inPage = true; open(id);
  });
  window.addEventListener("popstate", route);
  document.addEventListener("keydown", (e) => {
    if (!cur) return;
    e.stopPropagation(); // los atajos de la web no actúan mientras se juega
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (game && game.key && game.key(e.key, e)) e.preventDefault();
  }, true);

  // Cierre de una partida: récord, puntos de rango, misión, racha y siguiente juego
  function finish(o) {
    const id = cur, d = today(), best = obj(S.best), old = best[id], days = obj(S.days);
    const disk = read(); if (disk.xp !== undefined || disk.snd !== undefined) S = Object.assign(disk, { snd: S.snd }); // otra pestaña pudo guardar algo
    const ok = o.metric !== null && o.metric > 0;
    const record = ok && (!old || (LESS[id] ? o.metric < old : o.metric > old));
    if (record) { best[id] = o.metric; S.best = best; }
    const hit = ok && (o.goal !== undefined ? o.goal : LESS[id] ? o.metric <= GOAL[id] : o.metric >= GOAL[id]);
    const mission = id === missionId() && S.mis !== d && hit;
    if (mission) S.mis = d;
    if (days.last !== d) S.days = { last: d, n: days.last === d - 1 ? (days.n || 0) + 1 : 1 };
    const was = rankOf(S.xp || 0), xp = Math.round(clamp(o.xp, 0, 100)) + (mission ? 100 : 0);
    S.xp = (S.xp || 0) + xp;
    const now = rankOf(S.xp);
    save();
    if (game && game.stop) game.stop();
    game = null;
    const next = X.ids[(X.ids.indexOf(id) + 1) % X.ids.length];
    const box = el("gm-end", `<p class="gm-k">${esc(o.title)}</p>${o.big ? `<p class="gm-end__n">${esc(o.big)}</p>` : ""}${o.note ? `<p>${esc(o.note)}</p>` : ""}${o.html || ""}`);
    const list = el("gm-end__l", "", "ul");
    if (record && old && !o.noBest) list.appendChild(el("is-ok", esc(U.record), "li"));
    else if (best[id] && !o.noBest) list.appendChild(el("", esc(fill(U.bestIs, { n: num(best[id]) })), "li"));
    if (mission) list.appendChild(el("is-ok", esc(U.missionOk), "li"));
    if (xp) list.appendChild(el("", esc(fill(U.xp, { n: xp })), "li"));
    if (now > was) list.appendChild(el("is-ok", esc(fill(U.up, { r: X.ranks[now] })), "li"));
    box.appendChild(list);
    const row = el("gm-end__b"), again = btn("btn btn--primary", o.again || U.again, start);
    row.appendChild(again);
    if (ok) {
      const text = o.share || fill(U.shareT, { n: num(o.metric), u: o.metric === 1 ? X.one[id] : X.units[id], g: X.names[id] }), url = X.url + "#" + id;
      const sh = btn("btn btn--ghost", U.share, () => {
        if (navigator.share) { navigator.share({ text, url }).catch(() => {}); return; }
        const full = text + "\n" + url;
        const done = () => { sh.textContent = U.copied; setTimeout(() => { sh.textContent = U.share; }, 1800); };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(full).then(done, () => window.prompt("", full)); else window.prompt("", full);
      });
      row.appendChild(sh);
    }
    row.appendChild(btn("btn btn--ghost gm-end__next", fill(U.nextG, { g: X.names[next] }), () => { history.replaceState(null, "", "#" + next); open(next); }));
    box.appendChild(row);
    const b = body(); b.className = "gm-body"; b.replaceChildren(box); b.scrollTop = 0;
    again.focus({ preventScroll: true });
    if (record || mission || now > was) { tone(523, 0.14); tone(659, 0.14, "triangle", 0.12); tone(784, 0.26, "triangle", 0.24); }
  }
  // Temporizadores que se paran solos al cerrar el juego
  const timers = () => { const l = new Set(); return { set: (f, ms) => { const t = setTimeout(() => { l.delete(t); f(); }, ms); l.add(t); }, clear: () => { l.forEach(clearTimeout); l.clear(); } }; };
  // Cuenta atrás con barra: se congela si la pestaña queda oculta
  const countdown = (bar, ms, end) => {
    let left = ms, last = performance.now(), id = 0, on = true;
    const step = (t) => { if (!on) return; if (!document.hidden) left -= Math.min(100, Math.max(0, t - last)); last = t; bar.style.transform = `scaleX(${Math.max(0, left / ms)})`; if (left <= 0) { on = false; end(); return; } id = requestAnimationFrame(step); };
    id = requestAnimationFrame(step);
    return { stop: () => { on = false; cancelAnimationFrame(id); }, left: () => left };
  };

  const GAMES = {
    // ================= La fuga =================
    fuga(host) {
      const W = 360, H = 560, L0 = 50, R0 = 310, LANE = (R0 - L0) / 4, laneX = (i) => L0 + LANE * (i + 0.5);
      const hud = el("fg-hud", `<span><b data-p>0</b> <small>${esc(U.score)}</small></span><span class="fg-stars" data-s role="img"></span><span data-l></span>`);
      const wrap = el("fg-wrap"), cv = el("", undefined, "canvas"), msg = el("fg-msg"), pause = btn("fg-pause btn btn--primary", U.resume, () => resume());
      cv.setAttribute("role", "img"); cv.setAttribute("aria-label", X.names.fuga + ". " + X.how.fuga);
      pause.hidden = true; msg.setAttribute("role", "status");
      wrap.append(cv, msg, pause); host.append(hud, wrap);
      const g = cv.getContext("2d"), pEl = hud.querySelector("[data-p]"), sEl = hud.querySelector("[data-s]"), lEl = hud.querySelector("[data-l]");
      let k = 1;
      const size = () => { const w = wrap.clientWidth, h = wrap.clientHeight, s = Math.min(w / W, h / H), d = Math.min(2, window.devicePixelRatio || 1); cv.style.width = W * s + "px"; cv.style.height = H * s + "px"; cv.width = Math.round(W * s * d); cv.height = Math.round(H * s * d); k = s * d; };
      size(); window.addEventListener("resize", size);
      const P = { x: laneX(1), y: H - 130, w: 32, h: 60, vx: 0, tilt: 0 };
      const COLORS = ["#ffb84d", "#31d0e0", "#a98bff", "#3ee0a1", "#ff8a6b", "#c9d4f0"];
      let cars = [], cops = [], items = [], sparks = [], t = 0, dist = 0, pts = 0, stars = 1, starAt = 0, life = 3, safe = 0, nextCar = 0.6, nextCop = 4, nextItem = 3, scroll = 0, dead = false, run = true, raf = 0, last = 0, held = { l: false, r: false }, target = null, msgT = 0, shown = [-1, -1, -1];
      const say = (s) => { msg.textContent = s; msg.classList.add("is-on"); clearTimeout(msgT); msgT = setTimeout(() => msg.classList.remove("is-on"), 1300); };
      const free = (x, y, gap) => cars.concat(cops).every((c) => Math.abs(c.x - x) > 40 || Math.abs(c.y - y) > gap);
      const boom = (x, y, c) => { for (let i = 0; i < 12; i++) sparks.push({ x, y, vx: (Math.random() - 0.5) * 240, vy: (Math.random() - 0.5) * 240, t: 0.5, c }); };
      const hits = (a, b, m) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 - m && Math.abs(a.y - b.y) < (a.h + b.h) / 2 - m;
      function hurt(c) {
        if (safe > 0 || dead) return;
        life--; safe = 1.6; bad(); boom((P.x + c.x) / 2, (P.y + c.y) / 2, "#ffd27a");
        if (life <= 0) { dead = true; boom(P.x, P.y, "#ff5c9a"); setTimeout(() => { if (run) { run = false; const s = Math.floor(pts); finish({ title: U.over, big: num(s), metric: s, xp: s / 25 }); } }, 700); }
      }
      function update(dt) {
        t += dt; safe = Math.max(0, safe - dt);
        const speed = Math.min(430, 210 + t * 3.2); // píxeles por segundo
        scroll += speed * dt;
        if (!dead) { dist += speed * dt; pts += speed * dt * 0.045; }
        // coche propio
        const before = P.x;
        if (held.l || held.r) { target = null; P.x += ((held.r ? 1 : 0) - (held.l ? 1 : 0)) * 300 * dt; }
        else if (target !== null) P.x += clamp(target - P.x, -520 * dt, 520 * dt);
        P.x = clamp(P.x, L0 + 18, R0 - 18);
        P.tilt += (clamp((P.x - before) / dt / 1500, -0.22, 0.22) - P.tilt) * Math.min(1, dt * 12);
        // estrellas: suben con el tiempo
        starAt += dt; if (starAt > 11 && stars < 5) { starAt = 0; stars++; say(U.star); tone(740, 0.1, "square"); tone(560, 0.14, "square", 0.12); }
        // tráfico
        if ((nextCar -= dt) <= 0) {
          nextCar = Math.max(0.38, 0.95 - t * 0.008) * (0.8 + Math.random() * 0.5);
          const lane = rnd(4), v = 90 + rnd(60);
          // nunca más de tres carriles tapados a la misma altura
          const blocked = new Set(cars.filter((c) => c.y < 130).map((c) => c.lane));
          if (free(laneX(lane), -50, 105) && (blocked.has(lane) || blocked.size < 2)) cars.push({ x: laneX(lane), y: -50, w: 32, h: 58, lane, v, c: COLORS[rnd(COLORS.length)], near: false });
        }
        cars.forEach((c) => {
          c.y += (speed - c.v) * dt;
          if (!c.out && hits(P, c, 4)) { hurt(c); if (safe > 1.5) c.out = true; }
          if (!c.near && !dead && Math.abs(c.y - P.y) < 24 && Math.abs(c.x - P.x) < 46) { c.near = true; if (safe <= 0) { pts += 15; tone(880, 0.05); } }
          if (c.out) { c.x += (c.x < W / 2 ? -1 : 1) * 160 * dt; c.r = (c.r || 0) + dt * 3; }
        });
        cars = cars.filter((c) => c.y < H + 80 && c.x > -50 && c.x < W + 50);
        // patrullas: salen de atrás, buscan tu carril y se estrellan con el tráfico
        if ((nextCop -= dt) <= 0) {
          nextCop = Math.max(1.5, 5.6 - stars * 0.85) * (0.85 + Math.random() * 0.4);
          if (cops.filter((c) => !c.out).length < Math.ceil(stars / 2)) { const x = P.x < W / 2 ? laneX(2 + rnd(2)) : laneX(rnd(2)); cops.push({ x, y: H + 60, w: 32, h: 60, t: 0, ram: 1.1 + Math.random() }); }
        }
        cops.forEach((c) => {
          c.t += dt;
          if (c.out) { c.y += speed * 0.8 * dt; c.r = (c.r || 0) + dt * 4; return; }
          const leave = c.t > 6;
          c.y += leave ? 150 * dt : clamp(P.y + 6 - c.y, -150 * dt, 60 * dt);
          const chase = c.t > c.ram ? 60 + stars * 16 : 0;
          if (!leave) c.x += clamp(P.x - c.x, -chase * dt, chase * dt);
          c.x = clamp(c.x, L0 + 18, R0 - 18);
          if (hits(P, c, 4)) { hurt(c); if (safe > 1.5) { c.out = true; } }
          cars.forEach((o) => { if (!o.out && !c.out && hits(c, o, 6)) { c.out = o.out = true; pts += 50; boom(c.x, c.y, "#ffb84d"); tone(200, 0.18, "square"); say(U.cash); } });
        });
        cops = cops.filter((c) => c.y < H + 90);
        // billetes y taller
        if ((nextItem -= dt) <= 0) { nextItem = 2.2 + Math.random() * 1.6; const paint2 = stars > 2 && Math.random() < 0.3, x = laneX(rnd(4)); if (free(x, -40, 80)) items.push({ x, y: -40, w: 30, h: 30, paint: paint2 }); }
        items.forEach((i) => { i.y += speed * dt; if (!dead && hits(P, i, 0)) { i.got = true; if (i.paint) { stars = 0; starAt = 6; cops.forEach((c) => { c.t = 9; }); say(U.taller); good(); } else { pts += 50; say(U.cash); tone(1040, 0.08); } } });
        items = items.filter((i) => !i.got && i.y < H + 40);
        sparks.forEach((s) => { s.t -= dt; s.x += s.vx * dt; s.y += s.vy * dt; }); sparks = sparks.filter((s) => s.t > 0);
        const now = [Math.floor(pts), stars, life];
        if (now[0] !== shown[0]) pEl.textContent = num(now[0]);
        if (now[1] !== shown[1]) { sEl.textContent = "★".repeat(stars) + "☆".repeat(5 - stars); sEl.setAttribute("aria-label", stars + "/5"); }
        if (now[2] !== shown[2]) lEl.innerHTML = lives(life);
        shown = now;
      }
      const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); };
      function car(c, color, o) {
        g.save(); g.translate(c.x, c.y); g.rotate(c.r || o.tilt || 0);
        g.fillStyle = "rgba(0,0,0,.28)"; rr(-c.w / 2 + 3, -c.h / 2 + 5, c.w, c.h, 9);
        g.fillStyle = "#0b1020"; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => rr(a * (c.w / 2) - 3, b * 17 - 7, 6, 14, 2));
        g.fillStyle = color; rr(-c.w / 2, -c.h / 2, c.w, c.h, 9);
        g.fillStyle = "rgba(255,255,255,.16)"; rr(-c.w / 2 + 4, -c.h / 2 + 3, c.w - 8, 12, 5);
        g.fillStyle = "#0d1530"; rr(-c.w / 2 + 5, -13, c.w - 10, 11, 3); rr(-c.w / 2 + 6, 13, c.w - 12, 8, 3);
        g.fillStyle = o.top || color; rr(-c.w / 2 + 5, -2, c.w - 10, 14, 3);
        g.fillStyle = "#fff3c4"; g.fillRect(-c.w / 2 + 4, -c.h / 2, 7, 3); g.fillRect(c.w / 2 - 11, -c.h / 2, 7, 3);
        g.fillStyle = "#ff3b5c"; g.fillRect(-c.w / 2 + 4, c.h / 2 - 3, 7, 3); g.fillRect(c.w / 2 - 11, c.h / 2 - 3, 7, 3);
        if (o.cop) { const f = Math.floor(t * 7) % 2; g.fillStyle = f ? "#ff3b5c" : "#6d2436"; rr(-11, 1, 11, 6, 2); g.fillStyle = f ? "#23407f" : "#4aa0ff"; rr(0, 1, 11, 6, 2); }
        g.restore();
      }
      function draw() {
        g.setTransform(k, 0, 0, k, 0, 0);
        g.fillStyle = "#0f3a45"; g.fillRect(0, 0, W, H);
        g.fillStyle = "#e8c48a"; g.fillRect(L0 - 16, 0, 10, H); g.fillRect(R0 + 6, 0, 10, H);
        g.fillStyle = "#1c2541"; g.fillRect(L0 - 6, 0, R0 - L0 + 12, H);
        g.fillStyle = "#ffd27a"; g.fillRect(L0 - 4, 0, 3, H); g.fillRect(R0 + 1, 0, 3, H);
        g.fillStyle = "#58668f"; for (let i = 1; i < 4; i++) for (let y = -60 + (scroll % 60); y < H; y += 60) g.fillRect(L0 + LANE * i - 2, y, 4, 30);
        for (let i = 0; i < 6; i++) { // palmeras a los lados
          const y = ((i * 190 + scroll) % 1140) - 60, x = i % 2 ? W - 16 : 16; if (y > H + 40) continue;
          g.save(); g.translate(x, y); g.rotate(i); g.fillStyle = "#1f7a5c"; for (let j = 0; j < 7; j++) { g.rotate((Math.PI * 2) / 7); g.beginPath(); g.ellipse(13, 0, 14, 4.500, 0, 0, 7); g.fill(); } g.fillStyle = "#8a5a34"; g.beginPath(); g.arc(0, 0, 4, 0, 7); g.fill(); g.restore();
        }
        items.forEach((i) => {
          g.save(); g.translate(i.x, i.y);
          if (i.paint) { g.fillStyle = "#ff5c9a"; rr(-15, -15, 30, 30, 9); g.fillStyle = "#fff"; rr(-8, -9, 16, 8, 2); g.fillRect(-1.500, -1, 3, 5); rr(-3, 3, 6, 8, 2); }
          else { g.fillStyle = "#1f9d6b"; rr(-15, -9, 30, 18, 4); g.fillStyle = "#bff5dd"; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); g.fillRect(-12, -1.500, 4, 3); g.fillRect(8, -1.500, 4, 3); }
          g.restore();
        });
        cars.forEach((c) => car(c, c.c, {}));
        cops.forEach((c) => car(c, "#eef3ff", { cop: true, top: "#1a2750" }));
        if (!(safe > 0 && !dead && Math.floor(t * 12) % 2)) car(P, dead ? "#5b2a44" : "#ff5c9a", { tilt: P.tilt, top: dead ? "" : "#ff86b4" });
        sparks.forEach((s) => { g.globalAlpha = Math.max(0, s.t * 2); g.fillStyle = s.c; g.fillRect(s.x - 3, s.y - 3, 6, 6); }); g.globalAlpha = 1;
      }
      const loop = (now) => { if (!run) return; const dt = Math.min(0.034, Math.max(0.001, (now - last) / 1000)); last = now; update(dt); draw(); raf = requestAnimationFrame(loop); };
      const hold = () => { if (!run || dead || !pause.hidden) return; cancelAnimationFrame(raf); held.l = held.r = false; pause.hidden = false; pause.focus({ preventScroll: true }); };
      const resume = () => { pause.hidden = true; last = performance.now(); raf = requestAnimationFrame(loop); };
      const vis = () => { if (document.hidden) hold(); };
      document.addEventListener("visibilitychange", vis); window.addEventListener("blur", hold);
      // El dedo no tapa el coche: se mueve lo mismo que el dedo, desde donde estuviera
      let px = null, ox = 0;
      const move = (e) => { if (px === null) return; const s = W / cv.clientWidth; target = clamp(ox + (e.clientX - px) * s * 1.25, L0 + 18, R0 - 18); };
      wrap.addEventListener("pointerdown", (e) => { if (!pause.hidden) return; px = e.clientX; ox = P.x; try { wrap.setPointerCapture(e.pointerId); } catch (x) {} });
      wrap.addEventListener("pointermove", move);
      ["pointerup", "pointercancel"].forEach((n) => wrap.addEventListener(n, () => { px = null; }));
      const up = (e) => { if (e.key === "ArrowLeft" || e.key === "a") held.l = false; if (e.key === "ArrowRight" || e.key === "d") held.r = false; };
      window.addEventListener("keyup", up);
      last = performance.now(); raf = requestAnimationFrame(loop);
      return {
        key: (key) => { if (!pause.hidden) return false; if (key === "ArrowLeft" || key === "a") return (held.l = true); if (key === "ArrowRight" || key === "d") return (held.r = true); return key === "ArrowUp" || key === "ArrowDown" || key === " "; },
        stop: () => { run = false; cancelAnimationFrame(raf); clearTimeout(msgT); window.removeEventListener("resize", size); window.removeEventListener("blur", hold); window.removeEventListener("keyup", up); document.removeEventListener("visibilitychange", vis); },
      };
    },

    // ================= Caja fuerte =================
    caja(host) {
      const R = 120, arc = (a, w) => { const p = (d) => [150 + R * Math.sin((d * Math.PI) / 180), 150 - R * Math.cos((d * Math.PI) / 180)].map((n) => n.toFixed(2)).join(" "); return `M${p(a - w / 2)}A${R} ${R} 0 0 1 ${p(a + w / 2)}`; };
      host.innerHTML = `<div class="gm-row"><b data-b></b><span data-l></span></div><button type="button" class="cj" aria-label="${esc(U.tapHere)}"><svg viewBox="0 0 300 300" aria-hidden="true"><circle cx="150" cy="150" r="${R}" class="cj-t"/><path data-z class="cj-z"/><g data-n><path d="M150 150V38" class="cj-n"/></g><circle cx="150" cy="150" r="62" class="cj-c"/></svg><span class="cj-m" data-m></span></button><p class="gm-c muted" data-s role="status"></p>`;
      const q2 = (s) => host.querySelector(s), z = q2("[data-z]"), n = q2("[data-n]"), dial = q2(".cj");
      let box = 1, lock = 0, life = 3, a = 0, dir = 1, zone = 90, width = 60, raf = 0, last = performance.now(), run = true, hold = 0;
      const turn = () => { let d; do { d = rnd(360); } while (Math.abs(((d - a + 540) % 360) - 180) < 70); zone = d; width = Math.max(17, 54 - lock * 5 - (box - 1) * 6); z.setAttribute("d", arc(zone, width)); };
      const show = () => { q2("[data-b]").textContent = fill(U.box, { n: box }); q2("[data-l]").innerHTML = lives(life); q2("[data-m]").textContent = lock + "/5"; q2("[data-s]").textContent = fill(U.locks, { n: Math.min(5, lock + 1) }); };
      const speed = () => Math.min(400, 125 + lock * 17 + (box - 1) * 32);
      const loop = (t) => { if (!run) return; const dt = Math.min(0.05, Math.max(0, (t - last) / 1000)); last = t; if (hold > 0) hold -= dt; else a = (a + dir * speed() * dt + 360) % 360; n.setAttribute("transform", `rotate(${a.toFixed(2)} 150 150)`); raf = requestAnimationFrame(loop); };
      const flash = (c) => { dial.classList.remove("is-ok", "is-no"); void dial.offsetWidth; dial.classList.add(c); };
      function tap() {
        if (!run || hold > 0) return;
        const off = Math.abs(((a - zone + 540) % 360) - 180);
        if (off <= width / 2 + 2) {
          good(); flash("is-ok"); lock++; dir = -dir;
          if (lock === 5) { show(); q2("[data-m]").textContent = U.open; box++; lock = 0; hold = 1.1; tone(1318, 0.3, "triangle", 0.16); tm.set(() => { show(); turn(); }, 1050); return; }
          turn();
        } else { bad(); flash("is-no"); life--; if (life <= 0) { run = false; show(); const won = box - 1; tm.set(() => finish({ title: U.over, big: unit("caja", won), metric: won, xp: won * 25 + lock * 4 }), 600); return; } }
        show();
      }
      const tm = timers();
      dial.addEventListener("pointerdown", (e) => { e.preventDefault(); tap(); });
      dial.addEventListener("click", (e) => { if (e.detail === 0) tap(); }); // lectores de pantalla y teclado
      turn(); show(); raf = requestAnimationFrame(loop);
      return { key: (key, e) => { if (key !== " " && key !== "Enter") return false; if (e.target.closest && e.target.closest(".gm-top")) return false; if (!e.repeat) tap(); return true; }, stop: () => { run = false; cancelAnimationFrame(raf); tm.clear(); } };
    },

    // ================= Palabra del día =================
    palabra(host) {
      const all = Object.keys(X.words).reduce((l, g) => l.concat(X.words[g].map((w) => [w, g])), []), day = today();
      const lang = X.loc.slice(0, 2), DK = "pal_" + lang;
      const saved = obj(S[DK]), done = saved.d === day && saved.end;
      // Paso coprimo con el total: recorre todas las palabras antes de repetir
      let step = 47; const gcd = (a, b) => (b ? gcd(b, a % b) : a); while (gcd(step, all.length) > 1) step += 2;
      const daily = !done, [word, group] = daily ? all[mod(day * step, all.length)] : all[rnd(all.length)];
      let rows = daily && saved.d === day && Array.isArray(saved.r) ? saved.r.slice(0, 5) : [], cur2 = "", busy = false;
      host.innerHTML = `<div class="gm-row"><b>${esc(daily ? U.daily : U.free)}</b><button type="button" class="btn btn--ghost pl-h">${esc(U.hint)}</button></div><p class="gm-c muted pl-s" role="status">&nbsp;</p><div class="pl-g">${Array.from({ length: 6 }, () => `<div class="pl-r">${"<i></i>".repeat(5)}</div>`).join("")}</div><div class="pl-k">${X.keys.map((r, i) => `<div>${i === 2 ? `<button type="button" class="pl-w" data-k="Enter">${esc(U.enter)}</button>` : ""}${r.split("").map((c) => `<button type="button" data-k="${c}">${c}</button>`).join("")}${i === 2 ? `<button type="button" class="pl-w" data-k="Backspace">${esc(U.del)}</button>` : ""}</div>`).join("")}</div>`;
      const st = host.querySelector(".pl-s"), rEl = host.querySelectorAll(".pl-r"), tm = timers();
      const judge = (w) => { const r = Array(5).fill("miss"), left = {}; for (let i = 0; i < 5; i++) if (w[i] === word[i]) r[i] = "hit"; else left[word[i]] = (left[word[i]] || 0) + 1; for (let i = 0; i < 5; i++) if (r[i] !== "hit" && left[w[i]]) { r[i] = "near"; left[w[i]]--; } return r; };
      const row = (n, w) => { const j = judge(w); Array.prototype.forEach.call(rEl[n].children, (c, i) => { c.textContent = w[i]; c.className = "is-" + j[i]; c.style.transitionDelay = i * 90 + "ms"; const b = host.querySelector(`[data-k="${w[i]}"]`); if (b && !b.classList.contains("is-hit") && !(j[i] === "miss" && b.classList.contains("is-near"))) { b.className = "is-" + j[i]; b.setAttribute("aria-label", w[i] + ", " + U[j[i]]); } }); return j; };
      const type = () => Array.prototype.forEach.call(rEl[rows.length].children, (c, i) => { c.textContent = cur2[i] || ""; c.classList.toggle("is-on", !!cur2[i]); });
      rows.forEach((w, i) => row(i, w));
      function press(key) {
        if (busy) return;
        if (key === "Backspace") { cur2 = cur2.slice(0, -1); type(); return; }
        if (key === "Enter") {
          if (cur2.length < 5) { st.textContent = U.short; rEl[rows.length].classList.remove("is-no"); void rEl[rows.length].offsetWidth; rEl[rows.length].classList.add("is-no"); return; }
          const w = cur2, j = row(rows.length, w); rows.push(w); cur2 = "";
          st.textContent = w.split("").map((c, i) => `${c}: ${U[j[i]]}`).join(", "); st.classList.add("sr-only");
          const won = w === word, end = won || rows.length === 6;
          if (daily) { S[DK] = { d: day, r: rows, end }; save(); }
          if (won) good(); else tone(330, 0.08);
          if (end) {
            busy = true;
            const n = rows.length, sq = rows.map((x) => judge(x).map((v) => (v === "hit" ? "🟩" : v === "near" ? "🟨" : "⬛")).join("")).join("\n");
            const solved = (obj(S.best).palabra || 0) + (won ? 1 : 0);
            tm.set(() => finish({ title: won ? U.win : U.over, big: word, note: [won ? fill(U.solved, { n }) : "", daily ? U.tomorrow : ""].filter(Boolean).join(". ").replace("..", "."), html: `<div class="pl-m" aria-hidden="true">${rows.map((x) => `<div>${judge(x).map((v) => `<i class="is-${v}"></i>`).join("")}</div>`).join("")}</div>`, metric: won ? solved : 0, goal: won && daily, noBest: true, xp: won ? (daily ? 60 : 20) + (6 - n) * 6 : 5, again: U.free, share: daily ? fill(U.wshare, { n }) + "\n" + sq : fill(U.shareT, { n: solved, u: solved === 1 ? X.one.palabra : X.units.palabra, g: X.names.palabra }) }), 1250);
          }
          return;
        }
        if (cur2.length < 5) { cur2 += key; type(); st.classList.remove("sr-only"); if (st.textContent !== U.hints[group]) st.textContent = "\u00a0"; }
      }
      host.querySelector(".pl-k").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) { press(b.getAttribute("data-k")); buzz(4); } });
      host.querySelector(".pl-h").addEventListener("click", () => { st.classList.remove("sr-only"); st.textContent = U.hints[group]; });
      return {
        key: (key, e) => {
          const c = key.length === 1 ? key.toUpperCase().replace(/[ÁÉÍÓÚÜ]/g, (x) => "AEIOUU"["ÁÉÍÓÚÜ".indexOf(x)]) : key;
          if (key === "Enter" && e.target.closest && e.target.closest("button") && !e.target.closest(".pl-k")) return false;
          if (key === "Enter" || key === "Backspace" || /^[A-ZÑ]$/.test(c)) { press(c); return true; }
          return false;
        },
        stop: () => tm.clear(),
      };
    },

    // ================= ¿Qué coche es? =================
    doble(host) {
      host.innerHTML = `<div class="gm-row"><b data-n>0</b><span data-l></span></div><div class="gm-time" aria-hidden="true"><i></i></div><div class="db-q"><small>${esc(U.which)}</small><b data-r></b></div><div class="db-o"></div><p class="gm-c" data-s role="status">&nbsp;</p>`;
      const q2 = (s) => host.querySelector(s), bar = q2(".gm-time i"), o = q2(".db-o"), tm = timers();
      // Dos coches que comparten marca o modelo real no salen juntos: habría dos respuestas defendibles
      const words = (r) => r.toLowerCase().replace(/chevy/g, "chevrolet").replace(/\bvw\b/g, "volkswagen").replace(/\bram\b/g, "dodge").match(/[a-zà-ÿ]{3,}/g) || [];
      let deck = shuffle(X.cars), n = 0, life = 3, cd = null, open2 = false, ans = "";
      const show = () => { q2("[data-n]").textContent = unit("doble", n); q2("[data-l]").innerHTML = lives(life); };
      function ask() {
        if (!deck.length) deck = shuffle(X.cars);
        const c = deck.pop(), used = new Set(words(c[1])), opts = [c];
        const same = shuffle(X.cars.filter((x) => x[2] === c[2])).concat(shuffle(X.cars));
        for (const x of same) { if (opts.length === 4) break; if (!words(x[1]).some((w) => used.has(w)) && !opts.some((y) => y[0] === x[0])) { words(x[1]).forEach((w) => used.add(w)); opts.push(x); } }
        ans = c[0]; q2("[data-r]").textContent = c[1]; q2("[data-s]").textContent = "\u00a0";
        o.replaceChildren(...shuffle(opts).map((x) => btn("", x[0], (e) => pick(x[0], e.currentTarget))));
        open2 = true; cd = countdown(bar, Math.max(7000, 15000 - n * 350), () => pick("", null)); show();
      }
      function pick(name, b) {
        if (!open2) return; open2 = false; cd.stop();
        const ok = name === ans;
        o.querySelectorAll("button").forEach((x) => { x.setAttribute("aria-disabled", "true"); if (x.textContent === ans) x.classList.add("is-ok"); });
        if (ok) { n++; good(); } else { life--; bad(); if (b) b.classList.add("is-no"); }
        q2("[data-s]").textContent = ok ? U.right : fill(U.wrong, { w: ans }); show();
        tm.set(() => (life ? ask() : finish({ title: U.over, big: unit("doble", n), metric: n, xp: n * 6 })), ok ? 750 : 1900);
      }
      ask();
      return { key: (k) => { const b = /^[1-4]$/.test(k) && o.children[k - 1]; if (b) b.click(); return !!b; }, stop: () => { if (cd) cd.stop(); tm.clear(); } };
    },

    // ================= ¿Más o menos? =================
    precio(host) {
      host.innerHTML = `<div class="gm-row"><b data-n></b><span class="muted" data-bs></span></div><div class="pc"><div class="pc-a"><b></b><small>${esc(U.costs)}</small><span></span></div><div class="pc-b"><small></small><span hidden></span><div class="pc-k"></div></div></div><p class="gm-c" data-s role="status">&nbsp;</p>`;
      const q2 = (s) => host.querySelector(s), tm = timers(), money = (n) => num(n) + " $";
      const price = X.loc.startsWith("en") ? (n) => "$" + num(n) : money;
      let a = X.prices[rnd(X.prices.length)], b = null, n = 0, on = false; const seen = [];
      q2("[data-bs]").textContent = obj(S.best).precio ? fill(U.bestIs, { n: obj(S.best).precio }) : "";
      const hi = btn("btn btn--primary", U.hi, () => pick(1)), lo = btn("btn btn--ghost", U.lo, () => pick(-1));
      q2(".pc-k").append(hi, lo);
      function ask() {
        // Al principio, diferencias claras; luego, cada vez más ajustadas
        const gap = Math.max(1.12, 2 - n * 0.09), ok = X.prices.filter((x) => x !== a && !seen.includes(x[0]) && Math.max(x[1], a[1]) / Math.min(x[1], a[1]) >= gap);
        b = (ok.length ? ok : X.prices.filter((x) => x[1] !== a[1]))[rnd(ok.length || X.prices.filter((x) => x[1] !== a[1]).length)];
        seen.push(b[0]); if (seen.length > 60) seen.shift();
        q2(".pc-a b").textContent = a[0]; q2(".pc-a span").textContent = price(a[1]);
        q2(".pc-b small").textContent = fill(U.cmp, { b: b[0] }); q2(".pc-b span").hidden = true; q2(".pc-k").hidden = false;
        q2("[data-n]").textContent = unit("precio", n); q2("[data-s]").textContent = "\u00a0"; host.querySelector(".pc").classList.remove("is-ok", "is-no"); on = true;
      }
      function pick(d) {
        if (!on) return; on = false;
        const ok = (b[1] - a[1]) * d > 0, s = q2(".pc-b span");
        s.textContent = price(b[1]); s.hidden = false; q2(".pc-k").hidden = true; host.querySelector(".pc").classList.add(ok ? "is-ok" : "is-no");
        if (ok) { n++; good(); q2("[data-n]").textContent = unit("precio", n); q2("[data-s]").textContent = U.right; tm.set(() => { a = b; ask(); hi.focus({ preventScroll: true }); }, 1100); }
        else { bad(); q2("[data-s]").textContent = U.over; tm.set(() => finish({ title: U.over, big: unit("precio", n), note: `${b[0]}: ${price(b[1])}`, metric: n, xp: n * 7 }), 1700); }
      }
      ask();
      return { key: (k) => (k === "ArrowUp" ? (pick(1), true) : k === "ArrowDown" ? (pick(-1), true) : false), stop: () => tm.clear() };
    },

    // ================= Parejas =================
    parejas(host) {
      const P = {
        0: '<path d="M22 58c2-14 2-24 0-34l5-1c3 12 3 22 1 35z" fill="#a86b3c"/><path d="M25 25C17 16 9 17 4 25c8-3 14-3 21 1zM25 25C22 13 14 8 6 9c8 4 13 9 19 17zM25 25c1-11 8-17 17-17-7 5-11 10-16 18zM25 25c8-8 18-6 23 3-7-4-14-5-22-2z" fill="#1f9d6b"/><path d="M8 58h40" stroke="#e0a52e" stroke-width="4" stroke-linecap="round"/>',
        1: '<path d="M4 40c0-7 3-9 10-11l6-9c1-2 3-3 6-3h11c3 0 5 1 7 3l6 9c5 1 6 4 6 9v6H4z" fill="#ff5c9a"/><path d="M21 28l4-7h6v7zM34 21h4l5 7h-9z" fill="#0d1530"/><circle cx="17" cy="45" r="6" fill="#0d1530"/><circle cx="43" cy="45" r="6" fill="#0d1530"/>',
        2: '<path d="M4 38h52l-8 13H13z" fill="#3b8bff"/><path d="M22 38l5-12h10l8 12z" fill="#cfe2ff"/><path d="M4 56c6-4 10-4 16 0s10 4 16 0 10-4 18 0" fill="none" stroke="#31b8d0" stroke-width="4" stroke-linecap="round"/>',
        3: '<path d="M33 9c8 0 10 9 4 14-6 5-9 8-7 13" fill="none" stroke="#ff7ab0" stroke-width="5.500" stroke-linecap="round"/><ellipse cx="27" cy="38" rx="14" ry="9" fill="#ff5c9a"/><path d="M33 7l-9 5 2 4 7-2z" fill="#0d1530"/><path d="M27 46v12M27 58h6" stroke="#d63f7d" stroke-width="3" stroke-linecap="round" fill="none"/>',
        4: '<circle cx="30" cy="30" r="13" fill="#ff9a3c"/><path d="M30 5v7M30 48v7M5 30h7M48 30h7M12 12l5 5M43 43l5 5M12 48l5-5M43 17l5-5" stroke="#e0a52e" stroke-width="4.500" stroke-linecap="round"/>',
        5: '<rect x="5" y="19" width="50" height="27" rx="5" fill="#1f9d6b"/><rect x="10" y="24" width="40" height="17" rx="3" fill="none" stroke="#bff5dd" stroke-width="2"/><circle cx="30" cy="32.500" r="6" fill="#bff5dd"/>',
        6: '<path d="M3 38c8-3 12-13 22-14 10 0 14 5 32 6l-1 5-28 2 27 3-1 5H28c-10 0-18 1-25-7z" fill="#3c9a4b"/><circle cx="29" cy="23" r="5" fill="#3c9a4b"/><circle cx="30" cy="22" r="2" fill="#0d1530"/><path d="M34 37l2 4 3-4 2 4 3-4 2 4 3-4" fill="none" stroke="#fff" stroke-width="2"/>',
        7: '<rect x="4" y="13" width="52" height="35" rx="5" fill="#7b5cff"/><rect x="11" y="19" width="38" height="16" rx="3" fill="#efeaff"/><circle cx="21" cy="27" r="5" fill="#7b5cff"/><circle cx="39" cy="27" r="5" fill="#7b5cff"/><path d="M17 48l4-8h18l4 8z" fill="#4e35c0"/>',
      };
      const deck = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7]), tm = timers();
      host.innerHTML = `<div class="gm-row"><b data-t></b><span class="muted" data-p role="status"></span></div><div class="pj">${deck.map((_, i) => `<button type="button" data-i="${i}" aria-label="${esc(fill(U.card, { n: i + 1 }))}"><span></span></button>`).join("")}</div>`;
      let up = [], tries = 0, found = 0;
      const cards = host.querySelectorAll(".pj button");
      const show = () => { host.querySelector("[data-t]").textContent = fill(U.tries, { n: tries }); host.querySelector("[data-p]").textContent = fill(U.pairs, { n: found }); };
      const face = (i, on) => { const c = cards[i]; c.classList.toggle("is-up", on); c.firstChild.innerHTML = on ? `<svg viewBox="0 0 60 62" aria-hidden="true">${P[deck[i]]}</svg>` : ""; c.setAttribute("aria-label", fill(U.card, { n: i + 1 }) + (on ? ": " + U.cards[deck[i]] : "")); };
      host.querySelector(".pj").addEventListener("click", (e) => {
        const c = e.target.closest("button"); if (!c || up.length === 2) return;
        const i = +c.getAttribute("data-i"); if (c.classList.contains("is-up")) return;
        face(i, true); up.push(i); tone(520, 0.06);
        if (up.length < 2) return;
        tries++;
        const [a, b] = up;
        if (deck[a] === deck[b]) { found++; up = []; [a, b].forEach((n) => cards[n].classList.add("is-ok")); good(); if (found === 8) tm.set(() => finish({ title: U.win, big: unit("parejas", tries), metric: tries, xp: clamp(90 - tries * 3, 15, 66) }), 900); }
        else tm.set(() => { face(a, false); face(b, false); up = []; }, 850);
        show();
      });
      show();
      return { key: (k) => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -4, ArrowDown: 4 }[k]; if (!d) return false; const at = Array.prototype.indexOf.call(cards, document.activeElement), n = at < 0 ? 0 : at + d; if (cards[n]) cards[n].focus(); return true; }, stop: () => tm.clear() };
    },

    // ================= Teclea el truco =================
    truco(host) {
      const ar = { U: 0, R: 90, D: 180, L: 270 }, svg = (d) => `<svg viewBox="0 0 24 24" style="rotate:${ar[d]}deg" aria-hidden="true"><path d="M12 4l8 9h-5v7H9v-7H4z" fill="currentColor"/></svg>`;
      host.innerHTML = `<div class="gm-row"><b data-n></b><span data-l></span></div><div class="gm-time" aria-hidden="true"><i></i></div><p class="tr-t" data-t></p><div class="tr-s" data-s role="img"></div><p class="gm-c muted small">${esc(U.typeIt)}</p><div class="tr-p">${["U", "L", "R", "D"].map((d) => `<button type="button" class="tr-${d}" data-d="${d}" aria-label="${esc(U.dirs[d])}">${svg(d)}</button>`).join("")}</div><p class="gm-c small"><a href="${esc(X.cheats)}">${esc(U.inGame)}</a></p>`;
      const q2 = (s) => host.querySelector(s), bar = q2(".gm-time i"), box = q2("[data-s]"), tm = timers();
      let deck = shuffle(X.codes), n = 0, life = 3, at = 0, seq = "", cd = null, on = false;
      const show = () => { q2("[data-n]").textContent = unit("truco", n); q2("[data-l]").innerHTML = lives(life); };
      function ask() {
        if (!deck.length) deck = shuffle(X.codes);
        const c = deck.pop(); seq = c[1]; at = 0; on = true;
        q2("[data-t]").textContent = c[0];
        box.innerHTML = seq.split("").map((d) => `<i>${svg(d)}</i>`).join(""); box.setAttribute("aria-label", seq.split("").map((d) => U.dirs[d]).join(", "));
        box.classList.remove("is-ok", "is-no"); box.children[0].classList.add("is-now");
        cd = countdown(bar, seq.length * Math.max(420, 1000 - n * 55) + 1200, () => miss()); show();
      }
      function miss() { if (!on) return; on = false; cd.stop(); life--; bad(); box.classList.add("is-no"); show(); tm.set(() => (life ? ask() : finish({ title: U.over, big: unit("truco", n), metric: n, xp: n * 8 })), 900); }
      function press(d) {
        if (!on) return;
        const b = q2(".tr-" + d); b.classList.add("is-on"); setTimeout(() => b.classList.remove("is-on"), 110);
        if (d !== seq[at]) { miss(); return; }
        box.children[at].className = "is-done"; at++; tone(440 + at * 50, 0.06); buzz(6);
        if (at === seq.length) { on = false; cd.stop(); n++; good(); box.classList.add("is-ok"); show(); tm.set(ask, 550); } else box.children[at].classList.add("is-now");
      }
      const pad = q2(".tr-p");
      pad.addEventListener("pointerdown", (e) => { const b = e.target.closest("[data-d]"); if (b) { e.preventDefault(); press(b.getAttribute("data-d")); } });
      pad.addEventListener("click", (e) => { const b = e.detail === 0 && e.target.closest("[data-d]"); if (b) press(b.getAttribute("data-d")); });
      ask();
      return { key: (k, e) => { const d = { ArrowUp: "U", ArrowDown: "D", ArrowLeft: "L", ArrowRight: "R" }[k]; if (d && !e.repeat) press(d); return !!d; }, stop: () => { if (cd) cd.stop(); tm.clear(); } };
    },
  };

  // Juegos de acción (assets/games-accion.js)
  if (window.LHAccion) Object.assign(GAMES, window.LHAccion({ X, U, el, btn, num, clamp, rnd, shuffle, fill, esc, tone, good, bad, buzz, finish, unit }));

  window.addEventListener("storage", (e) => { if (e.key === KEY && !cur) { S = read(); paint(); } });
  window.addEventListener("pageshow", (e) => { if (e.persisted) { S = read(); paint(); } });
  paint();
  route(); // enlace directo a un juego
})();
