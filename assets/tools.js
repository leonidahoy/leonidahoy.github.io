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
      var words = norm(q.value).split(/\s+/).filter(Boolean), n = 0;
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
    // Al volver atrás, el navegador puede restaurar lo que estaba escrito
    if (q.value || cls.value) filter();
    if (sort.value !== "name") order();
  })();
})();
