// Calculadora de descarga y bingo de GTA 6. Las usa scripts/build.mjs.
// Comparten assets/tools.js y assets/tools.css con el resto de herramientas.

export const JUGAR_T = {
  es: {
    dl: {
      title: "¿Cuánto tarda en descargarse GTA 6? Tamaño y calculadora", h1: "Cuánto tarda en descargarse GTA 6", eyebrow: "Calculadora",
      desc: (gb) => `GTA 6 ocupa hasta ${gb} GB. Calcula cuánto tarda en descargarse con tu conexión en PS5 y Xbox, si te cabe en la consola y cómo hacer que vaya más rápido.`,
      lead: (gb) => `El juego ocupa hasta ${gb} GB. Pon la velocidad de tu conexión y te decimos a qué hora podrás jugar.`,
      tile: "Según tu conexión y tu espacio libre", cta: "Calcular", h2: "Calcula tu descarga",
      what: "Qué vas a descargar", full: (gb) => `El juego completo (${gb} GB)`, patch: (v, c, gb) => `Solo el parche ${v} en ${c} (${gb} GB)`,
      speed: "Velocidad de tu conexión (Mbps)", conn: "Cómo está conectada la consola",
      conns: [["0.9", "Por cable"], ["0.6", "Wifi, cerca del router"], ["0.3", "Wifi, lejos o con paredes"]],
      free: "Espacio libre en la consola (GB, opcional)",
      takes: "Tardará más o menos", ends: "Si empiezas ahora, acaba {d}", fits: "Te cabe, y te sobran {n} GB.", tight: "Te cabe muy justo: solo sobran {n} GB. Deja algo más para los parches.", nofit: "No te cabe. Tienes que liberar al menos {n} GB.", bad: "Escribe una velocidad entre 1 y 10.000 Mbps.",
      units: { d: "d", h: "h", m: "min", less: "menos de 1 min" },
      note: "Es una estimación nuestra: contamos que por cable aprovechas un 90 % de la velocidad contratada, un 60 % con buen wifi y un 30 % con wifi flojo. Los servidores de PlayStation y Xbox también pueden ir más lentos en hora punta.",
      tableT: "Tiempo de descarga según tu fibra", th: ["Velocidad", "Por cable", "Con buen wifi"], tableNote: (gb) => `Para ${gb} GB.`,
      patchT: "Tamaño de los parches", pth: ["Versión", "Fecha", "PS5", "Xbox"], patchNote: "Son tamaños recogidos por la prensa y por quienes siguen las descargas, no cifras de Rockstar. Pueden variar según la región.",
      helpT: "Cómo hacer que vaya más rápido",
      help: [
        ["Conecta la consola por cable", "Es lo que más se nota. Con wifi, acercarla al router o usar la banda de 5 GHz también ayuda."],
        ["Déjala en reposo", "Las dos consolas siguen descargando en reposo si lo tienes activado en los ajustes de energía. Ponla antes de dormir."],
        ["Cierra otros juegos y descargas", "Un juego online abierto o la tele en 4K se reparten la misma conexión."],
        ["Pausa y reanuda si se atasca", "A veces basta con eso. Si no, reinicia la consola: la descarga sigue donde estaba."],
        ["Haz sitio antes de empezar", "Deja unos gigas de más para los parches. Si no te cabe, mueve otros juegos a un disco externo antes que borrarlos."],
      ],
      faqT: "Preguntas frecuentes",
      faq: (gb, time) => [
        ["¿Cuánto ocupa GTA 6?", `Rockstar habla de hasta ${gb} GB, según la consola. A eso se suman los parches, que hasta ahora han sido de entre 0,6 y 2,3 GB cada uno.`],
        ["¿Cuánto tarda en descargarse GTA 6 con 300 Mbps?", `Unas ${time(300, 0.9)} por cable y unas ${time(300, 0.6)} con buen wifi.`],
        ["¿Y con 1 Gbps?", `Unas ${time(1000, 0.9)} por cable, si los servidores te dan toda la velocidad.`],
        ["¿Se puede jugar mientras se descarga?", "No hemos encontrado ninguna confirmación de que se pueda empezar antes de que termine, así que cuenta con esperar a que acabe."],
        ["¿Me cabe GTA 6 en una Xbox Series S?", "En una de 512 GB cabe, porque recién estrenada deja libres unos 364 GB. Pero ocupará más de la mitad de ese espacio."],
      ],
    },
    bingo: {
      title: "Bingo de GTA 6: cartones gratis para amigos y directos", h1: "Bingo de GTA 6", eyebrow: "Para jugar con amigos",
      desc: "Cartones de bingo de GTA 6 gratis y sin registro: uno para jugar y otro para ver directos. Comparte el enlace y todos tendréis el mismo cartón. Sin spoilers.",
      lead: "Un cartón de 16 casillas. Gana quien complete antes una línea o el cartón entero.",
      tile: "Cartones para jugar o ver directos", cta: "Sacar un cartón",
      mode: "Tipo de cartón", modes: { play: "Mientras juegas", watch: "Viendo un directo" },
      new: "Otro cartón", share: "Compartir este cartón", clear: "Empezar de cero", copied: "Enlace copiado",
      shareText: "¿Quién hace antes el bingo de GTA 6? Este es nuestro cartón:", board: "Cartón de bingo", code: "Cartón",
      state: "{n} de 16", line: "¡Línea!", lines: "¡{n} líneas!", full: "¡Bingo!",
      howT: "Cómo se juega",
      how: [
        "Elige si vais a jugar o a ver un directo y saca un cartón. Toca cada casilla cuando ocurra. Una línea son cuatro seguidas: en horizontal, en vertical o en diagonal.",
        "Para competir, pulsa «Compartir este cartón». Quien abra el enlace verá las mismas 16 casillas, cada uno con sus propias marcas. Quien antes haga línea lo dice en el chat.",
        "Si haces directos, deja el enlace en la descripción y que tu chat juegue contra ti. No hay cuentas ni descargas, y ninguna casilla cuenta nada de la historia.",
      ],
      ideasT: "Ideas para darle más gracia",
      ideas: [
        ["Cartón relámpago", "Media hora de reloj. Gana quien tenga más casillas al acabar."],
        ["Sin policía", "Si te ponen estrellas, borras una casilla. Te vendrá bien saber cómo despistarla."],
        ["Esquinas", "Solo valen las cuatro esquinas. Perfecto si vais con prisa."],
        ["Por parejas", "Uno juega y el otro marca y busca en el mapa. Cambiad al hacer línea."],
      ],
      allT: "Todas las casillas", saved: "Tus marcas se guardan solo en este dispositivo.",
      faqT: "Preguntas frecuentes",
      faq: [
        ["¿Es gratis el bingo de GTA 6?", "Sí. No hay que registrarse ni instalar nada."],
        ["¿Puedo usarlo en mis directos?", "Sí. Enseña el cartón en pantalla o comparte el enlace con tu chat. Si nos mencionas, mejor."],
        ["¿Pueden jugar varias personas con el mismo cartón?", "Sí. El enlace lleva el número del cartón, así que todos veis las mismas casillas. Las marcas de cada uno son privadas."],
        ["¿Tiene spoilers?", "No. Las casillas son situaciones del mundo abierto o cosas que pasan en un directo."],
      ],
    },
  },
  en: {
    dl: {
      title: "How long does GTA 6 take to download? Size and calculator", h1: "How long GTA 6 takes to download", eyebrow: "Calculator",
      desc: (gb) => `GTA 6 takes up to ${gb} GB. Work out how long it takes to download on your connection on PS5 and Xbox, whether it fits and how to speed it up.`,
      lead: (gb) => `The game takes up to ${gb} GB. Enter your connection speed and we'll tell you when you'll be able to play.`,
      tile: "Based on your speed and free space", cta: "Calculate", h2: "Work out your download",
      what: "What you're downloading", full: (gb) => `The full game (${gb} GB)`, patch: (v, c, gb) => `Just patch ${v} on ${c} (${gb} GB)`,
      speed: "Your connection speed (Mbps)", conn: "How your console is connected",
      conns: [["0.9", "Ethernet cable"], ["0.6", "Wi-Fi, near the router"], ["0.3", "Wi-Fi, far away or through walls"]],
      free: "Free space on your console (GB, optional)",
      takes: "It will take about", ends: "If you start now, it finishes {d}", fits: "It fits, with {n} GB to spare.", tight: "It barely fits: only {n} GB to spare. Leave a bit more for patches.", nofit: "It doesn't fit. You need to free up at least {n} GB.", bad: "Enter a speed between 1 and 10,000 Mbps.",
      units: { d: "d", h: "h", m: "min", less: "less than 1 min" },
      note: "This is our own estimate: we assume you get 90% of your plan's speed over a cable, 60% on good Wi-Fi and 30% on weak Wi-Fi. PlayStation and Xbox servers can also be slower at peak times.",
      tableT: "Download time by connection speed", th: ["Speed", "Cable", "Good Wi-Fi"], tableNote: (gb) => `For ${gb} GB.`,
      patchT: "Patch sizes", pth: ["Version", "Date", "PS5", "Xbox"], patchNote: "These sizes come from the press and from people who track downloads, not from Rockstar. They can vary by region.",
      helpT: "How to speed it up",
      help: [
        ["Use a cable", "It makes the biggest difference. On Wi-Fi, moving closer to the router or using the 5 GHz band also helps."],
        ["Leave it in rest mode", "Both consoles keep downloading while in rest mode or standby if it's enabled in the power settings. Set it up before bed."],
        ["Close other games and downloads", "An open online game or a 4K stream shares the same connection."],
        ["Pause and resume if it stalls", "Sometimes that's all it takes. If not, restart the console: the download picks up where it was."],
        ["Make room before you start", "Leave a few extra gigabytes for patches. If it doesn't fit, move other games to an external drive rather than deleting them."],
      ],
      faqT: "Frequently asked questions",
      faq: (gb, time) => [
        ["How big is GTA 6?", `Rockstar says up to ${gb} GB, depending on the console. Patches come on top, and so far they've been between 0.6 and 2.3 GB each.`],
        ["How long does GTA 6 take to download at 300 Mbps?", `About ${time(300, 0.9)} over a cable and about ${time(300, 0.6)} on good Wi-Fi.`],
        ["And at 1 Gbps?", `About ${time(1000, 0.9)} over a cable, if the servers give you full speed.`],
        ["Can you play while it downloads?", "We haven't found any confirmation that you can start before it finishes, so plan on waiting until it's done."],
        ["Does GTA 6 fit on an Xbox Series S?", "It fits on a 512 GB model, which has about 364 GB free out of the box. But it will take up more than half of that."],
      ],
    },
    bingo: {
      title: "GTA 6 bingo: free cards for friends and streams", h1: "GTA 6 bingo", eyebrow: "Play with friends",
      desc: "Free GTA 6 bingo cards, no sign-up: one for playing and one for watching streams. Share the link and everyone gets the same card. Spoiler-free.",
      lead: "A 16-square card. First to complete a line, or the whole card, wins.",
      tile: "Cards for playing or watching streams", cta: "Get a card",
      mode: "Card type", modes: { play: "While you play", watch: "Watching a stream" },
      new: "New card", share: "Share this card", clear: "Start over", copied: "Link copied",
      shareText: "Who gets GTA 6 bingo first? Here's our card:", board: "Bingo card", code: "Card",
      state: "{n} of 16", line: "Line!", lines: "{n} lines!", full: "Bingo!",
      howT: "How to play",
      how: [
        "Choose whether you're playing or watching a stream and get a card. Tap each square when it happens. A line is four in a row: across, down or diagonal.",
        "To compete, tap \"Share this card\". Anyone who opens the link sees the same 16 squares, each with their own marks. First to get a line calls it in the chat.",
        "If you stream, put the link in your description and let your chat play against you. There are no accounts or downloads, and no square gives away the story.",
      ],
      ideasT: "Ways to spice it up",
      ideas: [
        ["Speed card", "Half an hour on the clock. Whoever has the most squares at the end wins."],
        ["No police", "If you get stars, you lose a square. It helps to know how to shake them off."],
        ["Four corners", "Only the four corners count. Perfect if you're in a hurry."],
        ["In pairs", "One plays while the other marks squares and checks the map. Swap when you get a line."],
      ],
      allT: "Every square", saved: "Your marks are saved only on this device.",
      faqT: "Frequently asked questions",
      faq: [
        ["Is GTA 6 bingo free?", "Yes. There's nothing to sign up for or install."],
        ["Can I use it on my stream?", "Yes. Show the card on screen or share the link with your chat. A mention is appreciated."],
        ["Can several people play with the same card?", "Yes. The link carries the card number, so you all see the same squares. Everyone's marks are private."],
        ["Does it have spoilers?", "No. The squares are open-world situations or things that happen on a stream."],
      ],
    },
  },
};

// Comprueba los datos antes de publicar: un error aquí detiene la publicación.
export const checkJugar = (down, bingo) => {
  if (!(down.gb > 0) || !down.sources?.length || !down.patches?.length) throw new Error("content/descarga.json: faltan gb, patches o sources");
  for (const p of down.patches) if (!p.v || !/^\d{4}-\d\d-\d\d$/.test(p.date) || ![p.ps5, p.xbox].every((n) => n === null || n > 0)) throw new Error(`content/descarga.json: revisa el parche «${p.v}»`);
  for (const k of ["play", "watch"]) {
    const ids = new Set();
    for (const c of bingo[k]) {
      if (!c.id || ids.has(c.id) || !c.es || !c.en || c.es.length > 30 || c.en.length > 30) throw new Error(`content/bingo.json: revisa «${c.id}» en ${k} (id único, es y en de 30 caracteres o menos)`);
      ids.add(c.id);
    }
    if (ids.size < 16) throw new Error(`content/bingo.json: ${k} necesita al menos 16 casillas`);
  }
};

const table = (esc, head, rows, cls = "") => `<div class="gtable${cls}"><table><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const faqHtml = (esc, title, faq) => `<section class="block" id="faq"><div class="block__head"><h2>${esc(title)}</h2></div><div class="faq">${faq.map(([q, a], i) => `<details${i < 1 ? " open" : ""}><summary>${esc(q)}</summary><div class="faq__a"><p>${esc(a)}</p></div></details>`).join("")}</div></section>`;

// ---------- descarga ----------
// La misma cuenta que hace assets/tools.js en el navegador
const duration = (U, gb, mbps, eff) => {
  const m = Math.round((gb * 8000) / (mbps * eff) / 60);
  if (m < 1) return U.less;
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), r = m % 60;
  return [d && `${d} ${U.d}`, h && `${h} ${U.h}`, !d && r && `${r} ${U.m}`].filter(Boolean).join(" ");
};
export const downloadFaq = (L, down) => {
  const X = JUGAR_T[L.code].dl;
  return X.faq(down.gb, (s, e) => duration(X.units, down.gb, s, e));
};
export const downloadApp = ({ L, down, esc, date, sources }) => {
  const X = JUGAR_T[L.code].dl;
  const num = (n) => (n === null ? "–" : new Intl.NumberFormat(L.intl, { maximumFractionDigits: 2 }).format(n));
  const last = down.patches[0];
  const T = { takes: X.takes, ends: X.ends, fits: X.fits, tight: X.tight, nofit: X.nofit, bad: X.bad, units: X.units };
  const opts = [[down.gb, X.full(num(down.gb))], ...[["PS5", last.ps5], ["Xbox", last.xbox]].filter(([, n]) => n).map(([c, n]) => [n, X.patch(last.v, c, num(n))])];
  return `<section class="block"><h2 class="sr-only">${esc(X.h2)}</h2><div class="dl-app" data-dl data-locale="${esc(L.intl)}">
        <label>${esc(X.what)}<select data-dl-g autocomplete="off">${opts.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join("")}</select></label>
        <div class="dl-sp"><label for="dl-s">${esc(X.speed)}</label><input id="dl-s" type="number" inputmode="numeric" min="1" max="10000" value="300" data-dl-s><div class="dl-chips" role="group" aria-label="${esc(X.speed)}">${[50, 100, 300, 600, 1000].map((n) => `<button type="button" data-dl-q="${n}" aria-pressed="${n === 300}">${n}</button>`).join("")}</div></div>
        <label>${esc(X.conn)}<select data-dl-c autocomplete="off">${X.conns.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join("")}</select></label>
        <label>${esc(X.free)}<input type="number" inputmode="numeric" min="0" max="20000" data-dl-f autocomplete="off"></label>
        <div class="dl-res" role="status"><span data-dl-k>${esc(X.takes)}</span><b data-dl-t>${esc(duration(X.units, down.gb, 300, 0.9))}</b><span data-dl-e>&nbsp;</span><span class="dl-fit" data-dl-m hidden></span></div>
        <script type="application/json" data-dl-x>${JSON.stringify(T).replace(/</g, "\\u003c")}</script>
      </div><p class="muted small">${esc(X.note)}</p></section>
      <section class="block"><div class="block__head"><h2>${esc(X.tableT)}</h2></div>${table(esc, X.th, [50, 100, 300, 500, 600, 1000].map((s) => [s === 1000 ? "1 Gbps" : `${s} Mbps`, duration(X.units, down.gb, s, 0.9), duration(X.units, down.gb, s, 0.6)]))}<p class="muted small">${esc(X.tableNote(num(down.gb)))}</p></section>
      <section class="block"><div class="block__head"><h2>${esc(X.helpT)}</h2></div><ol class="steps steps--text">${X.help.map(([h, t], i) => `<li><span class="steps__n">${i + 1}</span><span class="steps__t"><b>${esc(h)}.</b> ${esc(t)}</span></li>`).join("")}</ol></section>
      <section class="block"><div class="block__head"><h2>${esc(X.patchT)}</h2></div>${table(esc, X.pth, down.patches.map((p) => [p.v, date(p.date), p.ps5 ? `${num(p.ps5)} GB` : "–", p.xbox ? `${num(p.xbox)} GB` : "–"]))}<p class="muted small">${esc(X.patchNote)}</p>${sources}</section>
      ${faqHtml(esc, X.faqT, downloadFaq(L, down))}`;
};

// ---------- bingo ----------
export const bingoApp = ({ L, bingo, esc, I, icons, url }) => {
  const X = JUGAR_T[L.code].bingo;
  const cells = { play: bingo.play.map((c) => c[L.code]), watch: bingo.watch.map((c) => c[L.code]) };
  const T = { cells, state: X.state, line: X.line, lines: X.lines, full: X.full, share: X.shareText, copied: X.copied, code: X.code };
  return `<div class="bg-app" data-bingo data-url="${esc(url)}">
        <div class="filter" role="group" aria-label="${esc(X.mode)}">${["play", "watch"].map((k, i) => `<button type="button" data-bg-m="${k}" aria-pressed="${!i}">${esc(X.modes[k])}</button>`).join("")}</div>
        <div class="bg-head"><p role="status"><b data-bg-n>${esc(X.state.replace("{n}", 0))}</b> <span class="bg-win" data-bg-w></span></p><small class="muted" data-bg-code>&nbsp;</small></div>
        <div class="bg-grid" role="group" aria-label="${esc(X.board)}" data-bg-grid>${cells.play.slice(0, 16).map((c) => `<button type="button" aria-pressed="false"><span>${esc(c)}</span></button>`).join("")}</div>
        <div class="dr-act"><button type="button" class="btn btn--primary" data-bg-new>${I(icons.spark)} ${esc(X.new)}</button><button type="button" class="btn btn--ghost" data-bg-share>${I(icons.share)} <span>${esc(X.share)}</span></button><button type="button" class="btn btn--ghost" data-bg-clear>${esc(X.clear)}</button></div>
        <p class="muted small">${esc(X.saved)}</p>
        <script type="application/json" data-bg-x>${JSON.stringify(T).replace(/</g, "\\u003c")}</script>
      </div>
      <section class="block"><div class="block__head"><h2>${esc(X.howT)}</h2></div><div class="prose gtext">${X.how.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>
      <section class="block"><div class="block__head"><h2>${esc(X.ideasT)}</h2></div><ol class="steps steps--text">${X.ideas.map(([h, t], i) => `<li><span class="steps__n">${i + 1}</span><span class="steps__t"><b>${esc(h)}.</b> ${esc(t)}</span></li>`).join("")}</ol></section>
      <section class="block"><div class="block__head"><h2>${esc(X.allT)}</h2></div>${["play", "watch"].map((k) => `<h3>${esc(X.modes[k])}</h3><ul class="bg-all">${cells[k].map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`).join("")}</section>
      ${faqHtml(esc, X.faqT, X.faq)}`;
};
