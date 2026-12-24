// Vista de la web: temas de color y ajustes que elige cada visitante.
// Para añadir un tema: copia un bloque de PALETTES, cambia sus colores y ponle nombre en TXT.*.palettes.
// Cada tema tiene versión oscura y clara. El tema por defecto («neon») vive en assets/styles.css.

import { NAVIDAD_T } from "./navidad.mjs";

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
const a = (hex, o) => `rgba(${rgb(hex)}, ${o})`;

// bg/bg2/s1/s2: fondos · text/muted/soft: textos · main/main2/second: colores de marca
// grad: degradado de botones (on = color del texto encima) · link/pinkInk/orangeInk: textos de color
// sky/sun/sea/seaLine/palm: escena de la portada · head: cabecera de las páginas interiores
export const PALETTES = {
  neon: {
    dark: { bg: "#0b0618", sky: "linear-gradient(180deg, #0d0626 0%, #2a0b52 38%, #6b1466 66%, #c2266f 84%, #ff7a59 100%)", sun: "linear-gradient(180deg, #ffe873, #ff5f7a 60%, #b026ff)", sea: "#2a0a4c", dots: ["#ff2fa3", "#26f0f1"] },
    light: { bg: "#fff6fb", sky: "linear-gradient(180deg, #5fd3ec 0%, #a6e9f3 32%, #ffc3dd 66%, #ffb36b 100%)", sun: "linear-gradient(180deg, #ffe873, #ff5f7a 60%, #b026ff)", sea: "#19b7c6", dots: ["#ff2fa3", "#0a7f86"] },
  },
  // Tema de temporada: lo pone solo scripts/navidad.mjs en las fechas de Navidad si el visitante no ha elegido otro
  invierno: {
    dark: {
      bg: "#070d1a", bg2: "#0e172a", s1: "#14203a", s2: "#1e2f52", text: "#f4f8ff", muted: "#a3b6d4", soft: "#d5e1f3",
      main: "#7db8ff", main2: "#b5d7ff", second: "#8fe0f2", orange: "#ffbf75", yellow: "#ffe9b8", purple: "#9d90ff",
      grad: "linear-gradient(100deg, #ffffff, #dcedff 45%, #abd0ff)", on: "#0a1a33",
      link: "#93d3ff", pinkInk: "#a9d0ff", orangeInk: "#ffcb8a",
      sky: "linear-gradient(180deg, #050a17 0%, #0b1a3a 34%, #1d3c70 62%, #55739f 82%, #c3a6ad 100%)",
      sun: "radial-gradient(circle at 38% 34%, #ffffff, #eef4ff 45%, #c9dbf5 100%)",
      sea: "linear-gradient(180deg, #16284a, #070d1a)", seaFlat: "#dfeaf8", seaLine: "#cfe2fb", palm: "#0a1122", head: "linear-gradient(180deg, #0a1631, #17305c)", foot: "#050a14",
    },
    light: {
      bg: "#f5f9fe", bg2: "#ffffff", s1: "#e9f1fb", s2: "#d9e7f7", text: "#0d1d38", muted: "#4c6182", soft: "#263b5d",
      main: "#2f7fe0", main2: "#6aaaf5", second: "#1a94b8", orange: "#f0a04b", yellow: "#ffe9b8", purple: "#7b6df0",
      grad: "linear-gradient(100deg, #14386f, #1d549f 55%, #2a70cb)", on: "#ffffff",
      link: "#0b5aa8", pinkInk: "#1c5cb4", orangeInk: "#94500f",
      sky: "linear-gradient(180deg, #a9cdf0 0%, #cbe1f7 38%, #eef1f6 68%, #ffe3d2 100%)",
      sun: "radial-gradient(circle at 50% 50%, #fffdf6, #fff1d8 60%, #ffe3c2 100%)",
      sea: "linear-gradient(180deg, #dbe9f8, #f5f9fe)", seaFlat: "#ffffff", seaLine: "#ffffff", palm: "#2c4468", head: "linear-gradient(180deg, #d9e8f8, #c3daf3)", foot: "#e8f0fa",
    },
  },
  atardecer: {
    dark: {
      bg: "#190a10", bg2: "#25101a", s1: "#321622", s2: "#48202e", text: "#fff6ef", muted: "#dcb5ab", soft: "#f6ddd3",
      main: "#ff5e3a", main2: "#ff9d7a", second: "#ffc24b", orange: "#ff9a3c", yellow: "#ffe08a", purple: "#f0476f",
      grad: "linear-gradient(100deg, #ffe08a, #ffb347 38%, #ff7a4d 72%, #ff6480)", on: "#2b0a10",
      link: "#ffc24b", pinkInk: "#ff9d7a", orangeInk: "#ffb05c",
      sky: "linear-gradient(180deg, #1d0a22 0%, #541438 34%, #a92c3f 62%, #ec6338 83%, #ffc166 100%)",
      sun: "linear-gradient(180deg, #fff0b0 0%, #ffd062 30%, #ff9440 58%, #ff5e3a 78%, #d83a5e 100%)",
      sea: "linear-gradient(180deg, #5a1734, #190a10)", seaFlat: "#5a1734", seaLine: "#ffc24b", palm: "#12060b", head: "linear-gradient(180deg, #4a1230, #7a2436 70%, var(--bg))", foot: "#0f0609",
    },
    light: {
      bg: "#fff8f1", bg2: "#ffffff", s1: "#ffeddd", s2: "#ffdcc2", text: "#35120c", muted: "#7a4a3c", soft: "#4d251b",
      main: "#f2552c", main2: "#ff8a5c", second: "#d98a00", orange: "#ff9a3c", yellow: "#ffd56b", purple: "#e0406a",
      grad: "linear-gradient(100deg, #ffe08a, #ffb347 38%, #ff8658 72%, #ff7a90)", on: "#2b0a10",
      link: "#8a5208", pinkInk: "#b33110", orangeInk: "#a34c07",
      sky: "linear-gradient(180deg, #ffd9a0 0%, #ffc08a 34%, #ff9f7a 66%, #ff8468 100%)",
      sun: "linear-gradient(180deg, #fff6cf 0%, #ffe08a 34%, #ffb04e 62%, #ff7a4a 100%)",
      sea: "linear-gradient(180deg, #e8683f, #b23a3a)", seaFlat: "#e8683f", seaLine: "#fff3d6", palm: "#5a1c1c", head: "linear-gradient(180deg, #ffc68f, #ffe0c4 70%, var(--bg))", foot: "#ffeedf",
    },
  },
  oceano: {
    dark: {
      bg: "#04121d", bg2: "#081e2e", s1: "#0c2a3f", s2: "#123b56", text: "#f1fbff", muted: "#a5c6d8", soft: "#d5e9f3",
      main: "#2ea0ff", main2: "#7cc6ff", second: "#2ff0cf", orange: "#ffae57", yellow: "#c6fff0", purple: "#6f7dff",
      grad: "linear-gradient(100deg, #c6fff0, #46e6d4 35%, #45b3ff 72%, #8a97ff)", on: "#031a2b",
      link: "#3fe6cf", pinkInk: "#7cc6ff", orangeInk: "#ffb566",
      sky: "linear-gradient(180deg, #030e1a 0%, #06304d 38%, #0a5f82 66%, #1fa3a8 85%, #9be8cf 100%)",
      sun: "linear-gradient(180deg, #f4fff2 0%, #bff5e2 32%, #55d6d6 60%, #2ea0ff 82%, #4a5bdc 100%)",
      sea: "linear-gradient(180deg, #06405c, #04121d)", seaFlat: "#06405c", seaLine: "#2ff0cf", palm: "#020a11", head: "linear-gradient(180deg, #062d47, #0a4c69 70%, var(--bg))", foot: "#020b12",
    },
    light: {
      bg: "#f1fafd", bg2: "#ffffff", s1: "#dff2f9", s2: "#c6e6f3", text: "#062335", muted: "#41657a", soft: "#1d4055",
      main: "#0f86e0", main2: "#4fb0f5", second: "#0fb5a8", orange: "#ff9a3c", yellow: "#c6fff0", purple: "#6470f0",
      grad: "linear-gradient(100deg, #b5f7e6, #4fdfd0 35%, #54b8fb 72%, #93a0ff)", on: "#031a2b",
      link: "#076b73", pinkInk: "#0b63a8", orangeInk: "#994605",
      sky: "linear-gradient(180deg, #6cc9f2 0%, #a5e2f7 40%, #d2f4f2 72%, #fff0c9 100%)",
      sun: "linear-gradient(180deg, #fffbe0 0%, #ffeaa0 36%, #ffd27a 64%, #ffb36b 100%)",
      sea: "linear-gradient(180deg, #18a7c4, #0a6290)", seaFlat: "#18a7c4", seaLine: "#ffffff", palm: "#0a3a52", head: "linear-gradient(180deg, #93d8f3, #cfeff6 70%, var(--bg))", foot: "#e0f2f9",
    },
  },
  manglar: {
    dark: {
      bg: "#07130d", bg2: "#0d2017", s1: "#132c20", s2: "#1c3f2e", text: "#f4fff6", muted: "#a9c9b4", soft: "#d8ecdd",
      main: "#34d07f", main2: "#86ecb0", second: "#d4ee4e", orange: "#ffae57", yellow: "#f2f59a", purple: "#1fb6a0",
      grad: "linear-gradient(100deg, #f2f59a, #c3e84d 35%, #4fdc8a 72%, #2fc7ad)", on: "#06210f",
      link: "#c9e855", pinkInk: "#86ecb0", orangeInk: "#ffb566",
      sky: "linear-gradient(180deg, #05120d 0%, #0b3526 38%, #1d6446 66%, #7da64a 86%, #f0d274 100%)",
      sun: "linear-gradient(180deg, #fdffd2 0%, #f3e67a 32%, #b9d84e 60%, #46c27a 82%, #138a72 100%)",
      sea: "linear-gradient(180deg, #0c4431, #07130d)", seaFlat: "#0c4431", seaLine: "#d4ee4e", palm: "#030b07", head: "linear-gradient(180deg, #0b3324, #17513a 70%, var(--bg))", foot: "#040c08",
    },
    light: {
      bg: "#f5fbf3", bg2: "#ffffff", s1: "#e4f4e2", s2: "#cde9cd", text: "#0d2a1b", muted: "#47654f", soft: "#234232",
      main: "#1fa862", main2: "#5ccf90", second: "#7fa800", orange: "#ff9a3c", yellow: "#f2f59a", purple: "#17a08d",
      grad: "linear-gradient(100deg, #eef28a, #bfe352 35%, #5cdb93 72%, #41cbb4)", on: "#06210f",
      link: "#4c6a00", pinkInk: "#0b6e3d", orangeInk: "#994605",
      sky: "linear-gradient(180deg, #a8e3d3 0%, #cdefc6 42%, #ecf5b6 74%, #ffe39a 100%)",
      sun: "linear-gradient(180deg, #fffce0 0%, #fbee9c 36%, #e9d766 64%, #a9cf5e 100%)",
      sea: "linear-gradient(180deg, #2fa37a, #14654c)", seaFlat: "#2fa37a", seaLine: "#ffffff", palm: "#14432f", head: "linear-gradient(180deg, #b4e6cf, #dff2cf 70%, var(--bg))", foot: "#e6f4e3",
    },
  },
  grafito: {
    dark: {
      bg: "#000000", bg2: "#0e0f11", s1: "#17191c", s2: "#24272b", text: "#f5f6f7", muted: "#aeb4bb", soft: "#dcdfe3",
      main: "#c9d1da", main2: "#e4e9ee", second: "#8fb4d9", orange: "#f0ac63", yellow: "#ffffff", purple: "#8b98a8",
      grad: "linear-gradient(100deg, #ffffff, #e3e8ed 45%, #b9c4d0)", on: "#0e0f11",
      link: "#9cc4ec", pinkInk: "#e4e9ee", orangeInk: "#f0ac63",
      sky: "linear-gradient(180deg, #000000 0%, #101215 40%, #23272d 70%, #3f464f 90%, #6b7580 100%)",
      sun: "linear-gradient(180deg, #ffffff 0%, #dfe5ea 34%, #a3adb8 64%, #66717d 100%)",
      sea: "linear-gradient(180deg, #16191d, #000000)", seaFlat: "#16191d", seaLine: "#c9d1da", palm: "#000000", head: "linear-gradient(180deg, #121417, #1f2328 70%, var(--bg))", foot: "#000000",
    },
    light: {
      bg: "#f7f8f9", bg2: "#ffffff", s1: "#eceef1", s2: "#dde1e6", text: "#14171a", muted: "#525a63", soft: "#2d3339",
      main: "#4a5561", main2: "#75808c", second: "#3f78b0", orange: "#e08a35", yellow: "#2b3138", purple: "#5b6774",
      grad: "linear-gradient(100deg, #1f2429, #343c45 50%, #4a5561)", on: "#ffffff",
      link: "#1f5c96", pinkInk: "#2f3841", orangeInk: "#98500c",
      sky: "linear-gradient(180deg, #cfd6dd 0%, #dfe4e9 45%, #edf0f2 78%, #ffffff 100%)",
      sun: "linear-gradient(180deg, #ffffff 0%, #f1f3f5 40%, #cdd4db 100%)",
      sea: "linear-gradient(180deg, #8a96a3, #5b6774)", seaFlat: "#8a96a3", seaLine: "#ffffff", palm: "#2f3841", head: "linear-gradient(180deg, #d9dfe5, #eceff2 70%, var(--bg))", foot: "#eceef1",
    },
  },
  papel: {
    dark: {
      bg: "#1b1611", bg2: "#241e17", s1: "#2f271e", s2: "#40352a", text: "#f1e6d4", muted: "#c2b096", soft: "#e2d4bd",
      main: "#dd8a5c", main2: "#eeb08c", second: "#8dbdaf", orange: "#e0a052", yellow: "#f0d79a", purple: "#b77a6a",
      grad: "linear-gradient(100deg, #f0d79a, #e8b678 45%, #e09a70)", on: "#2a180d",
      link: "#9acbbc", pinkInk: "#eeb08c", orangeInk: "#e6ae68",
      sky: "linear-gradient(180deg, #1b1611 0%, #3a2c21 42%, #6b4b36 74%, #b5835a 100%)",
      sun: "linear-gradient(180deg, #fbefcf 0%, #f0d79a 36%, #dca26b 66%, #b8694a 100%)",
      sea: "linear-gradient(180deg, #33423c, #1b1611)", seaFlat: "#33423c", seaLine: "#8dbdaf", palm: "#110d09", head: "linear-gradient(180deg, #33281e, #46362a 70%, var(--bg))", foot: "#14100c",
    },
    light: {
      bg: "#f7f0e2", bg2: "#fdf9f0", s1: "#efe5d1", s2: "#e3d5bb", text: "#33271a", muted: "#695740", soft: "#46372a",
      main: "#bf5f34", main2: "#d98a63", second: "#3d8577", orange: "#d08a3a", yellow: "#f0d79a", purple: "#9c5a4a",
      grad: "linear-gradient(100deg, #f0d79a, #eabd84 45%, #e6a983)", on: "#2a180d",
      link: "#22655a", pinkInk: "#8f3f1b", orangeInk: "#83480b",
      sky: "linear-gradient(180deg, #d9e2d3 0%, #ebe3c8 42%, #f3d9ae 74%, #ecbd8c 100%)",
      sun: "linear-gradient(180deg, #fffaf0 0%, #fbe7b9 40%, #eeb886 72%, #d98a63 100%)",
      sea: "linear-gradient(180deg, #7aa396, #4d7a6d)", seaFlat: "#7aa396", seaLine: "#fdf9f0", palm: "#4a3a2a", head: "linear-gradient(180deg, #e2dcc4, #efe5cd 70%, var(--bg))", foot: "#efe6d4",
    },
  },
};
export const PALETTE_IDS = Object.keys(PALETTES);

const vars = (p, dark) => {
  const o = {
    bg: p.bg, "bg-2": p.bg2, surface: p.s1, "surface-2": p.s2, text: p.text, muted: p.muted, "text-soft": p.soft,
    line: dark ? "rgba(255, 255, 255, 0.09)" : a(p.text, 0.11), "line-2": dark ? "rgba(255, 255, 255, 0.18)" : a(p.text, 0.22),
    pink: p.main, "pink-2": p.main2, cyan: p.second, orange: p.orange, yellow: p.yellow, purple: p.purple,
    "pink-rgb": rgb(p.main), "cyan-rgb": rgb(p.second), "orange-rgb": rgb(p.orange), "purple-rgb": rgb(p.purple),
    sunset: p.grad, "on-accent": p.on,
    link: p.link, "accent-ink": p.link, "pink-ink": p.pinkInk, "orange-ink": p.orangeInk,
    "body-glow": a(p.main, dark ? 0.12 : 0.08), "header-bg": a(p.bg, dark ? 0.84 : 0.9), glass: a(dark ? p.bg : p.bg2, dark ? 0.68 : 0.8),
    "count-cell": a(dark ? p.s1 : p.bg2, 0.9), "count-num": p.text,
    "count-glow": dark ? `0 0 16px ${a(p.second, 0.45)}` : "none",
    "script-color": p.pinkInk, "script-glow": dark ? `0 0 14px ${a(p.main, 0.5)}` : "none",
    "neon-pink": `0 0 16px ${a(p.main, 0.45)}`, "neon-cyan": `0 0 16px ${a(p.second, 0.4)}`,
    "card-bg": dark ? `linear-gradient(180deg, ${a(p.s2, 0.5)}, ${a(p.bg2, 0.92)})` : p.bg2,
    "card-big-bg": dark ? `linear-gradient(180deg, ${p.s1}, ${p.bg2})` : `linear-gradient(180deg, ${p.bg2}, ${p.bg})`,
    "btn-ghost-bg": a(dark ? p.bg : p.bg2, dark ? 0.4 : 0.78), "share-bg": dark ? a(p.s2, 0.8) : p.bg2,
    "footer-bg": p.foot, "page-head-bg": p.head,
    "hero-sky": p.sky, "hero-sun": p.sun, "hero-sun-opacity": dark ? 0.92 : 0.85, "hero-sea": p.sea, "hero-sea-line": p.seaLine, palm: p.palm,
    "hero-title": p.text, "hero-lead": p.soft,
    "hero-title-shadow": dark ? `0 2px 0 rgba(0, 0, 0, 0.3), 0 0 26px ${a(p.main, 0.3)}` : `0 0 22px ${a(p.bg2, 0.8)}`,
    "hero-lead-shadow": dark ? "0 1px 10px rgba(0, 0, 0, 0.5)" : "none", "page-title-shadow": dark ? `0 0 24px ${a(p.main, 0.3)}` : "none",
    "hero-veil": dark
      ? `linear-gradient(90deg, ${a(p.bg, 0.84)} 0%, ${a(p.bg, 0.6)} 36%, ${a(p.bg, 0)} 58%)`
      : `linear-gradient(90deg, ${a(p.bg, 0.92)}, ${a(p.bg, 0.6)} 52%, ${a(p.bg, 0)})`,
    "hero-veil-m": dark
      ? `linear-gradient(180deg, ${a(p.bg, 0.74)} 0%, ${a(p.bg, 0.62)} 48%, ${a(p.bg, 0)} 66%)`
      : `linear-gradient(180deg, ${a(p.bg, 0.82)}, ${a(p.bg, 0.86)} 60%, ${a(p.bg, 0.55)})`,
  };
  return Object.entries(o).map(([k, v]) => `--${k}:${v}`).join(";");
};

// La franja del reloj (app en iPhone) y las portadas de los vídeos son siempre oscuras, también en modo claro
const night = (d) => `--bar:${d.palm};--night-1:${d.bg};--night-2:${d.s1};--night-3:${d.s2}`;

export const paletteCss = () => {
  const out = ["\n/* ===== temas de color (generado desde scripts/vista.mjs) ===== */"];
  for (const [id, p] of Object.entries(PALETTES)) {
    for (const mode of ["dark", "light"]) {
      const v = p[mode];
      if (v.bg2) out.push(`:root[data-palette="${id}"][data-theme-now="${mode}"]{${vars(v, mode === "dark")};${night(p.dark)}}`);
      out.push(`:root[data-theme-now="${mode}"] .sw--${id}{--sw-sky:${v.sky};--sw-sun:${v.sun};--sw-sea:${v.seaFlat || v.sea};--sw-a:${v.main || v.dots[0]};--sw-b:${v.second || v.dots[1]}}`);
    }
  }
  // Más contraste: va detrás de los temas para que valga con todos
  out.push(
    `:root[data-contrast="high"][data-theme-now="dark"][data-theme-now]{--text:#fff;--text-soft:#fff;--muted:#e6e6ec;--hero-title:#fff;--hero-lead:#fff;--line:rgba(255,255,255,.34);--line-2:rgba(255,255,255,.58);--glass:rgba(0,0,0,.86);--hero-veil:linear-gradient(90deg,rgba(0,0,0,.86) 0%,rgba(0,0,0,.74) 40%,rgba(0,0,0,0) 62%);--hero-veil-m:linear-gradient(180deg,rgba(0,0,0,.82) 0%,rgba(0,0,0,.76) 56%,rgba(0,0,0,.2) 76%)}`,
    `:root[data-contrast="high"][data-theme-now="light"][data-theme-now]{--text:#000;--text-soft:#111;--muted:#2e2e33;--hero-title:#000;--hero-lead:#111;--line:rgba(0,0,0,.36);--line-2:rgba(0,0,0,.6);--glass:rgba(255,255,255,.95);--hero-veil:linear-gradient(90deg,rgba(255,255,255,.94),rgba(255,255,255,.8) 52%,rgba(255,255,255,0));--hero-veil-m:linear-gradient(180deg,rgba(255,255,255,.92),rgba(255,255,255,.92) 60%,rgba(255,255,255,.7))}`,
    `html[data-contrast="high"] main a:not([class]){text-decoration:underline}`
  );
  return out.join("\n") + "\n";
};

// Color de la barra del navegador para cada tema: { id: [claro, oscuro] }
export const THEME_COLORS = Object.fromEntries(Object.entries(PALETTES).map(([id, p]) => [id, [p.light.bg, p.dark.bg]]));

// ---------- textos ----------
export const TXT = {
  es: {
    open: "Temas y ajustes de vista", title: "Tu vista", sub: "Los cambios se ven al momento y se guardan en este dispositivo.", close: "Cerrar",
    palette: "Tema de color", palettes: { neon: "Neón", invierno: "Invierno", atardecer: "Atardecer", oceano: "Océano", manglar: "Manglar", grafito: "Grafito", papel: "Papel" },
    mode: "Modo", modes: { auto: "Automático", light: "Claro", dark: "Oscuro" },
    size: "Tamaño de letra", sizes: { s: "Pequeña", m: "Normal", l: "Grande", xl: "Muy grande" },
    layout: "Noticias", layouts: { cards: "Amplias", compact: "Compactas" },
    more: "Comodidad",
    read: "Lectura fácil", readSub: "Títulos sin mayúsculas y más espacio entre líneas",
    contrast: "Más contraste", contrastSub: "Textos y bordes más marcados",
    motion: "Sin animaciones", motionSub: "Nada se mueve al navegar",
    reset: "Restablecer", done: "Listo",
    home: "Elige el color de la web", homeMore: "Más ajustes", footer: "Temas y vista",
  },
  en: {
    open: "Themes and display settings", title: "Your view", sub: "Changes apply instantly and are saved on this device.", close: "Close",
    palette: "Color theme", palettes: { neon: "Neon", invierno: "Winter", atardecer: "Sunset", oceano: "Ocean", manglar: "Mangrove", grafito: "Graphite", papel: "Paper" },
    mode: "Mode", modes: { auto: "Automatic", light: "Light", dark: "Dark" },
    size: "Text size", sizes: { s: "Small", m: "Normal", l: "Large", xl: "Extra large" },
    layout: "News cards", layouts: { cards: "Spacious", compact: "Compact" },
    more: "Comfort",
    read: "Easy reading", readSub: "No all-caps headlines and more line spacing",
    contrast: "Higher contrast", contrastSub: "Bolder text and borders",
    motion: "No animations", motionSub: "Nothing moves as you browse",
    reset: "Reset", done: "Done",
    home: "Pick the site’s color", homeMore: "More settings", footer: "Themes and display",
  },
};

export const paletteIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.3-1-1.6-1-2.7 0-.9.7-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.3 17 3 12 3Z"/><g fill="currentColor"><circle cx="7.6" cy="12.2" r="1.3"/><circle cx="9.7" cy="8" r="1.3"/><circle cx="14.3" cy="7.4" r="1.3"/></g></svg>';

const scene = '<span class="sw__pic" aria-hidden="true"><i class="sw__sun"></i><i class="sw__sea"></i></span>';

export const viewButton = (code) =>
  `<button class="view-btn" type="button" data-view-open aria-haspopup="dialog" aria-label="${TXT[code].open}" title="${TXT[code].open}">${paletteIcon}</button>`;

export const homePalettes = (code) => {
  const t = TXT[code];
  return `<section class="pal-home" aria-labelledby="pal-h" data-no-swipe><div class="pal-home__head"><h2 class="gchips__h" id="pal-h">${t.home}</h2><button type="button" class="pal-home__more" data-view-open aria-haspopup="dialog">${t.homeMore}</button></div>
    <div class="pal-home__row">${PALETTE_IDS.map((id) => `<button type="button" class="sw sw--${id}" data-pal="${id}" aria-pressed="${id === "neon"}">${scene}<span class="sw__n">${t.palettes[id]}</span></button>`).join("")}</div></section>`;
};

// Va dentro de <template>: no pesa en la página ni cuenta como texto hasta que se abre
export const viewSheet = (code) => {
  const t = TXT[code];
  const seg = (name, opts, def) =>
    `<div class="vseg">${Object.entries(opts).map(([v, label]) => `<label><input type="radio" name="v-${name}" value="${v}"${v === def ? " checked" : ""}><span>${label}</span></label>`).join("")}</div>`;
  const sw = (name, value, label, sub, cls = "") =>
    `<label class="vsw${cls}"><span><b>${label}</b><small>${sub}</small></span><input type="checkbox" role="switch" name="v-${name}" value="${value}"><i aria-hidden="true"></i></label>`;
  return `<template data-view-tpl><div class="sheet sheet--view" data-view-sheet hidden>
  <div class="sheet__backdrop" data-view-close></div>
  <div class="sheet__panel" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="view-title">
    <span class="sheet__grip" aria-hidden="true"></span>
    <div class="vhead"><div><h2 id="view-title">${t.title}</h2><p>${t.sub}</p></div><button type="button" class="sheet__x" data-view-close aria-label="${t.close}">×</button></div>
    <fieldset><legend>${t.palette}</legend><div class="vpals">${PALETTE_IDS.map((id) => `<label class="sw sw--${id}"><input type="radio" name="v-p" value="${id}"${id === "neon" ? " checked" : ""}>${scene}<span class="sw__n">${t.palettes[id]}</span></label>`).join("")}</div></fieldset>
    <fieldset><legend>${t.mode}</legend>${seg("mode", t.modes, "auto")}</fieldset>
    <fieldset class="vsize"><legend>${t.size}</legend><div class="vseg">${Object.entries(t.sizes).map(([v, label]) => `<label><input type="radio" name="v-s" value="${v}"${v === "m" ? " checked" : ""} aria-label="${label}"><span aria-hidden="true">A</span></label>`).join("")}</div></fieldset>
    <fieldset><legend>${t.layout}</legend>${seg("l", t.layouts, "cards")}</fieldset>
    <fieldset><legend>${t.more}</legend>${sw("r", "easy", t.read, t.readSub)}${sw("c", "high", t.contrast, t.contrastSub)}${sw("m", "off", t.motion, t.motionSub)}${sw("x", "on", NAVIDAD_T[code].btn, NAVIDAD_T[code].sub, " vsw--navidad")}</fieldset>
    <div class="vfoot"><button type="button" class="btn btn--ghost" data-view-reset>${t.reset}</button><button type="button" class="btn btn--primary" data-view-close>${t.done}</button></div>
  </div>
</div></template>`;
};
