/* Leónida Hoy — herramientas para jugar: «Mi 100 %», trofeos y copia del progreso (solo se carga en sus páginas) */
(function () {
  "use strict";
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  var parse = function (s, def) { try { var v = JSON.parse(s); return v && typeof v === "object" && Array.isArray(v) === Array.isArray(def) ? v : def; } catch (e) { return def; } };
  var buzz = function () { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} };
  var PKEY = "lh-progress", TKEY = "lh-trophies", FKEY = "lh-found";
  var progress = function () { return parse(store.get(PKEY), {}); };
  var list = function (k) { return parse(store.get(k), []); };
  var painters = [];
  var repaint = function () { painters.forEach(function (f) { f(); }); };
  window.addEventListener("storage", function (e) { if ([PKEY, TKEY, FKEY].indexOf(e.key) > -1) repaint(); });

  // Copiar texto: portapapeles moderno; si no se puede, avisa para copiarlo a mano
  function copy(text, ok, fail) {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fail);
    else fail();
  }

  // ================= Mi 100 % =================
  (function () {
    var app = document.querySelector("[data-progress-app]");
    if (!app) return;
    var q = function (s) { return app.querySelector(s); };
    var T = parse(q("[data-pg-t]").textContent, {});
    var rows = Array.prototype.slice.call(app.querySelectorAll("[data-pg]"));
    var ring = q(".pg-total__ring"), hideBtn = q("[data-pg-hide]"), nextBox = q("[data-pg-nextbox]");
    var hide = store.get("lh-progress-hide") === "1";
    var info = function (r) { return { id: r.getAttribute("data-pg"), max: +r.getAttribute("data-max"), goal: +r.getAttribute("data-goal"), extra: r.hasAttribute("data-extra") }; };
    var valueOf = function (st, i) { return Math.max(0, Math.min(i.max, +st[i.id] || 0)); };

    function paint() {
      var st = progress(), sum = 0, n = 0, done = 0;
      rows.forEach(function (r) {
        var i = info(r), v = valueOf(st, i), pct = Math.min(1, v / i.goal);
        var b = r.querySelector("[data-pg-check]");
        if (b) {
          b.setAttribute("aria-pressed", String(pct >= 1));
          b.querySelector("span").textContent = b.getAttribute(pct >= 1 ? "data-on" : "data-off");
        } else {
          var inp = r.querySelector("[data-pg-input]");
          if (document.activeElement !== inp) inp.value = v;
          r.querySelector(".pg__bar span").style.width = Math.round(pct * 100) + "%";
        }
        r.classList.toggle("is-done", pct >= 1);
        if (!i.extra) { sum += pct; n++; if (pct >= 1) done++; }
      });
      // Solo marca 100 cuando está todo: 99,6 % no es terminar
      var total = done === n ? 100 : Math.min(99, Math.round((sum / n) * 100));
      q("[data-pg-total]").textContent = total;
      ring.style.setProperty("--p", total);
      q("[data-pg-done]").textContent = done;
      app.querySelectorAll("[data-pg-group]").forEach(function (g) {
        var all = g.querySelectorAll("[data-pg]").length, ok = g.querySelectorAll("[data-pg].is-done").length, c = g.querySelector("[data-pg-gn]");
        if (c) c.textContent = ok;
        g.classList.toggle("is-done", ok === all);
      });
      hideBtn.setAttribute("aria-pressed", String(hide));
      app.classList.toggle("hide-done", hide);
      // Trofeos: los marcados en la lista; si aún no la has usado, el número que apuntaste en la versión anterior
      var tl = q("[data-pg-trophies]"), ids = tl.getAttribute("data-pg-trophies").split(" "), mine = list(TKEY);
      var tn = ids.filter(function (id) { return mine.indexOf(id) > -1; }).length;
      q("[data-pg-trophies-n]").textContent = tn || Math.min(ids.length, Math.max(0, +st.trofeos || 0));
      var fl = q("[data-pg-finds]"), fids = fl.getAttribute("data-pg-finds").split(" "), found = list(FKEY);
      q("[data-pg-finds-n]").textContent = fids.filter(function (id) { return found.indexOf(id) > -1; }).length;
    }
    function setVal(r, v) {
      var i = info(r), st = progress();
      st[i.id] = Math.max(0, Math.min(i.max, v));
      store.set(PKEY, JSON.stringify(st));
      paint();
    }

    // Sugerencia: lo empezado que esté más cerca de acabarse; pulsar otra vez pasa a la siguiente
    var turn = -1;
    function suggest() {
      var st = progress();
      var left = rows.map(function (r) { var i = info(r); return { r: r, i: i, v: valueOf(st, i) }; })
        .filter(function (x) { return !x.i.extra && x.v < x.i.goal; })
        .sort(function (a, b) { return b.v / b.i.goal - a.v / a.i.goal; });
      nextBox.hidden = false;
      var name = q("[data-pg-nextname]"), rest = q("[data-pg-nextleft]"), go = q("[data-pg-nextgo]");
      go.hidden = !left.length;
      if (!left.length) { q("[data-pg-nextlead]").textContent = ""; name.textContent = T.nextNone; rest.textContent = ""; return; }
      turn = (turn + 1) % left.length;
      var x = left[turn];
      q("[data-pg-nextlead]").textContent = x.v ? T.nextLead : T.nextStart;
      name.textContent = x.r.querySelector("h3").textContent;
      rest.textContent = x.i.goal > 1 ? T.nextLeft.replace("{n}", (x.i.goal - x.v).toLocaleString(document.documentElement.lang)) : "";
      go.setAttribute("href", "#" + x.r.id);
    }

    // El enlace lleva el progreso detrás de «#», así que nunca llega a ningún servidor
    var encode = function () { return btoa(JSON.stringify({ v: 1, p: progress(), t: list(TKEY), f: list(FKEY) })).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
    var okId = function (x) { return typeof x === "string" && /^[a-z0-9-]{1,60}$/.test(x); };
    function decode(s) {
      var m = /(?:#progreso=|^)([\w-]+)$/.exec(String(s).trim());
      if (!m) return null;
      try {
        var d = JSON.parse(atob(m[1].replace(/-/g, "+").replace(/_/g, "/")));
        if (!d || d.v !== 1 || !d.p || typeof d.p !== "object" || !Array.isArray(d.t) || !Array.isArray(d.f)) return null;
        var p = {};
        Object.keys(d.p).forEach(function (k) { var v = Math.floor(+d.p[k]); if (okId(k) && v > 0) p[k] = v; });
        return { p: p, t: d.t.filter(okId), f: d.f.filter(okId) };
      } catch (e) { return null; }
    }
    var box = document.querySelector("[data-pg-import]"), pending = null;
    function offer(code) {
      pending = decode(code);
      box.hidden = false;
      box.querySelector("div").hidden = !pending;
      box.querySelector("p").textContent = pending
        ? box.getAttribute("data-ask").replace("{p}", Object.keys(pending.p).length).replace("{t}", pending.t.length).replace("{f}", pending.f.length)
        : box.getAttribute("data-bad");
      box.scrollIntoView({ block: "center" });
    }
    box.addEventListener("click", function (e) {
      if (e.target.closest("[data-pg-no]")) { box.hidden = true; pending = null; return; }
      if (!e.target.closest("[data-pg-yes]") || !pending) return;
      store.set(PKEY, JSON.stringify(pending.p)); store.set(TKEY, JSON.stringify(pending.t)); store.set(FKEY, JSON.stringify(pending.f));
      pending = null;
      box.querySelector("div").hidden = true;
      box.querySelector("p").textContent = box.getAttribute("data-ok");
      repaint();
    });
    function fromHash() {
      if (location.hash.indexOf("#progreso=") !== 0) return;
      var h = location.hash;
      history.replaceState(null, "", location.pathname + location.search);
      offer(h);
    }

    app.addEventListener("click", function (e) {
      var r = e.target.closest("[data-pg]"), step = e.target.closest("[data-pg-step]");
      if (r && step) { buzz(); setVal(r, valueOf(progress(), info(r)) + +step.getAttribute("data-pg-step")); return; }
      if (r && e.target.closest("[data-pg-check]")) { buzz(); setVal(r, valueOf(progress(), info(r)) ? 0 : 1); return; }
      if (e.target.closest("[data-pg-next]")) { suggest(); return; }
      if (e.target.closest("[data-pg-hide]")) { hide = !hide; store.set("lh-progress-hide", hide ? "1" : "0"); paint(); return; }
      if (e.target.closest("[data-pg-reset]")) { if (window.confirm(app.getAttribute("data-ask"))) { store.set(PKEY, "{}"); paint(); } return; }
      var c = e.target.closest("[data-pg-copy]");
      if (c) {
        var url = c.getAttribute("data-url") + "#progreso=" + encode(), msg = q("[data-pg-copymsg]"), inp = q("[data-pg-link]");
        var say = function (k, show) { msg.hidden = false; msg.textContent = c.getAttribute(k); inp.hidden = !show; inp.value = url; if (show) inp.select(); };
        copy(url, function () { say("data-done", false); }, function () { say("data-fail", true); });
      }
    });
    app.addEventListener("input", function (e) {
      var inp = e.target.closest("[data-pg-input]"), v = inp ? parseInt(inp.value, 10) : NaN;
      if (!isNaN(v)) setVal(inp.closest("[data-pg]"), v);
    });
    app.addEventListener("focusout", function (e) { if (e.target.matches("[data-pg-input]")) setTimeout(paint, 0); });
    q("[data-pg-paste]").addEventListener("submit", function (e) { e.preventDefault(); offer(this.querySelector("input").value); });
    window.addEventListener("hashchange", fromHash);
    painters.push(paint);
    paint();
    fromHash();
  })();

  // ================= Lista de trofeos =================
  (function () {
    var app = document.querySelector("[data-trophies]");
    if (!app) return;
    var items = Array.prototype.slice.call(app.querySelectorAll("[data-tr]"));
    var filter = "all";
    var count = function () { var got = list(TKEY); return items.filter(function (li) { return got.indexOf(li.getAttribute("data-tr")) > -1; }).length; };
    function paint() {
      var got = list(TKEY), n = count(), shown = 0;
      items.forEach(function (li) {
        var on = got.indexOf(li.getAttribute("data-tr")) > -1;
        li.classList.toggle("is-got", on);
        li.querySelector("[data-tr-ck]").setAttribute("aria-pressed", String(on));
        li.hidden = !(filter === "all" || (filter === "todo" ? !on : li.getAttribute("data-tier") === filter));
        if (!li.hidden) shown++;
      });
      app.querySelector("[data-tr-n]").textContent = n;
      app.querySelector("[data-tr-fill]").style.width = Math.round((n / items.length) * 100) + "%";
      app.querySelector("[data-tr-none]").hidden = shown > 0;
    }
    app.addEventListener("click", function (e) {
      var ck = e.target.closest("[data-tr-ck]");
      if (ck) {
        var id = ck.closest("[data-tr]").getAttribute("data-tr"), got = list(TKEY), i = got.indexOf(id);
        if (i > -1) got.splice(i, 1); else got.push(id);
        store.set(TKEY, JSON.stringify(got)); buzz(); paint(); return;
      }
      var f = e.target.closest("[data-tr-f]");
      if (f) {
        filter = f.getAttribute("data-tr-f");
        app.querySelectorAll("[data-tr-f]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === f)); });
        paint(); return;
      }
      var s = e.target.closest("[data-tr-share]");
      if (s) {
        var text = app.getAttribute("data-share").replace("{n}", count()).replace("{t}", items.length), url = app.getAttribute("data-url");
        if (navigator.share) { navigator.share({ text: text, url: url }).catch(function () {}); return; }
        var sp = s.querySelector("span"), old = sp.textContent;
        copy(text + " " + url, function () { sp.textContent = s.getAttribute("data-done"); setTimeout(function () { sp.textContent = old; }, 2000); }, function () {});
      }
    });
    app.querySelector("[data-tr-hid]").addEventListener("change", function () {
      var on = this.checked;
      app.querySelectorAll("[data-hid] details").forEach(function (d) { d.open = on; });
    });
    painters.push(paint);
    paint();
  })();

  // ================= Buscador de vehículos =================
  (function () {
    var app = document.querySelector("[data-vehicles]");
    if (!app) return;
    var q = app.querySelector("[data-vh-q]"), cls = app.querySelector("[data-vh-c]"), sort = app.querySelector("[data-vh-s]");
    var ul = app.querySelector("[data-vh-list]"), out = app.querySelector("[data-vh-n]"), none = app.querySelector("[data-vh-none]");
    var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
    var items = Array.prototype.map.call(ul.children, function (li) {
      return { li: li, c: li.getAttribute("data-c"), p: +li.getAttribute("data-p") || 0, x: norm([].map.call(li.querySelectorAll("h3, .vh__c, dd"), function (e) { return e.textContent; }).join(" ")) };
    });
    function filter() {
      // Entre comillas se busca la frase exacta: "Port Gellhorn"
      var v = norm(q.value).trim(), exact = /^"(.+)"$/.exec(v), words = exact ? [exact[1]] : v.split(/\s+/).filter(Boolean), n = 0;
      items.forEach(function (i) {
        var ok = (!cls.value || i.c === cls.value) && words.every(function (w) { return i.x.indexOf(w) > -1; });
        i.li.hidden = !ok; if (ok) n++;
      });
      out.textContent = n === 1 ? app.getAttribute("data-one") : app.getAttribute("data-count").replace("{n}", n);
      none.hidden = n > 0;
    }
    function order() {
      var k = sort.value, arr = items.slice();
      // Sin precio conocido, siempre al final
      if (k !== "name") arr.sort(function (a, b) { return !a.p || !b.p ? (b.p ? 1 : 0) - (a.p ? 1 : 0) : k === "low" ? a.p - b.p : b.p - a.p; });
      var f = document.createDocumentFragment();
      arr.forEach(function (i) { f.appendChild(i.li); });
      ul.appendChild(f);
    }
    var t;
    q.addEventListener("input", function () { clearTimeout(t); t = setTimeout(filter, 80); });
    cls.addEventListener("change", filter);
    sort.addEventListener("change", order);
    // Enlaces directos a una búsqueda: /vehiculos-gta-6/?q=Ambrosia
    try { var pre = new URLSearchParams(location.search).get("q"); if (pre) q.value = pre.slice(0, 60); } catch (e) {}
    // Al volver atrás, el navegador puede restaurar lo que estaba escrito
    if (q.value || cls.value) filter();
    if (sort.value !== "name") order();
    // Enlace a una ficha (/vehiculos-gta-6/#cheetah): la lista mide las fichas según aparecen, así que se salta sin animación y se corrige al medirlas
    function jump() {
      var id = ""; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
      var hit = items.filter(function (i) { return i.li.id === id; })[0];
      if (!hit) return;
      if (hit.li.hidden) { q.value = ""; cls.value = ""; filter(); }
      items.forEach(function (i) { i.li.classList.toggle("is-target", i === hit); });
      var tries = 0;
      (function go() { hit.li.scrollIntoView({ behavior: "instant", block: "center" }); if (++tries < 4) requestAnimationFrame(go); })();
    }
    window.addEventListener("hashchange", jump);
    if (location.hash.length > 1) { if (document.readyState === "complete") jump(); else window.addEventListener("load", jump); }
  })();

  // ================= Coches reales =================
  (function () {
    var app = document.querySelector("[data-reals]");
    if (!app) return;
    var q = app.querySelector("[data-rl-q]"), out = app.querySelector("[data-rl-n]"), none = app.querySelector("[data-rl-none]"), nav = app.querySelector(".rl-nav");
    var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
    var groups = Array.prototype.map.call(app.querySelectorAll("[data-rl-b]"), function (g) {
      var name = g.querySelector("h2").firstChild.textContent;
      return { el: g, items: Array.prototype.map.call(g.querySelectorAll("li"), function (li) { return { li: li, x: norm(name + " " + li.textContent) }; }) };
    });
    function filter() {
      var words = norm(q.value).trim().split(/\s+/).filter(Boolean), n = 0;
      groups.forEach(function (g) {
        var k = 0;
        g.items.forEach(function (i) { var ok = words.every(function (w) { return i.x.indexOf(w) > -1; }); i.li.hidden = !ok; if (ok) k++; });
        g.el.hidden = !k; n += k;
      });
      nav.hidden = words.length > 0;
      out.textContent = n === 1 ? app.getAttribute("data-one") : app.getAttribute("data-count").replace("{n}", n);
      none.hidden = n > 0;
    }
    var t;
    q.addEventListener("input", function () { clearTimeout(t); t = setTimeout(filter, 80); });
    try { var pre = new URLSearchParams(location.search).get("q"); if (pre) q.value = pre.slice(0, 60); } catch (e) {}
    if (q.value) filter();
  })();

  // ================= Precio por país =================
  (function () {
    var app = document.querySelector("[data-prices]");
    if (!app) return;
    var sel = app.querySelector("[data-pr-c]"), sort = app.querySelector("[data-pr-s]"), body = app.querySelector("tbody");
    var rows = Array.prototype.slice.call(body.rows), ed = "std";
    var rowOf = function (id) { return rows.filter(function (r) { return r.getAttribute("data-id") === id; })[0]; };
    function show() {
      var r = rowOf(sel.value);
      ["ps5", "xbox"].forEach(function (k, i) {
        ["std", "ult"].forEach(function (e) { app.querySelector('[data-pr-v="' + k + "-" + e + '"]').innerHTML = r.cells[i + 1].querySelector(".pr-" + e).innerHTML; });
      });
      rows.forEach(function (x) { x.classList.toggle("is-me", x === r); });
    }
    function order() {
      var k = sort.value, arr = rows.slice();
      if (k !== "name") arr.sort(function (a, b) { return (a.getAttribute("data-" + ed) - b.getAttribute("data-" + ed)) * (k === "low" ? 1 : -1); });
      arr.forEach(function (r) { body.appendChild(r); });
    }
    // País elegido otras veces o, si no, el del idioma del navegador (no se consulta la ubicación)
    var saved = store.get("lh-country"), guess = ((navigator.languages || [navigator.language || ""]).map(function (l) { return (/-([A-Z]{2})$/.exec(l) || [])[1]; }).filter(Boolean))[0];
    var id = [saved, guess, app.getAttribute("data-def")].filter(function (x) { return x && rowOf(x); })[0];
    sel.value = id; show();
    sel.addEventListener("change", function () { store.set("lh-country", sel.value); show(); });
    sort.addEventListener("change", order);
    app.querySelectorAll("[data-pr-e]").forEach(function (b) {
      b.addEventListener("click", function () {
        ed = b.getAttribute("data-pr-e");
        app.classList.toggle("is-ult", ed === "ult");
        app.querySelectorAll("[data-pr-e]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        order();
      });
    });
  })();

  // ================= Qué hay en cada lugar =================
  (function () {
    var app = document.querySelector("[data-places]");
    if (!app) return;
    var KEY = "lh-places", q = function (s) { return app.querySelector(s); };
    var norm = function (s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
    var items = Array.prototype.map.call(app.querySelectorAll("[data-lg]"), function (li) {
      return { id: li.getAttribute("data-lg"), li: li, k: li.getAttribute("data-k").split(" "), s: norm(li.textContent + " " + li.getAttribute("data-s")), ck: li.querySelector("[data-lg-ck]") };
    });
    var inp = q("[data-lg-q]"), sel = q("[data-lg-k]"), hide = q("[data-lg-hide]"), off = false;
    function paint() {
      var got = list(KEY), words = norm(inp.value).split(/\s+/).filter(Boolean), n = 0, shown = 0;
      items.forEach(function (i) {
        var on = got.indexOf(i.id) > -1; if (on) n++;
        i.li.classList.toggle("is-got", on);
        i.ck.setAttribute("aria-pressed", String(on));
        var y = (!sel.value || i.k.indexOf(sel.value) > -1) && !(off && on) && words.every(function (w) { return i.s.indexOf(w) > -1; });
        i.li.hidden = !y; if (y) shown++;
      });
      app.querySelectorAll("[data-lg-g]").forEach(function (g) { g.hidden = !g.querySelector("[data-lg]:not([hidden])"); });
      q("[data-lg-none]").hidden = shown > 0;
      q("[data-lg-n]").textContent = app.getAttribute("data-count").replace("{n}", n).replace("{t}", items.length);
    }
    items.forEach(function (i) {
      i.ck.hidden = false;
      i.ck.addEventListener("click", function () {
        var d = list(KEY), at = d.indexOf(i.id);
        if (at > -1) d.splice(at, 1); else d.push(i.id);
        store.set(KEY, JSON.stringify(d)); buzz(); paint();
      });
    });
    inp.addEventListener("input", paint);
    sel.addEventListener("change", paint);
    hide.addEventListener("click", function () { off = !off; hide.setAttribute("aria-pressed", String(off)); paint(); });
    window.addEventListener("storage", function (e) { if (e.key === KEY) paint(); });
    function open() { var d = /^#lugar-[a-z0-9-]+$/.test(location.hash) && document.getElementById(location.hash.slice(1)); if (d) { d.open = true; d.scrollIntoView({ block: "center" }); } }
    window.addEventListener("hashchange", open);
    q("[data-lg-bar]").hidden = false;
    paint(); open();
  })();

  // ================= Retos =================
  (function () {
    var app = document.querySelector("[data-dares]");
    if (!app) return;
    var KEY = "lh-dares", q = function (s) { return app.querySelector(s); };
    var T = parse(q("[data-dr-x]").textContent, {});
    var items = Array.prototype.map.call(q("[data-dr-list]").children, function (li) { return { id: li.id, li: li, c: li.getAttribute("data-c"), m: +li.getAttribute("data-m") }; });
    var cat = q("[data-dr-c]"), time = q("[data-dr-m]"), ok = q("[data-dr-ok]"), share = q("[data-dr-share]");
    // Un reto por día del calendario, igual para todos. El salto de 7 evita que salgan seguidos los del mismo tipo
    var now = new Date(), day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
    var step = 7; while (gcd(step, items.length) !== 1) step++;
    function gcd(a, b) { return b ? gcd(b, a % b) : a; }
    var daily = items[(day * step) % items.length], cur = daily;
    var fits = function (i) { return (!cat.value || i.c === cat.value) && (!time.value || i.m <= +time.value); };
    function paint() {
      var done = list(KEY), n = 0;
      items.forEach(function (i) {
        var on = done.indexOf(i.id) > -1; if (on) n++;
        i.li.classList.toggle("is-got", on);
        i.li.querySelector("[data-dr-ck]").setAttribute("aria-pressed", String(on));
      });
      var isOn = done.indexOf(cur.id) > -1;
      ok.setAttribute("aria-pressed", String(isOn));
      ok.querySelector("span").textContent = isOn ? T.undone : T.done;
      q("[data-dr-n]").textContent = T.count.replace("{n}", n).replace("{t}", items.length);
    }
    function show(i) {
      cur = i;
      q("[data-dr-k]").textContent = i === daily ? T.today : T.random;
      q("[data-dr-t]").textContent = i.li.querySelector("h3").textContent;
      q("[data-dr-d]").textContent = i.li.querySelector("h3 + p").textContent;
      q("[data-dr-g]").innerHTML = i.li.querySelector(".dr-tags").innerHTML;
      q("[data-dr-back]").hidden = i === daily;
      paint();
    }
    function toggle(id) {
      var d = list(KEY), at = d.indexOf(id);
      if (at > -1) d.splice(at, 1); else d.push(id);
      store.set(KEY, JSON.stringify(d)); buzz(); paint();
    }
    function filter() {
      var n = 0;
      items.forEach(function (i) { var y = fits(i); i.li.hidden = !y; if (y) n++; });
      q("[data-dr-none]").hidden = n > 0;
    }
    q("[data-dr-next]").addEventListener("click", function () {
      var done = list(KEY), pool = items.filter(function (i) { return i !== cur && fits(i); });
      var fresh = pool.filter(function (i) { return done.indexOf(i.id) < 0; });
      if (fresh.length) pool = fresh;
      if (pool.length) show(pool[Math.floor(Math.random() * pool.length)]);
    });
    q("[data-dr-back]").addEventListener("click", function () { show(daily); q("[data-dr-next]").focus(); });
    ok.addEventListener("click", function () { toggle(cur.id); });
    items.forEach(function (i) { i.li.querySelector("[data-dr-ck]").addEventListener("click", function () { toggle(i.id); }); });
    [cat, time].forEach(function (s) { s.addEventListener("change", filter); });
    share.addEventListener("click", function () {
      var url = app.getAttribute("data-url") + "#" + cur.id, text = T.share.replace("{t}", q("[data-dr-t]").textContent), span = share.querySelector("span"), old = span.textContent;
      if (navigator.share) { navigator.share({ text: text, url: url }).catch(function () {}); return; }
      copy(text + " " + url, function () { span.textContent = T.copied; setTimeout(function () { span.textContent = old; }, 1800); }, function () { window.prompt("", text + " " + url); });
    });
    // Enlace compartido: abre ese mismo reto arriba
    var shared = items.filter(function (i) { return "#" + i.id === location.hash; })[0];
    show(shared || daily);
    if (shared) q(".dr-card").scrollIntoView({ block: "center" });
    window.addEventListener("storage", function (e) { if (e.key === KEY) paint(); });
  })();

  // ================= Calculadora de descarga =================
  (function () {
    var app = document.querySelector("[data-dl]");
    if (!app) return;
    var q = function (s) { return app.querySelector(s); };
    var T = parse(q("[data-dl-x]").textContent, {}), U = T.units, loc = app.getAttribute("data-locale");
    var size = q("[data-dl-g]"), speed = q("[data-dl-s]"), conn = q("[data-dl-c]"), free = q("[data-dl-f]"), fit = q("[data-dl-m]"), end = q("[data-dl-e]");
    var chips = app.querySelectorAll("[data-dl-q]"), num = new Intl.NumberFormat(loc, { maximumFractionDigits: 1 });
    function text(min) {
      var m = Math.round(min);
      if (m < 1) return U.less;
      var d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), r = m % 60, out = [];
      if (d) out.push(d + " " + U.d);
      if (h) out.push(h + " " + U.h);
      if (!d && r) out.push(r + " " + U.m);
      return out.join(" ");
    }
    function paint() {
      var gb = +size.value, s = +speed.value, ok = s >= 1 && s <= 10000;
      Array.prototype.forEach.call(chips, function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-dl-q") === s)); });
      speed.setAttribute("aria-invalid", String(!ok));
      q("[data-dl-k]").textContent = ok ? T.takes : T.bad;
      var min = gb * 8000 / (s * +conn.value) / 60;
      q("[data-dl-t]").textContent = ok ? text(min) : "–";
      end.textContent = ok ? T.ends.replace("{d}", new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(Date.now() + min * 6e4))) : "\u00a0";
      var f = parseFloat(free.value), has = f >= 0, left = f - gb;
      fit.hidden = !has;
      if (has) {
        fit.textContent = (left < 0 ? T.nofit : left < 10 ? T.tight : T.fits).replace("{n}", num.format(Math.abs(left)));
        fit.classList.toggle("is-no", left < 0);
      }
    }
    Array.prototype.forEach.call(chips, function (b) { b.addEventListener("click", function () { speed.value = b.getAttribute("data-dl-q"); paint(); }); });
    [size, conn].forEach(function (x) { x.addEventListener("change", paint); });
    [speed, free].forEach(function (x) { x.addEventListener("input", paint); });
    paint();
  })();

  // ================= Bingo =================
  (function () {
    var app = document.querySelector("[data-bingo]");
    if (!app) return;
    var KEY = "lh-bingo", q = function (s) { return app.querySelector(s); };
    var T = parse(q("[data-bg-x]").textContent, {}), grid = q("[data-bg-grid]"), cells = Array.prototype.slice.call(grid.children), share = q("[data-bg-share]");
    var modes = app.querySelectorAll("[data-bg-m]");
    var LINES = []; for (var i = 0; i < 4; i++) { LINES.push([0, 1, 2, 3].map(function (n) { return i * 4 + n; })); LINES.push([0, 1, 2, 3].map(function (n) { return n * 4 + i; })); }
    LINES.push([0, 5, 10, 15], [3, 6, 9, 12]);
    // Número de cartón: tipo (j/d), cuántas casillas había y semilla. Con el mismo número sale siempre el mismo cartón
    var CODE = /^([jd])(\d{2})-([a-z0-9]{1,6})$/;
    var pool = function (code) { var m = CODE.exec(code || ""); if (!m) return null; var all = T.cells[m[1] === "j" ? "play" : "watch"]; return +m[2] >= 16 && +m[2] <= all.length ? { mode: m[1] === "j" ? "play" : "watch", items: all.slice(0, +m[2]), seed: parseInt(m[3], 36) } : null; };
    var fresh = function (mode) { return (mode === "play" ? "j" : "d") + T.cells[mode].length + "-" + (Math.floor(Math.random() * 2e9)).toString(36); };
    function draw(p) {
      var s = p.seed >>> 0, a = p.items.slice();
      for (var i = a.length - 1; i > 0; i--) {
        s = (s + 0x6d2b79f5) >>> 0;
        var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        var j = ((t ^ (t >>> 14)) >>> 0) % (i + 1), x = a[i]; a[i] = a[j]; a[j] = x;
      }
      return a.slice(0, 16);
    }
    var state = parse(store.get(KEY), {}), fromLink = pool(location.hash.slice(1)) && location.hash.slice(1);
    if (fromLink && state.code !== fromLink) state = { code: fromLink, on: [] };
    if (!pool(state.code)) state = { code: fresh("play"), on: [] };
    if (!Array.isArray(state.on)) state.on = [];
    var save = function () { store.set(KEY, JSON.stringify(state)); };
    function marks(quiet) {
      var on = state.on, win = LINES.filter(function (l) { return l.every(function (n) { return on.indexOf(n) > -1; }); }), inWin = [].concat.apply([], win);
      cells.forEach(function (c, n) { c.setAttribute("aria-pressed", String(on.indexOf(n) > -1)); c.classList.toggle("is-line", inWin.indexOf(n) > -1); });
      q("[data-bg-n]").textContent = T.state.replace("{n}", on.length);
      q("[data-bg-w]").textContent = on.length === 16 ? T.full : win.length > 1 ? T.lines.replace("{n}", win.length) : win.length ? T.line : "";
      if (!quiet) buzz();
    }
    function card() {
      var p = pool(state.code), list = draw(p);
      cells.forEach(function (c, n) { c.firstElementChild.textContent = list[n]; });
      Array.prototype.forEach.call(modes, function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-bg-m") === p.mode)); });
      q("[data-bg-code]").textContent = T.code + " " + state.code;
      marks(true); save();
    }
    function next(mode) {
      state = { code: fresh(mode), on: [] };
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      card();
    }
    cells.forEach(function (c, n) { c.addEventListener("click", function () { var at = state.on.indexOf(n); if (at > -1) state.on.splice(at, 1); else state.on.push(n); marks(); save(); }); });
    Array.prototype.forEach.call(modes, function (b) { b.addEventListener("click", function () { if (b.getAttribute("aria-pressed") !== "true") next(b.getAttribute("data-bg-m")); }); });
    q("[data-bg-new]").addEventListener("click", function () { next(pool(state.code).mode); });
    q("[data-bg-clear]").addEventListener("click", function () { state.on = []; marks(); save(); });
    share.addEventListener("click", function () {
      var url = app.getAttribute("data-url") + "#" + state.code, span = share.querySelector("span"), old = span.getAttribute("data-t") || span.textContent;
      span.setAttribute("data-t", old);
      if (navigator.share) { navigator.share({ text: T.share, url: url }).catch(function () {}); return; }
      copy(T.share + " " + url, function () { span.textContent = T.copied; setTimeout(function () { span.textContent = old; }, 1800); }, function () { window.prompt("", url); });
    });
    window.addEventListener("hashchange", function () { var c = location.hash.slice(1); if (pool(c) && c !== state.code) { state = { code: c, on: [] }; card(); } });
    card();
  })();
})();
