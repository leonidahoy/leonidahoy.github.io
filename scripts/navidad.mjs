// Navidad: luces, gorro y nieve. Se enciende y se apaga sola según la fecha del visitante.
// Fechas en site.config.json → navidad ("MM-DD", ambas incluidas). Sin ese bloque, no sale nada.
export const NAVIDAD_T = {
  es: { btn: "Navidad con nieve", sub: "Copos, luces y nieve que se mueve al girar el móvil", hi: "¡Felices fiestas!", tilt: "Mover la nieve al girar", no: "No, gracias" },
  en: { btn: "Christmas snow", sub: "Snowflakes, lights and snow that moves as you tilt your phone", hi: "Happy holidays!", tilt: "Tilt to move the snow", no: "No, thanks" },
};

const day = (s) => {
  const m = /^(\d{2})-(\d{2})$/.exec(s || "");
  if (!m) throw new Error(`site.config.json → navidad: «${s}» no es una fecha MM-DD`);
  return Number(m[1]) * 100 + Number(m[2]);
};

// Va en <head>: decide antes de pintar, para que nada aparezca de golpe
export const navidadHead = (season, src, colors) => {
  if (!season) return "";
  const a = day(season.desde), b = day(season.hasta);
  const inSeason = a <= b ? `k>=${a}&&k<=${b}` : `k>=${a}||k<=${b}`;
  // El tema «Invierno» entra solo si el visitante no ha elegido otro color; fuera de temporada, nunca
  return `<script>(function(){var d=new Date(),k=(d.getMonth()+1)*100+d.getDate(),r=document.documentElement,o=1,P="data-palette",q=r.getAttribute(P);if(!(${inSeason})){if(q==="invierno")r.removeAttribute(P);return}r.classList.add("en-navidad");if(k>=1201||k<=106)r.classList.add("fiestas");try{o=localStorage.getItem("lh-navidad")!=="off"}catch(e){}if(o){r.setAttribute("data-navidad","");if(!q){r.setAttribute(P,"invierno");var m=document.querySelector("[data-theme-color]");if(m)m.setAttribute("content",${JSON.stringify(colors).replace(/"/g, "'")}[r.getAttribute("data-theme-now")==="light"?0:1])}}var s=document.createElement("script");s.src="${src}";document.head.appendChild(s)})()</script>`;
};

export const navidadHat = '<svg class="nav-gorro" viewBox="0 0 40 30" aria-hidden="true"><path fill="#e0263c" d="M5 23C7 10 16 2 26 4c6 1 9 6 10 12l-4 1c-1-3-3-5-5-5 3 3 5 7 5 11Z"/><path fill="#b3162b" d="M27 12c3 3 5 7 5 11h-5c0-4-1-8-3-11Z"/><rect x="2" y="21" width="33" height="7.5" rx="3.7" fill="#fff"/><circle cx="34.5" cy="17.5" r="4" fill="#fff"/></svg>';
export const navidadLights = '<div class="nav-luces" aria-hidden="true"><i></i><i></i></div>';

const flakeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5v19M3.8 7.25l16.4 9.5M20.2 7.25l-16.4 9.5"/><path d="M9.5 4.3 12 6.6l2.5-2.3M9.5 19.7l2.5-2.3 2.5 2.3M4 11.2l3.3-1-.8-3.3M20 12.8l-3.3 1 .8 3.3M20 11.2l-3.3-1 .8-3.3M4 12.8l3.3 1-.8 3.3"/></g></svg>';
export const navidadButton = (code) => {
  const t = NAVIDAD_T[code];
  return `<button class="nav-btn" type="button" data-navidad-btn aria-pressed="true" aria-label="${t.btn}" title="${t.btn}">${flakeIcon}</button>`;
};
// Aviso del giro (solo donde el navegador pide permiso): abajo, sobre la nieve
export const navidadTilt = (code) => {
  const t = NAVIDAD_T[code];
  return `<span class="nav-giro" data-navidad-giro hidden><button type="button">${t.tilt}</button><button type="button" data-navidad-no aria-label="${t.no}">×</button></span>`;
};

// Luces enrolladas en el tronco de las palmeras de la portada (mismas medidas que palmSvg) y estrella en la copa
export const navidadPalm = `<g class="nav-palma">${Array.from({ length: 15 }, (_, i) => {
  const y = 8 + i * 5.6, mid = 1.2 + (y / 94) * 5;
  return `<circle cx="${(mid + Math.sin(i * 1.9) * 2.1).toFixed(1)}" cy="${y.toFixed(1)}" r="1.25"/>`;
}).join("")}<path class="nav-estrella" fill="#ffd34d" d="M.5-9.5 2.2-5l4.8.2-3.8 3 1.3 4.7-4-2.7-4 2.7 1.3-4.7-3.8-3 4.8-.2Z"/></g>`;

// Trineo tirado por flamencos: la versión de Leónida de los renos
const flamingo = (x, y) => `<g transform="translate(${x} ${y})"><path fill="#ff5fae" d="M4 14c4-5 12-6 17-3 3 1 4-1 4-4s1-6 4-6c2 0 3 1 3 3l-2 .3c-1-.8-2.6-.3-2.6 2.7 0 5-2 8-6 9-6 2-13 1-17.4-2Z"/><path fill="#ff8fc8" class="ala" d="M9 11c1-6 5-9 10-10-1 5-2 8-5 10Z"/><path d="M4 15-6 19M5 16l-10 6" stroke="#ff5fae" stroke-width="1.1" fill="none"/><path d="m32 3.5 3 1.5-3 .3Z" fill="#1b1022"/><circle cx="29" cy="-.5" r="0"/></g>`;
export const navidadSleigh = `<svg class="nav-trineo" viewBox="0 -4 210 46" aria-hidden="true"><path d="M58 24 104 18 150 13 186 10" fill="none" stroke="#ffd34d" stroke-width="1"/>${flamingo(84, 6)}${flamingo(124, 2)}${flamingo(164, -1)}<path fill="#d81f3a" d="M8 16c6 0 7 7 14 8h20c6 0 8-4 9-9h6c0 9-3 17-12 17H22C12 32 8 24 8 16Z"/><path d="M12 38h40c5 0 8-2 8-6M22 32v6M44 32v6" fill="none" stroke="#ffd34d" stroke-width="2" stroke-linecap="round"/><path fill="#3aa566" d="M14 21c-3-8 1-15 8-15s10 8 7 17H20Z"/><path fill="#ffd34d" d="M19 6h6l-1.5 3h-3Z"/><path fill="#d81f3a" d="M31 24c0-7 3-11 7-11s8 4 8 11Z"/><circle cx="39" cy="9.5" r="4.2" fill="#f6c9a6"/><path fill="#fff" d="M35.5 10c1 5 7 6 8.5.5 0 5-2 8-4.5 8s-4-4-4-8.5Z"/><path fill="#d81f3a" d="M34.5 7.5C35 2 40 0 44 2c-3 0-2 3 .2 5.5Z"/><rect x="33.5" y="6.3" width="11" height="2.4" rx="1.2" fill="#fff"/><circle cx="33.5" cy="3.5" r="0"/><circle cx="44.5" cy="2.3" r="1.7" fill="#fff"/></svg>`.replace(/<circle[^>]*r="0"\/>/g, "");

// Portada del tema «Invierno»: cielo, luces de ciudad y dunas nevadas. Dibujo propio, generado siempre igual.
const seeded = (n) => () => (n = (n * 16807) % 2147483647) / 2147483647;
const city = (seed, min, max, lit) => {
  const r = seeded(seed), W = 1440, H = 260;
  let x = -10, d = "", w = "";
  while (x < W) {
    const bw = 24 + Math.round(r() * 38), peak = 0.45 + 0.55 * Math.exp(-(((x - 900) / 420) ** 2));
    const h = Math.round((min + r() * (max - min)) * peak), y = H - h, top = r();
    d += `M${x} ${H}V${y}`;
    if (top > 0.72) d += `h${Math.round(bw * 0.25)}v-10h${Math.round(bw * 0.5)}v10H${x + bw}`; // remate escalonado
    else if (top > 0.58) d += `h${(bw >> 1) - 1}v-22h2v22H${x + bw}`; // antena
    else if (top > 0.46) d += `Q${x + bw / 2} ${y - 14} ${x + bw} ${y}`; // cúpula
    else d += `h${bw}`;
    d += `V${H}Z`;
    if (lit) for (let wy = y + 9; wy < H - 40; wy += 11) for (let wx = x + 6; wx < x + bw - 6; wx += 8) if (r() < 0.2) w += `M${wx} ${wy}h3v4h-3z`;
    x += bw + (r() > 0.7 ? Math.round(r() * 14) : 0);
  }
  return `<path class="${lit ? "c2" : "c1"}" d="${d}"/>${w ? `<path class="cw" d="${w}"/>` : ""}`;
};
export const navidadSky = `<div class="inv" aria-hidden="true"><i class="inv__stars"></i><i class="inv__aurora"></i><i class="inv__aurora inv__aurora--b"></i></div>`;
export const navidadCity = `<div class="inv" aria-hidden="true"><svg class="inv__city" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice">${city(4242, 90, 235, false)}${city(977, 40, 170, true)}</svg><svg class="inv__dune" viewBox="0 0 1440 150" preserveAspectRatio="none"><path d="M0 62C170 22 330 20 520 54s330 34 520 2 290-26 400 6v88H0Z"/></svg></div>`;
export const navidadDune = `<div class="inv" aria-hidden="true"><svg class="inv__dune inv__dune--f" viewBox="0 0 1440 110" preserveAspectRatio="none"><path d="M0 48c200-44 390-40 600-8s370 28 540-8 220-20 300-4v82H0Z"/></svg></div>`;

export const navidadHi = (code) => `<p class="nav-saludo">${NAVIDAD_T[code].hi}</p>`;

// Paisaje nevado encima del pie: abetos, palmeras con luces, regalos y un muñeco de nieve
const pine = (x, y, s, lit) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#6b4630" d="M-3-8h6V3h-6Z"/>${[[0, 26, 24], [-15, 21, 21], [-29, 15, 19]].map(([dy, w, h]) => `<path fill="#1f7a4d" d="M0 ${dy - 8 - h} ${w} ${dy - 6}q-${w / 2} 5-${w} 1.5q-${w / 2} 3.5-${w}-1.5Z"/><path fill="#f4f9ff" d="M0 ${dy - 8 - h}l${w * 0.42} ${h * 0.42}q-${w * 0.2} 3-${w * 0.4} .5q-${w * 0.2} 3-${w * 0.44}-.5Z"/>`).join("")}${lit ? `<g class="nav-palma">${[[-13, -12], [-4, -14], [7, -11], [15, -13], [-9, -27], [2, -26], [10, -29], [-5, -41], [4, -42]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2"/>`).join("")}</g><path fill="#ffd34d" d="m0-65 2.2 4.7 5.1.6-3.8 3.5 1 5.1-4.5-2.5-4.5 2.5 1-5.1-3.8-3.5 5.1-.6Z"/>` : ""}</g>`;
const gift = (x, y, w, h, c, r) => `<g transform="translate(${x} ${y})"><rect y="${-h}" width="${w}" height="${h}" rx="1.5" fill="${c}"/><path fill="${r}" d="M${w / 2 - 1.5} ${-h}h3V0h-3Z"/><path fill="none" stroke="${r}" stroke-width="2" d="M${w / 2} ${-h}c-7-8-9 0 0 0c7-8 9 0 0 0"/></g>`;
export const navidadScene = (palm) => `<div class="nav-paisaje" aria-hidden="true"><svg viewBox="0 0 1200 150" preserveAspectRatio="xMidYMax slice"><path fill="#b9d2ee" d="M0 112C150 78 270 88 400 104S660 78 800 94s270-6 400 8v48H0Z"/>${pine(90, 104, 0.8)}${pine(215, 100, 0.65)}${pine(330, 108, 0.9)}${pine(860, 104, 0.75)}${pine(1010, 104, 0.95)}${pine(1130, 106, 0.7)}<g transform="translate(700 26) scale(1.05)" fill="#5a3a5e">${palm}</g><g transform="translate(150 40) scale(.95)" fill="#5a3a5e">${palm}</g><path fill="#e3eefb" d="M0 128c170-30 330-6 480-10s260-18 420-4 210 0 300-6v42H0Z"/>${pine(600, 126, 1.45, true)}${gift(632, 126, 20, 15, "#e0263c", "#ffd34d")}${gift(655, 127, 15, 21, "#2f8fd8", "#fff")}${gift(552, 127, 18, 13, "#f0b429", "#d81f3a")}<g transform="translate(500 124)"><circle cy="-11" r="13" fill="#fff"/><circle cy="-31" r="9" fill="#fff"/><path fill="#ff8a2b" d="m1-31 10 2-10 1.5Z"/><circle cx="-2.5" cy="-34" r="1.2" fill="#222"/><circle cx="3" cy="-34" r="1.2" fill="#222"/><path fill="none" stroke="#e0263c" stroke-width="3.5" stroke-linecap="round" d="M-7-23q7 4 14 0M5-22l3 9"/><path fill="#ff5fae" d="M-9-38h18v-2.5h-4.5v-8h-9v8H-9Z"/></g>${pine(1060, 130, 1.1, true)}${pine(255, 128, 1.1, true)}<path fill="#fff" d="M0 140c200-18 380-2 600-6s400-10 600 0v16H0Z"/></svg></div>`;
