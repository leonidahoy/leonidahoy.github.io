// Precios por país y retos para jugar. Las usa scripts/build.mjs.
// Comparten assets/tools.js y assets/tools.css con el resto de herramientas.

export const EXTRA_T = {
  es: {
    price: {
      title: (n) => `Precio de GTA 6 en PS5 y Xbox: compara ${n} países`, h1: "Precio de GTA 6 por país", eyebrow: "Comparador",
      desc: (n) => `Cuánto cuesta GTA 6 en España, México, Argentina, Colombia y otros países: ${n} en total, con la edición estándar y la Ultimate para PS5 y Xbox.`,
      lead: "El precio de las tiendas oficiales de PlayStation y Xbox, en la moneda de cada país.",
      tile: (n) => `España, México, Argentina y ${n - 3} más`, tileCta: "Comparar",
      pick: "Elige tu país", std: "Estándar", ult: "Ultimate", edition: "Edición", ps5: "PS5", xbox: "Xbox", country: "País",
      none: "Sin datos", approx: "aprox.", all: "Todos los precios", sort: "Ordenar", sorts: { name: "Por país", low: "Más barato primero", high: "Más caro primero" },
      caption: "Precio de GTA 6 en cada país, en PS5 y Xbox",
      noteT: "Antes de comprar",
      notes: (ps, xb) => [
        `Son precios sin ofertas, leídos en PlayStation Store el ${ps} y en la tienda de Xbox el ${xb}. Pueden haber cambiado: el que vale es el que ves al pagar.`,
        "Donde la tienda cobra en dólares, tu banco aplica su propio cambio. En algunos países, como Estados Unidos, los impuestos se suman al pagar.",
        "No te recomendamos cambiar la región de tu cuenta para ahorrar. Los códigos de PS5 van ligados a una región, y puede que la tienda no acepte tu forma de pago.",
      ],
      credit: "Datos: {a}, con licencia {b}. Los hemos agrupado por país.", faqT: "Preguntas frecuentes",
      faq: (x) => [
        ["¿Cuánto cuesta GTA 6 en España?", `En las tiendas oficiales, ${x.es.std} la edición estándar y ${x.es.ult} la Ultimate, tanto en PS5 como en Xbox.`],
        ["¿Cuánto cuesta GTA 6 en México?", `La edición estándar cuesta ${x.mx.std} en PS5 y ${x.mx.xstd} en Xbox. La Ultimate, ${x.mx.ult} y ${x.mx.xult}.`],
        ["¿Cuánto cuesta GTA 6 en Argentina, Colombia y Chile?", `En PlayStation Store los tres pagan en dólares: ${x.ar.std} la estándar. En Xbox se paga en moneda local: ${x.ar.xstd} en Argentina, ${x.co.xstd} en Colombia y ${x.cl.xstd} en Chile.`],
        ["¿En qué país es más barato GTA 6?", `De los que comparamos, en ${x.low.name}: ${x.low.std}, unos ${x.low.approx}. El más caro es ${x.high.name}, con ${x.high.std}, unos ${x.high.approx}.`],
      ],
    },
    dare: {
      title: "Retos para GTA 6: qué hacer cuando no sabes a qué jugar", h1: "Retos para GTA 6", eyebrow: "Para jugar hoy",
      desc: (n) => `${n} retos sin spoilers para GTA 6: conducir, explorar, vivir como un turista o ponerte a prueba. Uno distinto cada día y un botón para sacar otro al azar.`,
      lead: "¿Has encendido la consola y no sabes qué hacer? Aquí tienes un plan.",
      tile: "Uno nuevo cada día y otros al azar", cta: "Ver el de hoy",
      today: "El reto de hoy", random: "Reto al azar", another: "Sacar otro", back: "Volver al de hoy", done: "Lo he hecho", undone: "Hecho", share: "Compartir", copied: "Copiado",
      shareText: "Mi reto de hoy en GTA 6: {t}. ¿Te atreves?", cat: "Tipo", time: "Tiempo", any: "Cualquiera", mins: "{n} min", upTo: "Hasta {n} min",
      cats: { drive: "Conducir", explore: "Explorar", style: "Vivir el personaje", skill: "Ponerte a prueba" },
      count: "{n} de {t} retos hechos", all: "Todos los retos", none: "No hay ningún reto con esos filtros.",
      howT: "Cómo funciona",
      how: [
        "El reto del día es el mismo para todo el mundo y cambia a medianoche. Puedes pasárselo a un amigo y ver quién lo hace mejor.",
        "Con «Sacar otro» sale uno al azar de los que aún no has hecho. Usa los filtros si tienes poco rato o ganas de algo concreto.",
        "Los que marcas se guardan en este dispositivo, sin cuentas. Los hemos escrito nosotros: no son del juego ni dan trofeos, y ninguno cuenta nada de la historia.",
      ],
      saved: "Se guarda solo en este dispositivo.",
    },
    see: { prices: "Ver el precio en tu país", patches: "Ver los fallos abiertos", vehicles: "Buscar un vehículo", reals: "Ver coches reales" },
    toc: "En esta guía",
    mine: { h: "Tu partida", prog: "completado", tr: "trofeos", finds: "secretos", dares: "retos", today: "Reto de hoy:" },
    zone: { seen: (n) => `${n} vehículos vistos aquí`, finds: "Secretos de la zona", more: "Otros lugares del mapa", moreLead: "Barrios, pueblos e islas donde los jugadores han visto vehículos. Toca uno para saber cuáles.", credit: "Lugares y vehículos: datos de {a}, con licencia {b}." },
  },
  en: {
    price: {
      title: (n) => `GTA 6 price on PS5 and Xbox: compare ${n} countries`, h1: "GTA 6 price by country", eyebrow: "Comparison",
      desc: (n) => `How much GTA 6 costs in the US, UK, Canada, Australia and more: ${n} countries in total, with the standard and Ultimate editions for PS5 and Xbox.`,
      lead: "The price on the official PlayStation and Xbox stores, in each country's currency.",
      tile: (n) => `US, UK, Canada and ${n - 3} more`, tileCta: "Compare",
      pick: "Choose your country", std: "Standard", ult: "Ultimate", edition: "Edition", ps5: "PS5", xbox: "Xbox", country: "Country",
      none: "No data", approx: "approx.", all: "All prices", sort: "Sort", sorts: { name: "By country", low: "Cheapest first", high: "Priciest first" },
      caption: "GTA 6 price in each country, on PS5 and Xbox",
      noteT: "Before you buy",
      notes: (ps, xb) => [
        `These are prices without discounts, read on PlayStation Store on ${ps} and on the Xbox store on ${xb}. They may have changed: the one that counts is what you see at checkout.`,
        "Where the store charges in dollars, your bank applies its own rate. In some countries, like the United States, tax is added at checkout.",
        "We don't recommend changing your account's region to save money. PS5 codes are tied to a region, and the store may not accept your payment method.",
      ],
      credit: "Data: {a}, licensed under {b}. We've grouped it by country.", faqT: "Frequently asked questions",
      faq: (x) => [
        ["How much does GTA 6 cost in the US?", `On the official stores, ${x.us.std} for the standard edition and ${x.us.ult} for the Ultimate, plus tax, on both PS5 and Xbox.`],
        ["How much does GTA 6 cost in the UK?", `The standard edition is ${x.gb.std} and the Ultimate ${x.gb.ult} on PlayStation Store.`],
        ["How much does GTA 6 cost in Canada and Australia?", `On PlayStation Store, the standard edition is ${x.ca.std} in Canada and ${x.au.std} in Australia.`],
        ["Where is GTA 6 cheapest?", `Of the countries we compare, ${x.low.name}: ${x.low.std}, about ${x.low.approx}. The most expensive is ${x.high.name}, at ${x.high.std}, about ${x.high.approx}.`],
      ],
    },
    dare: {
      title: "GTA 6 challenges: what to do when you're out of ideas", h1: "GTA 6 challenges", eyebrow: "Something to play today",
      desc: (n) => `${n} spoiler-free challenges for GTA 6: driving, exploring, living like a tourist or testing yourself. A new one every day, plus a button to draw another at random.`,
      lead: "Turned on the console and don't know what to do? Here's a plan.",
      tile: "A new one every day, plus random picks", cta: "See today's",
      today: "Today's challenge", random: "Random challenge", another: "Draw another", back: "Back to today's", done: "I did it", undone: "Done", share: "Share", copied: "Copied",
      shareText: "My GTA 6 challenge today: {t}. Are you in?", cat: "Type", time: "Time", any: "Any", mins: "{n} min", upTo: "Up to {n} min",
      cats: { drive: "Driving", explore: "Exploring", style: "Role-play", skill: "Skill" },
      count: "{n} of {t} challenges done", all: "All challenges", none: "No challenges match those filters.",
      howT: "How it works",
      how: [
        "The daily challenge is the same for everyone and changes at midnight. Send it to a friend and see who does it better.",
        "\"Draw another\" picks one at random from those you haven't done. Use the filters if you're short on time or want something specific.",
        "The ones you tick are saved on this device, with no accounts. We wrote them ourselves: they aren't part of the game, don't give trophies and never reveal the story.",
      ],
      saved: "Saved only on this device.",
    },
    see: { prices: "See the price in your country", patches: "See the open bugs", vehicles: "Find a vehicle", reals: "See real cars" },
    toc: "In this guide",
    mine: { h: "Your game", prog: "complete", tr: "trophies", finds: "secrets", dares: "challenges", today: "Today's challenge:" },
    zone: { seen: (n) => `${n} vehicles seen here`, finds: "Secrets in this area", more: "Other places on the map", moreLead: "Neighborhoods, towns and islands where players have seen vehicles. Tap one to see which.", credit: "Places and vehicles: data from {a}, licensed under {b}." },
  },
};

const ID = /^[a-z0-9-]+$/;
const CATS = Object.keys(EXTRA_T.es.dare.cats);

// Comprueba los datos antes de publicar: un error aquí detiene la publicación.
export const checkExtras = (prices, dares) => {
  if (!prices.source?.url || !prices.source?.licenseUrl) throw new Error("content/precios.json: falta la fuente o su licencia (es obligatorio citarla)");
  const seen = new Set();
  for (const c of prices.items) {
    const bad = ["ps5", "xbox"].some((k) => c[k] && !(/^[A-Z]{3}$/.test(c[k].cur) && /^https:\/\//.test(c[k].url) && ["std", "ult", "stdEur", "ultEur"].every((f) => c[k][f] > 0)));
    if (!/^[A-Z]{2}$/.test(c.id || "") || seen.has(c.id) || !c.es || !c.en || !(c.ps5 || c.xbox) || bad) throw new Error(`content/precios.json: revisa «${c.id}»`);
    seen.add(c.id);
  }
  for (const id of ["ES", "MX", "AR", "CO", "CL", "US", "GB", "CA", "AU"]) if (!seen.has(id)) throw new Error(`content/precios.json: falta ${id}, que sale en las preguntas frecuentes`);
  const ids = new Set();
  for (const r of dares.items) {
    if (!ID.test(r.id || "") || ids.has(r.id) || !CATS.includes(r.cat) || ![15, 30, 60].includes(r.min) || !["t", "d"].every((k) => r[k]?.es && r[k]?.en)) throw new Error(`content/retos.json: revisa «${r.id}» (id único, cat ${CATS.join("|")}, min 15|30|60, t y d en es/en)`);
    ids.add(r.id);
  }
};

const link = (esc, href, t) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(t)}</a>`;
export const creditLine = (esc, tpl, S) => esc(tpl).replace("{a}", link(esc, S.url, S.name)).replace("{b}", link(esc, S.licenseUrl, S.license));

// ---------- precios ----------
export const priceTools = (L, prices) => {
  const money = (n, cur) => new Intl.NumberFormat(L.intl, { style: "currency", currency: cur, currencyDisplay: cur === "USD" && L.code === "es" ? "code" : "symbol", useGrouping: "always", minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n).replace(/\u00a0/g, " ");
  // En inglés la referencia es el dólar, con el mismo cambio que trae el archivo
  const us = prices.items.find((c) => c.id === "US").ps5;
  const ref = (eur) => (L.code === "es" ? new Intl.NumberFormat(L.intl, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }) : new Intl.NumberFormat(L.intl, { style: "currency", currency: "USD", maximumFractionDigits: 0 })).format(L.code === "es" ? eur : (eur * us.std) / us.stdEur);
  const same = (cur) => cur === (L.code === "es" ? "EUR" : "USD");
  return { money, ref, same };
};
export const priceFacts = (L, prices) => {
  const { money, ref } = priceTools(L, prices);
  const out = {};
  for (const c of prices.items) out[c.id.toLowerCase()] = { std: c.ps5 && money(c.ps5.std, c.ps5.cur), ult: c.ps5 && money(c.ps5.ult, c.ps5.cur), xstd: c.xbox && money(c.xbox.std, c.xbox.cur), xult: c.xbox && money(c.xbox.ult, c.xbox.cur) };
  const list = prices.items.filter((c) => c.ps5).sort((a, b) => a.ps5.stdEur - b.ps5.stdEur);
  const end = (c) => ({ name: c[L.code], std: money(c.ps5.std, c.ps5.cur), approx: ref(c.ps5.stdEur) });
  return { ...out, low: end(list[0]), high: end(list[list.length - 1]) };
};
export const pricesApp = ({ L, prices, esc, date }) => {
  const X = EXTRA_T[L.code].price;
  const { money, ref, same } = priceTools(L, prices);
  const items = [...prices.items].sort((a, b) => a[L.code].localeCompare(b[L.code], L.code));
  const def = L.code === "es" ? "ES" : "US";
  const val = (p, k) => (p ? `<b>${esc(money(p[k], p.cur))}</b>${same(p.cur) ? "" : ` <small>${esc(X.approx)} ${esc(ref(p[`${k}Eur`]))}</small>`}` : `<span class="muted">${esc(X.none)}</span>`);
  const cell = (p) => `<td><span class="pr-std">${val(p, "std")}</span><span class="pr-ult">${val(p, "ult")}</span></td>`;
  const best = (c, k) => Math.min(...[c.ps5, c.xbox].filter(Boolean).map((p) => p[k]));
  const d = items.find((c) => c.id === def);
  const box = (k) => `<div class="pr-box"><h3>${esc(X[k])}</h3><dl><div><dt>${esc(X.std)}</dt><dd data-pr-v="${k}-std">${val(d[k], "std")}</dd></div><div><dt>${esc(X.ult)}</dt><dd data-pr-v="${k}-ult">${val(d[k], "ult")}</dd></div></dl></div>`;
  const read = (k) => date(items.map((c) => c[k]?.read).filter(Boolean).sort().pop());
  return `<div class="pr-app" data-prices data-def="${def}">
        <div class="vh-bar"><label for="pr-c">${esc(X.pick)}</label><select id="pr-c" data-pr-c autocomplete="off">${items.map((c) => `<option value="${c.id}"${c.id === def ? " selected" : ""}>${esc(c[L.code])}</option>`).join("")}</select></div>
        <h2 class="sr-only">${esc(X.h1)}</h2><div class="pr-mine" role="status">${box("ps5")}${box("xbox")}</div>
        <h2>${esc(X.all)}</h2>
        <div class="pr-ctl"><div class="filter" role="group" aria-label="${esc(X.edition)}"><button type="button" data-pr-e="std" aria-pressed="true">${esc(X.std)}</button><button type="button" data-pr-e="ult" aria-pressed="false">${esc(X.ult)}</button></div><label>${esc(X.sort)} <select data-pr-s autocomplete="off">${Object.entries(X.sorts).map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join("")}</select></label></div>
        <table class="pr-t"><caption class="sr-only">${esc(X.caption)}</caption><thead><tr><th scope="col">${esc(X.country)}</th><th scope="col">${esc(X.ps5)}</th><th scope="col">${esc(X.xbox)}</th></tr></thead>
        <tbody>${items.map((c) => `<tr data-id="${c.id}" data-std="${best(c, "stdEur")}" data-ult="${best(c, "ultEur")}"><th scope="row">${esc(c[L.code])}</th>${cell(c.ps5)}${cell(c.xbox)}</tr>`).join("")}</tbody></table>
      </div>
      <section class="block"><div class="block__head"><h2>${esc(X.noteT)}</h2></div><div class="prose gtext">${X.notes(read("ps5"), read("xbox")).map((p) => `<p>${esc(p)}</p>`).join("")}<p>${creditLine(esc, X.credit, prices.source)}</p></div></section>`;
};

// ---------- retos ----------
export const daresApp = ({ L, dares, esc, I, icons, url }) => {
  const X = EXTRA_T[L.code].dare;
  const mins = (n) => X.mins.replace("{n}", n);
  const tags = (r) => `<span>${esc(X.cats[r.cat])}</span><span>${esc(mins(r.min))}</span>`;
  const first = dares.items[0];
  const T = { today: X.today, random: X.random, done: X.done, undone: X.undone, copied: X.copied, share: X.shareText, count: X.count };
  return `<div class="dr-app" data-dares data-url="${esc(url)}">
        <section class="dr-card" aria-live="polite"><p class="dr-card__k" data-dr-k>${esc(X.today)}</p><h2 data-dr-t>${esc(first.t[L.code])}</h2><p data-dr-d>${esc(first.d[L.code])}</p><p class="dr-tags" data-dr-g>${tags(first)}</p>
          <div class="dr-act"><button type="button" class="btn btn--primary" data-dr-next>${I(icons.spark)} ${esc(X.another)}</button><button type="button" class="btn btn--ghost" data-dr-ok aria-pressed="false">${I(icons.check)} <span>${esc(X.done)}</span></button><button type="button" class="btn btn--ghost" data-dr-share>${I(icons.share)} <span>${esc(X.share)}</span></button><button type="button" class="btn btn--ghost" data-dr-back hidden>${esc(X.back)}</button></div></section>
        <div class="vh-bar"><div class="vh-sel"><label>${esc(X.cat)}<select data-dr-c autocomplete="off"><option value="">${esc(X.any)}</option>${CATS.map((c) => `<option value="${c}">${esc(X.cats[c])}</option>`).join("")}</select></label><label>${esc(X.time)}<select data-dr-m autocomplete="off"><option value="">${esc(X.any)}</option>${[15, 30].map((n) => `<option value="${n}">${esc(X.upTo.replace("{n}", n))}</option>`).join("")}</select></label></div></div>
        <h2>${esc(X.all)}</h2>
        <p class="dr-n"><b data-dr-n>${esc(X.count.replace("{n}", 0).replace("{t}", dares.items.length))}</b> <small class="muted">${esc(X.saved)}</small></p>
        <ul class="dr-list" data-dr-list>${dares.items.map((r) => `<li class="dr" id="${esc(r.id)}" data-c="${r.cat}" data-m="${r.min}"><button type="button" class="tr__ck" data-dr-ck aria-pressed="false" aria-label="${esc(X.done)}: ${esc(r.t[L.code])}">${icons.check}</button><div><h3>${esc(r.t[L.code])}</h3><p>${esc(r.d[L.code])}</p><p class="dr-tags">${tags(r)}</p></div></li>`).join("")}</ul>
        <p class="muted" data-dr-none hidden>${esc(X.none)}</p>
        <script type="application/json" data-dr-x>${JSON.stringify(T).replace(/</g, "\\u003c")}</script>
      </div>
      <section class="block"><div class="block__head"><h2>${esc(X.howT)}</h2></div><div class="prose gtext">${X.how.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>`;
};
