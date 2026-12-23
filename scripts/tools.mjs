// Herramientas para jugar: «Mi 100 %» y lista de trofeos. Las usa scripts/build.mjs.
// Su JS y su CSS (assets/tools.js y assets/tools.css) solo se cargan en estas páginas.

import { realName } from "./reales.mjs";

export const TOOLS_T = {
  es: {
    veh: {
      title: "Vehículos de GTA 6: lista de coches, motos y barcos con su modelo real", h1: "Vehículos de GTA 6", eyebrow: "Buscador",
      desc: (n) => `Busca entre ${n} vehículos de GTA 6 por nombre, marca o coche real en el que se inspiran. Con el precio de matricularlos y las zonas donde aparecen.`,
      lead: "Escribe un coche del juego o uno real, como Ferrari o Mustang, y encuentra su equivalente en Leónida.",
      tile: (n) => `${n} coches, motos, barcos y más, con su modelo real`,
      label: "Buscar vehículo, marca, coche real o zona", ph: "Ej.: Ferrari, Pegassi, Vice Beach", all: "Todos", type: "Tipo de vehículo",
      cls: { sport: "Deportivos", muscle: "Muscle y lujo", sedan: "Turismos", suv: "SUV", offroad: "Todoterrenos y pickups", moto: "Motos", bike: "Bicis", work: "Furgonetas y camiones", police: "Emergencias", boat: "Barcos", air: "Aviones y helicópteros", other: "Otros" },
      sort: "Ordenar", sorts: { name: "Por nombre", low: "Más baratos primero", high: "Más caros primero" },
      count: "{n} vehículos", one: "1 vehículo", none: "No hay ningún vehículo con esa búsqueda. Prueba con otra palabra o quita el filtro.",
      real: "Se inspira en", where: "Zonas", price: "Matricularlo", single: "Según una sola fuente",
      noteT: "De dónde salen estos datos",
      note: "Son datos de la comunidad, no oficiales. El precio es lo que cuesta matricular el vehículo en el juego y las zonas son donde se ha visto, así que puede aparecer en otras. Cuando falta un dato es porque aún no está comprobado.",
      credit: "Datos: {a}, con licencia {b}. Los hemos filtrado, agrupado y ordenado.", faqT: "Preguntas frecuentes",
      faq: (n) => [["¿Cuántos vehículos hay en GTA 6?", `En esta lista hay ${n}, contando variantes especiales de un mismo modelo. Para el 100 % del juego hay que descubrir 200 modelos base.`], ["¿Los coches de GTA 6 son reales?", "No. El juego usa marcas inventadas, pero muchos diseños recuerdan a coches reales. El parecido lo señalan los jugadores: Rockstar no lo confirma."]],
    },
    kinds: "requisitos completos", of: "de", hideDone: "Ocultar lo completado", next: "¿Qué hago ahora?", nextNone: "No te queda nada pendiente. ¡Enhorabuena!",
    nextLead: "Te falta poco para:", nextStart: "Puedes empezar por:", nextLeft: "te faltan {n}", nextGo: "Ver en la lista",
    trophies: "Trofeos y logros", trophiesSub: "Márcalos uno a uno en la lista de los 55",
    move: "Pasar a otro dispositivo", moveText: "Copia un enlace con tu progreso y ábrelo en el otro móvil u ordenador, o en la app instalada. También sirve de copia de seguridad.",
    copy: "Copiar enlace", copied: "Enlace copiado", copyFail: "No se ha podido copiar. Copia el enlace a mano:",
    paste: "¿Ya tienes un enlace? Pégalo aquí", load: "Cargar", bad: "Ese enlace no contiene un progreso válido.",
    ask: "Este enlace trae un progreso guardado: {p} requisitos empezados, {t} trofeos y {f} secretos. Si lo cargas, sustituye al de este dispositivo.",
    use: "Cargar este progreso", no: "No, gracias", loaded: "Progreso cargado",
    share: "Compartir", shareText: "Llevo {n} de {t} trofeos en GTA 6. ¿Y tú?",
    trTitle: "Lista de los 55 trofeos", trLead: "Marca los que ya tienes: se guardan en este dispositivo. Los 28 ocultos salen tapados para no destriparte nada.",
    got: "conseguidos", all: "Todos", pending: "Pendientes", hidden: "Oculto", hiddenName: "Trofeo oculto", reveal: "Ver qué pide", revealAll: "Mostrar los ocultos", miss: "Se puede perder", none: "No queda ninguno con este filtro.", mark: "Marcar como conseguido",
    tiers: { platinum: "Platino", gold: "Oro", silver: "Plata", bronze: "Bronce" },
    cats: { general: "Todo el juego", story: "Historia", activities: "Actividades", crime: "Golpes y policía", collect: "Explorar y coleccionar", money: "Dinero", secret: "Situaciones especiales" },
    trNote: "Los nombres son los del juego en inglés. Los requisitos están contrastados en varias guías; en Xbox son los mismos, como logros.",
  },
  en: {
    veh: {
      title: "GTA 6 vehicles: list of cars, bikes and boats with their real-life models", h1: "GTA 6 vehicles", eyebrow: "Finder",
      desc: (n) => `Search ${n} GTA 6 vehicles by name, maker or the real car they're based on. With registration prices and the areas where they show up.`,
      lead: "Type a car from the game or a real one, like Ferrari or Mustang, and find its match in Leonida.",
      tile: (n) => `${n} cars, bikes, boats and more, with their real models`,
      label: "Search by vehicle, maker, real car or area", ph: "E.g. Ferrari, Pegassi, Vice Beach", all: "All", type: "Vehicle type",
      cls: { sport: "Sports", muscle: "Muscle and luxury", sedan: "Sedans", suv: "SUVs", offroad: "Off-road and pickups", moto: "Motorcycles", bike: "Bicycles", work: "Vans and trucks", police: "Emergency", boat: "Boats", air: "Planes and helicopters", other: "Other" },
      sort: "Sort", sorts: { name: "By name", low: "Cheapest first", high: "Priciest first" },
      count: "{n} vehicles", one: "1 vehicle", none: "No vehicles match that search. Try another word or clear the filter.",
      real: "Based on", where: "Areas", price: "Registration", single: "From a single source",
      noteT: "Where this data comes from",
      note: "This is community data, not official. The price is what it costs to register the vehicle in the game, and the areas are where it has been seen, so it may show up elsewhere. When something is missing, it hasn't been checked yet.",
      credit: "Data: {a}, licensed under {b}. We've filtered, grouped and sorted it.", faqT: "Frequently asked questions",
      faq: (n) => [["How many vehicles are in GTA 6?", `This list has ${n}, counting special variants of the same model. The game's 100% needs you to discover 200 base models.`], ["Are the cars in GTA 6 real?", "No. The game uses made-up brands, but many designs resemble real cars. Players point out the likeness: Rockstar doesn't confirm it."]],
    },
    kinds: "requirements complete", of: "of", hideDone: "Hide completed", next: "What should I do next?", nextNone: "Nothing left to do. Congratulations!",
    nextLead: "You're close to:", nextStart: "You could start with:", nextLeft: "{n} to go", nextGo: "See in the list",
    trophies: "Trophies and achievements", trophiesSub: "Tick them off one by one in the list of 55",
    move: "Move to another device", moveText: "Copy a link with your progress and open it on your other phone or computer, or in the installed app. It works as a backup too.",
    copy: "Copy link", copied: "Link copied", copyFail: "Couldn't copy it. Copy the link by hand:",
    paste: "Already have a link? Paste it here", load: "Load", bad: "That link doesn't contain valid progress.",
    ask: "This link carries saved progress: {p} requirements started, {t} trophies and {f} secrets. Loading it replaces what's on this device.",
    use: "Load this progress", no: "No, thanks", loaded: "Progress loaded",
    share: "Share", shareText: "I have {n} of {t} trophies in GTA 6. How about you?",
    trTitle: "List of all 55 trophies", trLead: "Tick the ones you have: they're saved on this device. The 28 hidden ones are covered so nothing gets spoiled.",
    got: "earned", all: "All", pending: "To do", hidden: "Hidden", hiddenName: "Hidden trophy", reveal: "See what it takes", revealAll: "Show hidden ones", miss: "Missable", none: "Nothing left with this filter.", mark: "Mark as earned",
    tiers: { platinum: "Platinum", gold: "Gold", silver: "Silver", bronze: "Bronze" },
    cats: { general: "Whole game", story: "Story", activities: "Activities", crime: "Jobs and police", collect: "Explore and collect", money: "Money", secret: "Special situations" },
    trNote: "Requirements are cross-checked across several guides. On Xbox they're the same, as achievements.",
  },
};

const TIERS = ["platinum", "gold", "silver", "bronze"];
const ID = /^[a-z0-9-]+$/;
const both = (x) => x?.es && x?.en;

// Comprueba los datos antes de publicar: un error aquí detiene la publicación.
export const checkTools = (prog, trophies, vehicles) => {
  if (!vehicles.source?.url || !vehicles.source?.licenseUrl) throw new Error("content/vehiculos.json: falta la fuente o su licencia (es obligatorio citarla)");
  const vids = new Set();
  for (const v of vehicles.items) {
    if (!ID.test(v.id || "") || vids.has(v.id) || !v.name || !TOOLS_T.es.veh.cls[v.cls] || (v.price !== undefined && !(v.price > 0))) throw new Error(`content/vehiculos.json: revisa «${v.id}»`);
    vids.add(v.id);
  }
  const ids = new Set();
  for (const g of prog.groups) {
    if (!ID.test(g.id || "") || !both(g.t)) throw new Error(`content/progreso.json: revisa el grupo «${g.id}»`);
    for (const it of g.items) {
      const count = it.kind === "count";
      if (!ID.test(it.id || "") || ids.has(it.id) || !["check", "count"].includes(it.kind) || (count && !(Number.isInteger(it.max) && it.max > 0)) || (it.goal && it.goal > it.max) || !both(it.t) || !both(it.d))
        throw new Error(`content/progreso.json: revisa «${it.id}» (id único, kind check|count, max entero, goal ≤ max, t y d en es/en)`);
      ids.add(it.id);
    }
  }
  const tids = new Set();
  for (const t of trophies.items) {
    if (!ID.test(t.id || "") || tids.has(t.id) || !t.name || !TIERS.includes(t.tier) || !TOOLS_T.es.cats[t.cat] || !both(t.t)) throw new Error(`content/trofeos.json: revisa «${t.id}» (id único, name, tier, cat y t en es/en)`);
    tids.add(t.id);
  }
};

const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

export const progressApp = ({ L, T, prog, trophies, finds, esc, u, I, icons, linkOf, trophiesUrl, shareUrl }) => {
  const X = TOOLS_T[L.code];
  const nf = (n) => new Intl.NumberFormat(L.intl, { useGrouping: "always" }).format(n);
  const row = (it, extra) => {
    const goal = it.goal || it.max || 1;
    const lk = linkOf(it.link);
    const unit = it.money ? " $" : "";
    const big = it.money || goal >= 50;
    const step = it.step || 1;
    const btn = (n, label, txt) => `<button type="button" class="pg__btn${txt.length > 1 ? " pg__btn--wide" : ""}" data-pg-step="${n}" aria-label="${esc(label)}: ${esc(it.t[L.code])}">${txt}</button>`;
    return `<li class="pg" id="pg-${esc(it.id)}" data-pg="${esc(it.id)}" data-kind="${it.kind}" data-max="${it.money ? 999999999 : it.max || 1}" data-goal="${goal}"${extra ? " data-extra" : ""}>
        <span class="pg__ic" aria-hidden="true">${icons.g[it.ic] || icons.g.map}</span>
        <div class="pg__body">
          <div class="pg__top"><h3>${esc(it.t[L.code])}</h3>${lk ? `<a class="pg__guide" href="${u(lk)}">${esc(T.guide)}</a>` : ""}</div>
          <p class="pg__d">${esc(it.d[L.code])}</p>
          ${
            it.kind === "check"
              ? `<button type="button" class="pg__check" data-pg-check aria-pressed="false" data-on="${esc(T.done)}" data-off="${esc(T.todo)}">${I(icons.ui.check)}<span>${esc(T.todo)}</span></button>`
              : `<div class="pg__ctl">${btn(-step, T.minus, "−")}<label class="pg__val${it.money ? " pg__val--money" : ""}"><input type="number" inputmode="numeric" min="0" value="0" data-pg-input aria-label="${esc(T.edit)}: ${esc(it.t[L.code])}"><span>/ ${nf(goal)}${unit}${it.goal ? ` (${nf(it.max)})` : ""}</span></label>${btn(step, T.plus, "+")}${big && !it.money ? btn(10, "+10", "+10") : ""}</div>
          <div class="pg__bar"><span style="width:0%"></span></div>`
          }
        </div>
      </li>`;
  };
  const n = prog.groups.filter((g) => !g.extra).reduce((t, g) => t + g.items.length, 0);
  const texts = { nextNone: X.nextNone, nextLead: X.nextLead, nextStart: X.nextStart, nextLeft: X.nextLeft };
  return `${importBox(L, esc)}
      <div class="progress-app" data-progress-app data-ask="${esc(T.resetAsk)}">
        <div class="pg-total"><div class="score-ring pg-total__ring" style="--p:0"><b data-pg-total>0</b><small>%</small></div><div><h2>${esc(T.total)}</h2><p class="pg-total__n"><b data-pg-done>0</b> ${esc(X.of)} ${n} ${esc(X.kinds)}</p><p class="muted small">${I(icons.bookmark)} ${esc(T.saved)}</p></div></div>
        <div class="pg-tools"><button type="button" class="btn btn--primary" data-pg-next>${I(icons.ui.spark)} ${esc(X.next)}</button><button type="button" class="btn btn--ghost" data-pg-hide aria-pressed="false">${esc(X.hideDone)}</button></div>
        <div class="pg-next" data-pg-nextbox role="status" hidden><p data-pg-nextlead></p><b data-pg-nextname></b><small data-pg-nextleft></small><a href="#" data-pg-nextgo>${esc(X.nextGo)}</a></div>
        <a class="pg-finds" href="${u(trophiesUrl)}" data-pg-trophies="${esc(trophies.items.map((t) => t.id).join(" "))}"><span class="pg__ic" aria-hidden="true">${icons.g.trophy}</span><span class="pg-finds__t"><b>${esc(X.trophies)}</b><small>${esc(X.trophiesSub)}</small></span><span class="pg-finds__n"><b data-pg-trophies-n>0</b> / ${trophies.items.length}</span></a>
        <a class="pg-finds" href="${u(L.paths.finds)}" data-pg-finds="${esc(finds.join(" "))}"><span class="pg__ic" aria-hidden="true">${icons.find.easter}</span><span class="pg-finds__t"><b>${esc(T.findsTitle)}</b><small>${esc(T.findsSub)}</small></span><span class="pg-finds__n"><b data-pg-finds-n>0</b> / ${finds.length}</span></a>
        ${prog.groups
          .map((g) => `<section class="pg-group" data-pg-group><h2>${esc(g.t[L.code])}${g.extra ? "" : ` <small><span data-pg-gn>0</span>/${g.items.length}</small>`}</h2><ul class="pg-list">${g.items.map((it) => row(it, g.extra)).join("")}</ul></section>`)
          .join("")}
        <details class="pg-move"><summary>${esc(X.move)}</summary><div><p>${esc(X.moveText)}</p><button type="button" class="btn btn--primary" data-pg-copy data-url="${esc(shareUrl)}" data-done="${esc(X.copied)}" data-fail="${esc(X.copyFail)}">${esc(X.copy)}</button><p class="pg-move__msg" data-pg-copymsg role="status" hidden></p><input type="text" readonly data-pg-link aria-label="${esc(X.copy)}" hidden><form data-pg-paste><label for="pg-code">${esc(X.paste)}</label><div><input id="pg-code" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit" class="btn btn--ghost">${esc(X.load)}</button></div></form></div></details>
        <button type="button" class="btn btn--ghost pg-reset" data-pg-reset>${esc(T.reset)}</button>
        <script type="application/json" data-pg-t>${json(texts)}</script>
      </div>`;
};

const importBox = (L, esc) => {
  const X = TOOLS_T[L.code];
  return `<div class="pg-import" data-pg-import data-ask="${esc(X.ask)}" data-bad="${esc(X.bad)}" data-ok="${esc(X.loaded)}" role="status" hidden><p></p><div><button type="button" class="btn btn--primary" data-pg-yes>${esc(X.use)}</button><button type="button" class="btn btn--ghost" data-pg-no>${esc(X.no)}</button></div></div>`;
};

export const trophiesApp = ({ L, trophies, esc, I, icons, url, sources }) => {
  const X = TOOLS_T[L.code];
  let h = 0;
  const cup = icons.g.trophy;
  const item = (t) => {
    const name = t.hidden ? `${X.hiddenName} ${++h}` : t.name;
    const tags = `<span class="tr__tier">${esc(X.tiers[t.tier])}</span><span>${esc(X.cats[t.cat])}</span>${t.miss ? `<span class="tr__miss">${esc(X.miss)}</span>` : ""}`;
    const text = t.hidden
      ? `<h3>${esc(name)}</h3><details><summary>${esc(X.reveal)}</summary><p><b lang="en">${esc(t.name)}</b>. ${esc(t.t[L.code])}</p></details>`
      : `<h3 lang="en">${esc(name)}</h3><p>${esc(t.t[L.code])}</p>`;
    return `<li class="tr tr--${t.tier}" id="t-${esc(t.id)}" data-tr="${esc(t.id)}" data-tier="${t.tier}"${t.hidden ? " data-hid" : ""}><button type="button" class="tr__ck" data-tr-ck aria-pressed="false" aria-label="${esc(X.mark)}: ${esc(name)}">${icons.ui.check}</button><div class="tr__b">${text}<p class="tr__tags">${tags}</p></div><span class="tr__cup" aria-hidden="true">${cup}</span></li>`;
  };
  const fb = (k, t, on) => `<button type="button" data-tr-f="${k}" aria-pressed="${on}">${esc(t)}</button>`;
  return `<section class="block" id="trofeos"><div class="block__head"><h2>${esc(X.trTitle)}</h2></div><p>${esc(X.trLead)}</p>
      <div class="tr-app" data-trophies data-share="${esc(X.shareText)}" data-url="${esc(url)}">
        <div class="tr-bar"><p><b data-tr-n>0</b> / ${trophies.items.length} ${esc(X.got)}</p><button type="button" class="btn btn--ghost" data-tr-share data-done="${esc(X.copied)}">${I(icons.share)} <span>${esc(X.share)}</span></button><div class="pg__bar"><span data-tr-fill style="width:0%"></span></div></div>
        <div class="filter" role="group">${fb("all", X.all, true)}${fb("todo", X.pending, false)}${TIERS.slice(1).map((t) => fb(t, X.tiers[t], false)).join("")}</div>
        <label class="tr-hid"><input type="checkbox" data-tr-hid> ${esc(X.revealAll)}</label>
        <ul class="tr-list">${trophies.items.map(item).join("")}</ul>
        <p class="muted small" data-tr-none hidden>${esc(X.none)}</p>
      </div>
      <p class="muted small">${esc(X.trNote)}</p>${sources}</section>`;
};

export const vehiclesApp = ({ L, vehicles, esc }) => {
  const X = TOOLS_T[L.code].veh;
  const nf = (n) => new Intl.NumberFormat(L.intl, { useGrouping: "always" }).format(n);
  const money = (n) => (L.code === "es" ? `${nf(n)} $` : `$${nf(n)}`);
  const real = (v) => realName(L.code, v);
  const used = Object.keys(X.cls).filter((c) => vehicles.items.some((v) => v.cls === c));
  const row = (v) => {
    const facts = [[X.real, real(v)], [X.where, v.where]].filter(([, t]) => t).map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join("");
    return `<li class="vh" id="${esc(v.id)}" data-c="${v.cls}"${v.price ? ` data-p="${v.price}"` : ""}><div class="vh__top"><h3>${esc(v.name)}</h3>${v.price ? `<p class="vh__p"><span class="sr-only">${esc(X.price)}: </span>${money(v.price)}</p>` : ""}</div><p class="vh__c">${esc([X.cls[v.cls], v.maker].filter(Boolean).join(" · "))}</p>${facts ? `<dl>${facts}</dl>` : ""}${v.single ? `<p class="vh__s">${esc(X.single)}</p>` : ""}</li>`;
  };
  const S = vehicles.source;
  const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
  return `<div class="vh-app" data-vehicles data-count="${esc(X.count)}" data-one="${esc(X.one)}">
        <div class="vh-bar"><label for="vh-q">${esc(X.label)}</label><input id="vh-q" type="search" placeholder="${esc(X.ph)}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" data-vh-q>
        <div class="vh-sel"><label>${esc(X.type)}<select data-vh-c><option value="">${esc(X.all)}</option>${used.map((c) => `<option value="${c}">${esc(X.cls[c])}</option>`).join("")}</select></label><label>${esc(X.sort)}<select data-vh-s>${Object.entries(X.sorts).map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join("")}</select></label></div></div>
        <h2 class="sr-only">${esc(X.h1)}</h2><p class="vh-n" role="status" data-vh-n>${esc(X.count.replace("{n}", vehicles.items.length))}</p>
        <ul class="vh-list" data-vh-list>${vehicles.items.map(row).join("")}</ul>
        <p class="muted" data-vh-none hidden>${esc(X.none)}</p>
      </div>
      <section class="block"><div class="block__head"><h2>${esc(X.noteT)}</h2></div><p>${esc(X.note)}</p><p>${esc(X.credit).replace("{a}", link(S.url, S.name)).replace("{b}", link(S.licenseUrl, S.license))}</p></section>`;
};
