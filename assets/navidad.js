/* Leónida Hoy · Navidad: nieve que cae, se amontona abajo y en las tarjetas, sigue la inclinación del móvil y se aparta con el dedo.
   Solo se carga en temporada (fechas en site.config.json → navidad). El visitante la quita y la pone cuando quiere. */
(function () {
  "use strict";
  var root = document.documentElement, KEY = "lh-navidad", PILE = "lh-nieve", ASK = "lh-nieve-giro";
  var sysReduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var get = function (s, k) { try { return window[s].getItem(k); } catch (e) { return null; } };
  var put = function (s, k, v) { try { window[s].setItem(k, v); } catch (e) {} };

  var canvas, gl = null, ctx = null, W = 0, H = 0, FX = 1, raf = 0, last = 0, still = false, clock = 0, spare = 0;
  var R = 2.1;                      // radio de cada grano del montón
  var MAX = 0;                      // cuántos granos caben en el montón
  var STEP = 1 / 120;               // la física avanza siempre a este paso, vaya la pantalla a 60 o a 120 Hz
  var SLEEP = 24;                   // pasos quieto antes de dormirse (dormido no gasta batería)
  var flakes = [], grains = [], ledges = [];
  var g = { x: 0, y: 1 };           // gravedad en la pantalla (1 = móvil de pie)
  var target = { x: 0, y: 1 }, calm = { x: 0, y: 1 }, dir = { x: 0, y: 1 }, push = { x: 0, y: 0 };
  var hand = { x: 0, y: 0, vx: 0, vy: 0, r: 20, at: -1e9 }; // dedo o ratón
  var ads = [], adsAt = 0, slow = 0, scrollAt = 0, wind = 0, rnd = Math.random;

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
    R = W < 700 ? 2.1 : 3;
    MAX = Math.min(1400, Math.round((W * (W < 700 ? 24 : 30)) / (R * R * 3.46)));
    if (ow) {
      grains.forEach(function (p) {
        p.x = p.px = p.x * W / ow; p.y = p.py = p.y + (H - oh);
        if (ow !== W) p.z = 0;
      });
      flakes.forEach(function (f) { f.x *= W / ow; });
    }
    if (gl) sizeGL();
    var n = Math.round(Math.min(190, Math.max(64, W * H / 5200)));
    while (flakes.length < n) flakes.push(flake({}, true));
    flakes.length = n;
  }

  // ---------- copos en el aire ----------
  function flake(f, anywhere) {
    f.d = Math.pow(rnd(), 1.7);     // 0 = lejos (puntito lento), 1 = delante de la cámara (grande y desenfocado)
    f.r = 1 + f.d * 3.1 + (f.d > 0.93 ? 5 : 0);
    f.s = 26 + f.d * 74 + rnd() * 14;
    f.t = rnd() * 6.28; f.w = 0.5 + rnd() * 1.2; f.a = rnd() * 6.28; f.va = (rnd() - 0.5) * 1.6;
    f.vx = f.vy = 0; f.k = rnd();
    if (anywhere) { f.x = rnd() * W; f.y = rnd() * H; return f; }
    // nacen en el borde contrario a donde caen
    var ax = Math.abs(dir.x) * H, ay = Math.abs(dir.y) * W;
    if (rnd() * (ax + ay) < ay) { f.x = rnd() * W; f.y = dir.y > 0 ? -12 : H + 12; }
    else { f.y = rnd() * H; f.x = dir.x > 0 ? -12 : W + 12; }
    return f;
  }
  function fly(dt, m, now) {
    wind = Math.sin(clock * 0.23) * 13 + Math.sin(clock * 0.61 + 2) * 8; // rachas suaves
    var sy = window.pageYOffset, ds = Math.max(-160, Math.min(160, sy - scrollAt)); scrollAt = sy;
    var stir = now - hand.at < 120, drag = Math.pow(0.12, dt);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i], oy = f.y, sp = f.s * (0.3 + 0.7 * Math.min(1.3, m));
      var side = Math.sin((f.t += f.w * dt)) * (8 + 12 * f.d) + wind * (0.4 + f.d);
      if (stir) { // el aire que mueve la mano arrastra los copos
        var hx = f.x - hand.x, hy = f.y - hand.y, d2 = (hx * hx + hy * hy) / 8100;
        if (d2 < 1) { var q = (1 - d2) * 7 * dt; f.vx += (hand.vx * 0.55 - hy * 1.2) * q; f.vy += (hand.vy * 0.55 + hx * 1.2) * q; }
      }
      f.vx = (f.vx + push.x * 500 * dt) * drag; f.vy = (f.vy + push.y * 500 * dt) * drag;
      f.a += f.va * dt;
      f.x += (dir.x * sp - dir.y * side + f.vx) * dt; f.y += (dir.y * sp + dir.x * side + f.vy) * dt;
      if (ds) { // al desplazar la página, los de delante se mueven más: da profundidad
        f.y -= ds * (0.12 + 0.5 * f.d);
        if (f.y < -14) f.y += H + 26; else if (f.y > H + 14) f.y -= H + 26;
        oy = f.y;
      }
      if (f.d < 0.93 && land(f, oy)) flake(f);
      else if (f.x < -24 || f.x > W + 24 || f.y < -24 || f.y > H + 24) flake(f);
    }
  }
  function land(f, oy) {
    if (dir.y > 0.55 && f.y > oy) for (var i = 0; i < ledges.length; i++) {
      var l = ledges[i];
      if (l.on && oy <= l.y && f.y > l.y - 2 && f.x > l.x && f.x < l.x + l.w) { settle(l, f.x - l.x, 1 + f.d * 1.6); return true; }
    }
    var hit = (dir.y > 0.3 && f.y > H - R) || near(f.x, f.y, function (q) { return q.z > 6 && Math.hypot(q.x - f.x, q.y - f.y) < R * 2.2; });
    if (!hit) return false;
    if (f.x > 0 && f.x < W && f.y > 0 && f.y < H + 12) for (var k = 0, n = (1 + f.d * 2) * (grains.length < MAX * 0.6 ? 5 : 1); k < n && grains.length < MAX; k++) grain(f.x + (rnd() - 0.5) * R * 2, f.y - dir.y * k * R, 0, 0);
    return true;
  }
  function grain(x, y, vx, vy) { // velocidad en px por segundo
    x = Math.max(R, Math.min(W - R, x)); y = Math.max(R, Math.min(H - R, y));
    grains.push({ x: x, y: y, px: x - vx * STEP, py: y - vy * STEP, z: 0, i: grains.length });
  }

  // ---------- montón: granos con peso, choque y rozamiento ----------
  var cell = 8, cols = 0, grid = [];
  function index() {
    cell = R * 2; cols = Math.ceil(W / cell) + 2;
    var n = cols * (Math.ceil(H / cell) + 2);
    if (grid.length !== n) { grid = new Array(n); for (var k = 0; k < n; k++) grid[k] = []; }
    else for (var j = 0; j < used.length; j++) used[j].length = 0;
    used.length = 0;
    for (var i = 0; i < grains.length; i++) { var p = grains[i], b = grid[at(p.x, p.y)]; p.i = i; if (!b.length) used.push(b); b.push(p); }
  }
  var used = [], open = false, grip = 0.34;
  function at(x, y) {
    var cx = Math.max(1, Math.min(cols - 2, Math.floor(x / cell) + 1)), rows = grid.length / cols;
    return Math.max(1, Math.min(rows - 2, Math.floor(y / cell) + 1)) * cols + cx;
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
    if (p.y > H - R && p.x > -R && p.x < W + R) { p.y = H - R; p.x -= (p.x - p.px) * grip * 1.5; } // el suelo solo está abajo
    if (open) return; // inclinado: los lados quedan abiertos y la nieve se cae de la pantalla
    if (p.x > W - R) p.x = W - R; else if (p.x < R) p.x = R;
  }
  function collide(p, q) {
    if (q === p) return;
    var fixed = q.z > SLEEP;
    if (!fixed && q.i < p.i) return;
    var dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy, min = R * 2;
    if (d2 >= min * min) return;
    if (fixed && Math.abs(p.x - p.px) + Math.abs(p.y - p.py) > R * 0.9) { q.z = 0; fixed = false; } // un golpe despierta a los vecinos
    var d = Math.sqrt(d2) || 0.01, nx = d2 ? dx / d : 1, ny = d2 ? dy / d : 0, o = min - d, a = fixed ? 1 : 0.5;
    p.x += nx * o * a; p.y += ny * o * a;
    if (!fixed) { q.x -= nx * o * a; q.y -= ny * o * a; }
    // rozamiento: frena el deslizamiento entre granos para que hagan montón y no agua
    var tx = -ny, ty = nx, s = (((p.x - p.px) - (q.x - q.px)) * tx + ((p.y - p.py) - (q.y - q.py)) * ty) * grip * a;
    p.x -= tx * s; p.y -= ty * s;
    if (!fixed) { q.x += tx * s; q.y += ty * s; }
  }
  function step(touching) {
    var i, j, p, awake = 0, G = 900 * STEP * STEP, cap = R * 2.2, gx = (g.x + push.x) * G, gy = (g.y + push.y) * G;
    for (i = 0; i < grains.length; i++) {
      p = grains[i];
      if (p.z > SLEEP) continue;
      awake++;
      var vx = (p.x - p.px) * 0.992 + gx, vy = (p.y - p.py) * 0.992 + gy, v = Math.hypot(vx, vy);
      if (v > cap) { vx *= cap / v; vy *= cap / v; }
      p.px = p.x; p.py = p.y; p.x += vx; p.y += vy;
    }
    if (!awake) return;
    for (var it = 0; it < 3; it++) {
      index();
      for (i = 0; i < grains.length; i++) {
        p = grains[i];
        if (p.z > SLEEP) continue;
        var c = at(p.x, p.y);
        for (var dy = -cols; dy <= cols; dy += cols) for (var dx = -1; dx < 2; dx++) {
          var b = grid[c + dy + dx];
          for (j = 0; j < b.length; j++) collide(p, b[j]);
        }
        if (touching) shove(p);
        wall(p);
      }
    }
    for (i = j = 0; i < grains.length; i++) {
      p = grains[i];
      if (p.x < -R * 5 || p.x > W + R * 5 || p.y < -90 || p.y > H + R * 5) continue; // se ha caído fuera
      if (p.z <= SLEEP) { if (Math.hypot(p.x - p.px, p.y - p.py) < 0.1) p.z++; else p.z = 0; }
      grains[j++] = p;
    }
    grains.length = j;
  }
  function wake() { for (var i = 0; i < grains.length; i++) grains[i].z = 0; calm.x = g.x; calm.y = g.y; }

  // ---------- la mano: aparta la nieve y deja surco ----------
  function shove(p) {
    var dx = p.x - hand.x, dy = p.y - hand.y, d = Math.hypot(dx, dy), r = hand.r;
    if (d < r) { d = d || 0.01; var k = Math.min(R * 1.6, r - d) / d; p.x += dx * k; p.y += dy * k; }
  }
  function touchAt(x, y, r, now) {
    var dt = Math.max(0.008, Math.min(0.1, (now - hand.at) / 1000)), fresh = now - hand.at > 150;
    hand.vx = fresh ? 0 : Math.max(-900, Math.min(900, (x - hand.x) / dt)); hand.vy = fresh ? 0 : Math.max(-900, Math.min(900, (y - hand.y) / dt));
    hand.x = x; hand.y = y; hand.r = r; hand.at = now;
    for (var i = 0; i < grains.length; i++) { var p = grains[i]; if (Math.abs(p.x - x) < r + 34 && Math.abs(p.y - y) < r + 60) p.z = 0; }
    for (var j = 0; j < ledges.length; j++) {
      var l = ledges[j];
      if (l.on && y > l.y - r - 4 && y < l.y + r) drop(l, x - l.x - r, x - l.x + r, hand.vx * 0.5, -60 + hand.vy * 0.3);
    }
  }
  function puff(x, y) { // un toque levanta una nubecilla
    for (var i = 0; i < grains.length; i++) {
      var p = grains[i], dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy);
      if (d > 46) continue;
      var v = (1 - d / 46) * (120 + rnd() * 260) * STEP;
      p.z = 0; p.px = p.x - (dx / (d + 6)) * v + dir.x * v; p.py = p.y - (dy / (d + 6)) * v + dir.y * v;
    }
    flakes.forEach(function (f) { var dx = f.x - x, dy = f.y - y, d = Math.hypot(dx, dy) + 1; if (d < 110) { f.vx += dx / d * (150 - d); f.vy += dy / d * (150 - d); } });
  }
  function shake(k) {
    grains.forEach(function (p) {
      var v = (100 + rnd() * 420) * k * STEP;
      p.z = 0; p.px = p.x + dir.x * v + (rnd() - 0.5) * v; p.py = p.y + dir.y * v + (rnd() - 0.5) * v;
    });
    ledges.forEach(function (l) { drop(l, 0, l.w, 0, -80 * k); });
  }

  // ---------- nieve posada en botones y tarjetas ----------
  var LEDGE = ".countdown:not(.countdown--sm), .hub__tile, .item, .hguide, .card, .quick";
  var COL = 3, seen = null;
  function watch() {
    if (!("IntersectionObserver" in window)) return;
    var known = new Map(), old = !!get("sessionStorage", PILE);
    seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var l = known.get(e.target);
        if (!e.isIntersecting) { ledges = ledges.filter(function (x) { return x !== l; }); return; }
        var w = e.target.offsetWidth;
        if (w < 70 || e.target.closest(".sheet")) return;
        if (!l || Math.abs(l.w - w) > 1) {
          l = { el: e.target, w: w, h: new Float32Array(Math.floor(w / COL)), x: 0, y: 0, on: false, pad: Math.min(26, parseFloat(getComputedStyle(e.target).borderTopLeftRadius) || 0) };
          known.set(e.target, l);
          l.arc = new Float32Array(l.h.length); // la nieve sigue la curva de las esquinas
          for (var a = 0; a < l.h.length; a++) { var far = l.pad - (Math.min(a, l.h.length - 1 - a) + 0.5) * COL; if (far > 0) l.arc[a] = l.pad - Math.sqrt(Math.max(0, l.pad * l.pad - far * far)); }
          l.full = new Float32Array(l.h.length);
          for (var i = 0; i < l.h.length; i++) l.full[i] = room(l, i) * (0.66 + 0.22 * Math.sin(i / 21 + w) + 0.12 * Math.sin(i / 7.3 + w * 2));
          if (old) l.h.set(l.full);
        }
        if (ledges.indexOf(l) < 0 && ledges.length < 14) ledges.push(l);
      });
    });
    document.querySelectorAll(LEDGE).forEach(function (el) { seen.observe(el); });
  }
  function room(l, i) { // cuánta nieve aguanta cada columna: menos hacia las esquinas redondeadas
    var e = Math.min(i, l.h.length - 1 - i) * COL - l.pad * 0.12;
    return e <= 0 ? 0 : 8 * (1 - Math.exp(-e / 24)); // se afina hacia las puntas
  }
  function settle(l, x, v) {
    var c = Math.floor(x / COL);
    for (var k = -2; k < 3; k++) if (c + k >= 0 && c + k < l.h.length) l.h[c + k] = Math.min(room(l, c + k), l.h[c + k] + v * (1 - Math.abs(k) * 0.3) * 0.7);
  }
  function drop(l, from, to, vx, vy) {
    var a = Math.max(0, Math.floor(from / COL)), b = Math.min(l.h.length - 1, Math.ceil(to / COL));
    for (var i = a; i <= b; i++) {
      if (l.h[i] > 1 && rnd() < 0.7 && grains.length < MAX * 1.25) grain(l.x + i * COL, l.y - l.h[i] / 2 - 1, vx + (rnd() - 0.5) * 70, vy * rnd());
      l.h[i] = 0;
    }
  }
  var stage = null, readAt = 0; // por debajo de la portada (o del título de la página) se lee: ahí la nieve apenas se nota
  function perch() {
    if (!stage || !stage.isConnected) stage = document.querySelector(".hero, .page-head");
    readAt = stage ? stage.getBoundingClientRect().bottom : 0;
    var head = document.querySelector(".site-header"), top = 0;
    if (head && getComputedStyle(head).position === "sticky") top = head.getBoundingClientRect().bottom;
    var spill = dir.y < 0.82 || Math.hypot(push.x, push.y) > 0.6;
    for (var i = 0; i < ledges.length; i++) {
      var l = ledges[i], r = l.el.getBoundingClientRect();
      l.x = r.left; l.y = r.top; l.on = r.width > 0 && r.top > top + 4 && r.top < H - 4;
      if (l.on && !spill) for (var j = 0; j < l.h.length; j++) if (l.h[j] < l.full[j]) l.h[j] += (l.full[j] - l.h[j]) * 0.02 + 0.006; // cuaja poco a poco, sin huecos
      if (l.on && spill) for (var k = 0; k < 5; k++) { // al inclinar, resbala a puñados
        var c = Math.floor(rnd() * l.h.length) * COL;
        drop(l, c, c + 9, dir.x * 60, 0);
      }
    }
  }

  // ---------- pintar con la gráfica ----------
  // 1) cada grano suma «densidad» en una textura pequeña · 2) de la densidad sale una sola masa con relieve, sombra y brillos · 3) copos
  var P = {}, buf, tex, fbo, TW = 0, TH = 0, TS = 1, data = new Float32Array(4096);
  function program(vs, fs) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (x) {
      var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(p, s);
    });
    gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("nieve: " + gl.getProgramInfoLog(p));
    return { p: p, u: function (n) { return gl.getUniformLocation(p, n); } };
  }
  function setupGL() {
    var F = "precision highp float;";
    P.dens = program("attribute vec4 p;uniform vec2 s;uniform float k;void main(){gl_Position=vec4((p.x+24.)/(s.x+48.)*2.-1.,1.-p.y/(s.y+24.)*2.,0,1);gl_PointSize=p.z*k;}",
      F + "void main(){vec2 c=gl_PointCoord*2.-1.;float d=dot(c,c);if(d>1.)discard;float e=1.-d;gl_FragColor=vec4(.62*exp(-d*7.)*e,.10*e*e,0,1);}");
    P.snow = program("attribute vec4 p;varying vec2 v;void main(){v=p.xy*.5+.5;gl_Position=vec4(p.xy,0,1);}",
      F + "varying vec2 v;uniform sampler2D t;uniform vec2 s,g;uniform float c,l;" +
      "float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}" +
      "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}" +
      "void main(){vec2 px=v*s,S=s+vec2(48.,24.),o=1./S,V=(px+24.)/S;vec2 q=texture2D(t,V).rg;if(q.g<.004)discard;" +
      "float m=n(px*.55)*.6+n(px*1.3)*.4;" +                                  // grano fino del borde y de la superficie
      "float a=smoothstep(.27,.36,q.r+(m-.5)*.05);" +
      "vec2 e=o*3.;float gx=texture2D(t,V+vec2(e.x,0)).g-texture2D(t,V-vec2(e.x,0)).g,gy=texture2D(t,V+vec2(0,e.y)).g-texture2D(t,V-vec2(0,e.y)).g;" +
      "vec2 b=vec2(n(px*.35+7.)-n(px*.35+vec2(9.,7.)),n(px*.35+31.)-n(px*.35+vec2(31.,40.)));" +
      "vec3 N=normalize(vec3(-gx*2.3+b.x*.045,-gy*2.3+b.y*.045,.62));" +
      "float L=clamp(dot(N,normalize(vec3(-g.x*.8-.32,g.y*.8+.12,.62))),0.,1.);" + // la luz viene de arriba, giren como giren el móvil
      "float deep=smoothstep(.25,1.,q.g);" +
      "vec3 col=mix(vec3(.80,.875,.97),vec3(1.),smoothstep(.16,.78,L));col=mix(col,vec3(.90,.945,1.),deep*.45);col+=(m-.5)*.022;" +
      "vec2 id=floor(px/2.2);float r=h(id+3.);if(r>.985){float tw=sin(c*2.2+r*4000.+(g.x+g.y)*14.);col+=smoothstep(.72,1.,tw)*.5*(1.-length(fract(px/2.2)-.5));if(l>.5)col-=vec3(.10,.05,0.)*smoothstep(.4,-1.,tw);}" +
      "float sh=smoothstep(.02,.34,q.g)*(l>.5?.26:.34);" +                   // sombra suave alrededor
      "vec3 sc=l>.5?vec3(.22,.38,.60):vec3(.02,.04,.12);float A=a+sh*(1.-a);gl_FragColor=vec4(min(col,1.)*a+sc*sh*(1.-a),A);}");
    P.flake = program("attribute vec4 p;uniform vec2 s;uniform float k,b;varying vec2 w;varying float q;void main(){q=mix(1.,.3,smoothstep(b-60.,b+60.,p.y));gl_Position=vec4(p.x/s.x*2.-1.,1.-p.y/s.y*2.,0,1);gl_PointSize=p.z*k;w=vec2(floor(p.w)/63.,fract(p.w)*6.2832);}",
      F + "varying vec2 w;varying float q;uniform float l;void main(){vec2 c=gl_PointCoord*2.-1.;float d=length(c),D=w.x,a;if(d>1.)discard;" +
      "if(D<.72)a=(1.-smoothstep(.1,1.,d))*(.5+D*.6);" +                        // lejos: punto suave
      "else if(D<.915){float t=atan(c.y,c.x)+w.y,z=1.0472;t=abs(mod(t,z)-z*.5);vec2 q=d*vec2(cos(z*.5-t),sin(z*.5-t));" + // cristal de seis brazos
      "float arm=smoothstep(.13,.03,abs(q.y))*step(q.x,.96);float b1=smoothstep(.10,.02,abs(abs(q.y)-(q.x-.42)*.75))*step(.42,q.x)*step(q.x,.72);" +
      "float b2=smoothstep(.09,.02,abs(abs(q.y)-(q.x-.68)*.7))*step(.68,q.x)*step(q.x,.92);a=max(max(arm,max(b1,b2)),smoothstep(.34,.18,d))*.95;a=max(a,(1.-d)*.4);}" +
      "else a=(1.-smoothstep(.45,1.,d))*.34;" +                                // delante: desenfocado
      "vec3 col=l>.5?mix(vec3(.36,.56,.80),vec3(.93,.97,1.),D<.72?.3:(D<.915?.2:.7)):vec3(1.);if(l>.5)a*=.8;a*=q;gl_FragColor=vec4(col*a,a);}");
    buf = gl.createBuffer(); tex = gl.createTexture(); fbo = gl.createFramebuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
  }
  function sizeGL() {
    TS = W < 1000 && FX > 1 ? 2 : 1; TW = (Math.ceil(W) + 48) * TS; TH = (Math.ceil(H) + 24) * TS; // doble de detalle en móvil: contornos sin escalones
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, TW, TH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  }
  var count = 0;
  function add(x, y, z, w) {
    if (count * 4 + 4 > data.length) { var d = new Float32Array(data.length * 2); d.set(data); data = d; }
    data[count * 4] = x; data[count * 4 + 1] = y; data[count * 4 + 2] = z; data[count * 4 + 3] = w; count++;
  }
  function send(mode) { gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, count * 4), gl.DYNAMIC_DRAW); gl.drawArrays(mode, 0, count); }
  function eachSpot(fn) { // granos del montón y nieve posada, para los dos modos de pintar
    var i, k, l;
    for (i = 0; i < grains.length; i++) fn(grains[i].x, grains[i].y);
    for (k = 0; k < ledges.length; k++) {
      l = ledges[k];
      if (l.on) for (i = 0; i < l.h.length; i++) if (l.h[i] > 0.5) for (var y = Math.min(1.5, l.h[i]); y <= l.h[i]; y += 2.2) fn(l.x + (i + 0.5) * COL, l.y + l.arc[i] - 1 - y);
    }
  }
  function draw() {
    var light = root.getAttribute("data-theme-now") === "light" ? 1 : 0, i, f;
    if (!gl) { draw2d(light); return; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, TW, TH);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(P.dens.p); gl.uniform2f(P.dens.u("s"), W, H); gl.uniform1f(P.dens.u("k"), TS);
    count = 0; var sz = Math.round(R * 10);
    eachSpot(function (x, y) { // reflejo en los bordes: ahí no se adelgaza
      add(x, y, sz, 0);
      if (x < 12) add(-x, y, sz, 0); else if (x > W - 12) add(2 * W - x, y, sz, 0);
      if (y > H - 12) add(x, 2 * H - y, sz, 0);
    });
    if (count) send(gl.POINTS);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (!quiet()) {
      gl.useProgram(P.flake.p); gl.uniform2f(P.flake.u("s"), W, H); gl.uniform1f(P.flake.u("k"), FX); gl.uniform1f(P.flake.u("l"), light); gl.uniform1f(P.flake.u("b"), readAt);
      count = 0;
      for (i = 0; i < flakes.length; i++) { f = flakes[i]; var turn = f.a / 6.2832; add(f.x, f.y, f.r * 2.5, Math.floor(f.d * 63) + Math.min(0.999, turn - Math.floor(turn))); }
      send(gl.POINTS);
    }
    gl.useProgram(P.snow.p); gl.uniform2f(P.snow.u("s"), W, H); gl.uniform2f(P.snow.u("g"), dir.x, dir.y);
    gl.uniform1f(P.snow.u("c"), clock % 600); gl.uniform1f(P.snow.u("l"), light);
    count = 0; add(-1, -1, 0, 0); add(1, -1, 0, 0); add(-1, 1, 0, 0); add(1, 1, 0, 0); send(gl.TRIANGLE_STRIP);
    noAds(function (x, y, w, h) {
      gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.floor(x * FX), Math.floor((H - y - h) * FX), Math.ceil(w * FX), Math.ceil(h * FX));
      gl.clear(gl.COLOR_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST);
    });
  }
  function noAds(clear) { // nunca se pinta encima de un anuncio
    for (var i = 0; i < ads.length; i++) {
      var r = ads[i].getBoundingClientRect();
      if (r.width && r.height && r.bottom > 0 && r.top < H) clear(r.left, r.top, r.width, r.height);
    }
  }
  function draw2d(light) { // navegadores sin WebGL: más sencillo, misma nieve
    ctx.setTransform(FX, 0, 0, FX, 0, 0); ctx.clearRect(0, 0, W, H);
    if (!quiet()) flakes.forEach(function (f) {
      ctx.globalAlpha = (f.d > 0.93 ? 0.3 : 0.45 + f.d * 0.5) * (f.y > readAt ? 0.3 : 1); ctx.fillStyle = light ? "#86aed8" : "#fff";
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 0.8, 0, 6.29); ctx.fill();
    });
    ctx.globalAlpha = 1;
    [[R * 2.15, light ? "#8db4da" : "#a9c8ea"], [R * 1.85, "#fbfdff"]].forEach(function (b) {
      ctx.fillStyle = b[1]; ctx.beginPath();
      eachSpot(function (x, y) { ctx.moveTo(x + b[0], y); ctx.arc(x, y, b[0], 0, 6.29); });
      ctx.fill();
    });
    noAds(function (x, y, w, h) { ctx.clearRect(x, y, w, h); });
  }

  // ---------- bucle ----------
  function frame(now) {
    raf = requestAnimationFrame(frame);
    var real = (now - last) / 1000 || 0.016, dt = Math.min(0.04, real);
    last = now; clock += dt;
    // Si el móvil va justo: menos copos y menos resolución
    if (real < 0.2) slow = slow * 0.96 + real * 0.04;
    if (slow > 0.028) {
      slow = 0.016;
      if (flakes.length > 40) flakes.length = Math.round(flakes.length * 0.75);
      if (FX > 1) { FX = Math.max(1, FX - 0.5); canvas.width = Math.round(W * FX); canvas.height = Math.round(H * FX); }
    }
    if (now - adsAt > 1500) { adsAt = now; ads = document.querySelectorAll("ins.adsbygoogle, .google-auto-placed"); size(); }

    var k = 1 - Math.pow(0.0008, dt), fade = Math.pow(0.002, dt);
    g.x += (target.x - g.x) * k; g.y += (target.y - g.y) * k;
    push.x *= fade; push.y *= fade;
    var m = Math.hypot(g.x, g.y);
    if (m > 0.2) { dir.x = g.x / m; dir.y = g.y / m; } // tumbado en la mesa: se queda como estaba
    // Hasta unos 12° aguanta; a partir de ahí se agarra cada vez menos y acaba cayendo por el lado
    var lean = Math.min(1, Math.max(0, (Math.abs(dir.x) - 0.2) / 0.3));
    open = lean > 0 || dir.y < 0.5; grip = dir.y < 0 ? 0.04 : 0.34 - lean * 0.3;
    if (Math.hypot(g.x - calm.x, g.y - calm.y) > 0.08 || Math.hypot(push.x, push.y) > 0.22) wake();

    index(); perch(); fly(dt, m, now);
    spare = Math.min(spare + dt, STEP * 4);
    for (; spare >= STEP; spare -= STEP) step(now - hand.at < 90);
    draw();
  }

  // ---------- el montón se conserva al pasar de página ----------
  function save() {
    if (!canvas || !grains.length || quiet()) return;
    put("sessionStorage", PILE, JSON.stringify({ w: W, r: R, t: Date.now(), f: flakes.map(function (f) { return [f.x, f.y, f.d, f.r, f.s, f.t, f.w, f.a, f.va].map(function (n) { return Math.round(n * 100) / 100; }); }), p: grains.map(function (p) { return [Math.round(p.x * 10) / 10, Math.round((H - p.y) * 10) / 10]; }) }));
  }
  function load() {
    var s = null;
    try { s = JSON.parse(get("sessionStorage", PILE)); } catch (e) {}
    if (!s || s.w !== W || s.r !== R || !Array.isArray(s.p)) return;
    // Los copos siguen donde iban: al cambiar de sección no se nota el salto
    if (Array.isArray(s.f) && Date.now() - s.t < 8000) s.f.slice(0, flakes.length).forEach(function (a, i) {
      var f = flakes[i]; ["x", "y", "d", "r", "s", "t", "w", "a", "va"].forEach(function (k, n) { f[k] = +a[n] || 0; });
    });
    grains = s.p.slice(0, MAX).map(function (a, i) { var x = +a[0] || 0, y = H - (+a[1] || 0); return { x: x, y: y, px: x, py: y, z: 25, i: i }; });
  }
  function drift(part) { // al llegar ya hay un manto bajo y suave; luego sigue creciendo con lo que cae
    var top = H, dx = R * 1.96, dy = R * 1.7, base = MAX * part * dx / W;
    for (var c = 0, x = R; x < W - R; x += dx, c++) {
      var n = Math.round(base * (1 + 0.45 * Math.sin(x / 95 + 1) + 0.25 * Math.sin(x / 37)));
      for (var k = 0; k < n && grains.length < MAX; k++) {
        var gx = Math.min(W - R, x + (k % 2) * R), gy = top - R - k * dy;
        grains.push({ x: gx, y: gy, px: gx, py: gy, z: 25, i: grains.length });
      }
    }
  }
  function settled() { // «Sin animaciones»: nieve ya posada y quieta
    grains = [];
    for (var i = 0; i < MAX; i++) {
      var per = Math.floor(W / (R * 2)), x = (i % per) * R * 2 + R + (rnd() - 0.5) * 2, y = H - R - Math.floor(i / per) * R * (1.7 + 0.35 * Math.sin(x / 70));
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
    if (!canvas) {
      canvas = document.createElement("canvas"); canvas.className = "nieve"; canvas.setAttribute("aria-hidden", "true");
      try {
        gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "low-power" });
        if (gl) setupGL();
      } catch (e) { gl = null; canvas = canvas.cloneNode(false); }
      if (!gl) ctx = canvas.getContext("2d");
      // El sistema puede quitarle la gráfica a la página (p. ej. al volver de otra app): se rehace
      canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); stop(); canvas = gl = null; setTimeout(function () { if (on() && !document.hidden) start(false); }, 300); });
    }
    document.body.appendChild(canvas);
    W = H = 0; grains = []; flakes = []; ledges = []; scrollAt = window.pageYOffset;
    size();
    still = quiet();
    if (still) { settled(); draw(); return; }
    load();
    if (!grains.length) drift(0.5);
    watch();
    last = performance.now(); slow = 0.016;
    raf = requestAnimationFrame(frame);
    ask(byTap);
  }
  function stop() {
    cancelAnimationFrame(raf); raf = 0; listen(false); showChip(false);
    if (seen) { seen.disconnect(); seen = null; }
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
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
    window.addEventListener("resize", function () { if (canvas && canvas.parentNode) { size(); if (still) { settled(); } draw(); } });
    window.addEventListener("pagehide", save);
    // Al cambiar de sección se hace una foto de la nieve: sin la de los botones, que se va con su página
    window.addEventListener("pageswap", function () { if (raf) { ledges = []; draw(); if (gl) gl.finish(); } });
    ["touchstart", "touchmove"].forEach(function (t) { window.addEventListener(t, finger, { passive: true }); });
    ["pointermove", "pointerdown"].forEach(function (t) { window.addEventListener(t, mouse, { passive: true }); });
    document.addEventListener("visibilitychange", function () { if (document.hidden || !on()) return; if (!canvas) start(false); else { last = performance.now(); size(); if (still) settled(); draw(); } });
    window.addEventListener("pageshow", function (e) {
      if (!e.persisted) return;
      var yes = get("localStorage", KEY) !== "off";
      if (yes !== on()) toggle(yes, false); else if (yes && raf) { load(); last = performance.now(); draw(); } // atrás/adelante: el montón de ahora, no el de entonces
    });
    new MutationObserver(function () { if (on() && quiet() !== still) start(false); else if (on() && still) draw(); })
      .observe(root, { attributes: true, attributeFilter: ["data-motion", "data-theme-now"] });
    if (on()) start(false);
  }
  function ready() { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true }); else init(); }
  if (document.prerendering) document.addEventListener("prerenderingchange", ready, { once: true }); else ready();
})();
