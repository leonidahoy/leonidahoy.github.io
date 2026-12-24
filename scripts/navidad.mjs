// Navidad: luces, gorro y nieve. Se enciende y se apaga sola según la fecha del visitante.
// Fechas en site.config.json → navidad ("MM-DD", ambas incluidas). Sin ese bloque, no sale nada.
export const NAVIDAD_T = {
  es: { btn: "Navidad con nieve", sub: "Copos, luces y nieve que se mueve al girar el móvil", tilt: "Mover la nieve al girar", no: "No, gracias" },
  en: { btn: "Christmas snow", sub: "Snowflakes, lights and snow that moves as you tilt your phone", tilt: "Tilt to move the snow", no: "No, thanks" },
};

const day = (s) => {
  const m = /^(\d{2})-(\d{2})$/.exec(s || "");
  if (!m) throw new Error(`site.config.json → navidad: «${s}» no es una fecha MM-DD`);
  return Number(m[1]) * 100 + Number(m[2]);
};

// Va en <head>: decide antes de pintar, para que nada aparezca de golpe
export const navidadHead = (season, src) => {
  if (!season) return "";
  const a = day(season.desde), b = day(season.hasta);
  const inSeason = a <= b ? `k>=${a}&&k<=${b}` : `k>=${a}||k<=${b}`;
  return `<script>(function(){var d=new Date(),k=(d.getMonth()+1)*100+d.getDate(),r=document.documentElement,o=1;if(!(${inSeason}))return;r.classList.add("en-navidad");try{o=localStorage.getItem("lh-navidad")!=="off"}catch(e){}if(o)r.setAttribute("data-navidad","");var s=document.createElement("script");s.src="${src}";document.head.appendChild(s)})()</script>`;
};

export const navidadHat = '<svg class="nav-gorro" viewBox="0 0 40 30" aria-hidden="true"><path fill="#e0263c" d="M5 23C7 10 16 2 26 4c6 1 9 6 10 12l-4 1c-1-3-3-5-5-5 3 3 5 7 5 11Z"/><path fill="#b3162b" d="M27 12c3 3 5 7 5 11h-5c0-4-1-8-3-11Z"/><rect x="2" y="21" width="33" height="7.5" rx="3.7" fill="#fff"/><circle cx="34.5" cy="17.5" r="4" fill="#fff"/></svg>';
export const navidadLights = '<div class="nav-luces" aria-hidden="true"><i></i><i></i></div>';

const flakeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5v19M3.8 7.250l16.4 9.5M20.2 7.250l-16.4 9.5"/><path d="M9.5 4.300 12 6.600l2.500-2.300M9.500 19.700l2.500-2.300 2.500 2.300M4 11.200l3.300-1-.8-3.300M20 12.800l-3.300 1 .8 3.300M20 11.200l-3.300-1 .8-3.300M4 12.800l3.300 1-.8 3.300"/></g></svg>';
export const navidadButton = (code) => {
  const t = NAVIDAD_T[code];
  return `<div class="nav-mando"><button class="nav-btn" type="button" data-navidad-btn aria-pressed="true" aria-label="${t.btn}" title="${t.btn}">${flakeIcon}</button><span class="nav-giro" data-navidad-giro hidden><button type="button">${t.tilt}</button><button type="button" data-navidad-no aria-label="${t.no}">×</button></span></div>`;
};
