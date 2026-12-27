// «Qué hay en cada lugar»: explorador de barrios, pueblos e islas en la página del mapa. Lo usa scripts/build.mjs.
// No hay que rellenar fichas a mano: cruza los vehículos (content/vehiculos.json), los secretos
// (content/descubrimientos.json) y las tablas de talleres, gimnasios y garajes de las guías.
import { TOOLS_T } from "./tools.mjs";
import { creditLine } from "./extras.mjs";

// Condado de cada lugar, según el mapa que publica PowerPyx. Lo que no conste ahí sale en «Sin condado claro».
// Ambrosia: las guías no coinciden (Kelly o Leonard); se avisa en la nota.
const COUNTY = {
  "vice-dale": ["Balsero", "Hamlet", "Peacock Bay", "Southside", "VC International Airport", "Port Vice City", "Vice Beach", "Little Cuba", "Bayside", "Stockyard", "Gloriana Key", "Downtown", "Salton", "Rockridge", "Ocean Beach", "Dalton Island", "La Perle", "Crosstown", "Tequesta", "Catalan Key", "Washington Beach", "Decor District"],
  mariana: ["Capri", "Watson Bay", "Key Lento", "Grassrivers"],
  kelly: ["Port Gellhorn", "Gellhorn International Raceway", "Ambrosia"],
  leonard: ["Waning Sands", "Belville", "Lake Leonida"],
  lummox: ["Mount Kalaga", "Millport"],
};
// Nombres generales: no son un lugar concreto y sus servicios van en el condado
const WIDE = { "Vice-Dale County": "vice-dale", "Vice City": "vice-dale", "Mariana County": "mariana", "Leonida Keys": "mariana", "Kelly County": "kelly", "Leonard County": "leonard", "Lummox County": "lummox" };
const SAME = { "Mt. Kalaga National Park": "Mount Kalaga" };
const ORDER = ["vice-dale", "mariana", "kelly", "leonard", "lummox", "other"];

export const PLACES_T = {
  es: {
    h: "Qué hay en cada lugar", lead: (n) => `${n} barrios, pueblos e islas, con lo que se ha encontrado en cada uno: vehículos, talleres, gimnasios, garajes y secretos. Marca los que ya conoces.`,
    search: "Buscar un lugar o un vehículo", ph: "Hamlet, Balsero, taller…", need: "Qué buscas", any: "Todo",
    kinds: { shop: "Taller", gym: "Gimnasio", garage: "Garaje en venta", find: "Secreto", only: "Vehículo exclusivo" },
    hide: "Ocultar los visitados", count: "{n} de {t} visitados", none: "No hay ningún lugar con esa búsqueda.", been: "Ya he estado", vehicles: (n) => (n === 1 ? "1 vehículo" : `${n} vehículos`),
    types: "Lo que más se ve", only: "Solo se han visto aquí", more: (n) => `y ${n} más`, see: "Ver los vehículos de esta zona", finds: "Secretos",
    guide: { shop: "Talleres", gym: "Gimnasios", garage: "Garajes" }, elsewhere: "Repartidos por el condado",
    county: {
      "vice-dale": ["Condado de Vice-Dale", "El sureste: Vice City, sus playas y el aeropuerto. Aquí están todos los gimnasios de nuestra lista y la mayoría de los talleres, así que es la mejor base."],
      mariana: ["Condado de Mariana", "El sur: los Cayos y los humedales. Hay mucha agua, y parte de la zona solo se recorre bien en barco."],
      kelly: ["Condado de Kelly", "El noroeste: Port Gellhorn y su circuito. Buen sitio para motos de tierra y todoterrenos."],
      leonard: ["Condado de Leonard", "El noreste: pueblos, campo y el lago Leonida. Tiene uno de los garajes más baratos."],
      lummox: ["Condado de Lummox", "El norte: bosques y montaña. Hay pocos servicios, así que ve con el depósito lleno."],
      other: ["Sin condado claro", "No aparecen en el mapa por condados que hemos consultado."],
    },
    sumH: "Los cinco condados, en cifras", sumHead: ["Condado", "Vehículos vistos", "Solo allí", "Talleres", "Gimnasios", "Garajes"],
    sumNote: "Recuento propio con los datos de esta web. «Solo allí» son los vehículos que no se han visto en ningún otro condado, y los garajes, los que se venden. Son datos de la comunidad: que algo no salga no quiere decir que no exista.",
    noteA: "El condado de cada sitio es el del mapa de {p}. Con Ambrosia las guías no se ponen de acuerdo: unas la sitúan en Kelly y otras en Leonard.",
    credit: "Lugares y vehículos: datos de {a}, con licencia {b}. Los hemos agrupado y contado.",
    planH: "Cómo descubrir el mapa entero",
    plan: [
      "La niebla del mapa se quita al entrar en cada cuadrícula, y despejarla entera da un trofeo, «The Goodtime State». Lo normal es que pasando la historia quede bastante sin ver.",
      "## Primero, por carretera",
      "Haz un condado cada vez y aprovecha el viaje: mira arriba qué taller, gimnasio o secreto tiene cada pueblo y para allí. Así no cruzas el mapa dos veces.",
      "## Después, por aire",
      "GAMEX recomienda una avioneta de fumigar para lo que falte: carga más combustible y va más rápida que otras opciones. Avanza de sur a norte, y aterriza a cambiar de avión cuando el indicador de combustible se ponga amarillo.",
      "## Al final, en barco",
      "Las zonas de mar y de pantano no se despejan desde la carretera. Deja para el final un paseo en barco por los Cayos y Grassrivers.",
      "## Guarda a mano",
      "El autoguardado salta pocas veces en pleno vuelo. Guarda cada vez que aterrices.",
    ],
  },
  en: {
    h: "What's in each place", lead: (n) => `${n} neighborhoods, towns and islands, with what's been found in each: vehicles, shops, gyms, garages and secrets. Tick the ones you know.`,
    search: "Search a place or a vehicle", ph: "Hamlet, Balsero, shop…", need: "Looking for", any: "Everything",
    kinds: { shop: "Mod shop", gym: "Gym", garage: "Garage for sale", find: "Secret", only: "Exclusive vehicle" },
    hide: "Hide visited", count: "{n} of {t} visited", none: "No places match that search.", been: "I've been here", vehicles: (n) => (n === 1 ? "1 vehicle" : `${n} vehicles`),
    types: "Most common here", only: "Only seen here", more: (n) => `and ${n} more`, see: "See this area's vehicles", finds: "Secrets",
    guide: { shop: "Mod shops", gym: "Gyms", garage: "Garages" }, elsewhere: "Elsewhere in the county",
    county: {
      "vice-dale": ["Vice-Dale County", "The southeast: Vice City, its beaches and the airport. It has every gym on our list and most of the mod shops, so it makes the best base."],
      mariana: ["Mariana County", "The south: the Keys and the wetlands. There's a lot of water, and part of the area is best explored by boat."],
      kelly: ["Kelly County", "The northwest: Port Gellhorn and its raceway. A good spot for dirt bikes and off-roaders."],
      leonard: ["Leonard County", "The northeast: towns, countryside and Lake Leonida. It has one of the cheapest garages."],
      lummox: ["Lummox County", "The north: forests and mountains. Services are scarce, so go with a full tank."],
      other: ["No clear county", "They don't appear on the county map we checked."],
    },
    sumH: "The five counties in numbers", sumHead: ["County", "Vehicles seen", "Only there", "Mod shops", "Gyms", "Garages"],
    sumNote: "Our own count using this site's data. \"Only there\" means vehicles not seen in any other county, and garages are the ones for sale. It's community data: something missing here may still exist.",
    noteA: "Each place's county comes from {p}'s map. Guides disagree on Ambrosia: some put it in Kelly and others in Leonard.",
    credit: "Places and vehicles: data from {a}, licensed under {b}. We've grouped and counted it.",
    planH: "How to uncover the whole map",
    plan: [
      "Map fog clears when you enter each grid square, and clearing all of it earns a trophy, \"The Goodtime State\". Playing through the story usually leaves plenty unseen.",
      "## First, by road",
      "Do one county at a time and make the trip count: check above which shop, gym or secret each town has and stop there. That way you don't cross the map twice.",
      "## Then, by air",
      "GAMEX recommends a crop duster for what's left: it carries more fuel and is faster than other options. Work from south to north, and land to switch planes when the fuel gauge turns yellow.",
      "## Last, by boat",
      "Sea and swamp areas don't clear from the road. Save a boat trip around the Keys and Grassrivers for the end.",
      "## Save manually",
      "Autosave rarely triggers mid-flight. Save every time you land.",
    ],
  },
};

const slug = (s) => "lugar-" + s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Junta todo lo que se sabe de cada lugar
const collect = ({ vehicles, finds, guides }) => {
  const places = new Map(), wide = {};
  const at = (n) => { if (!places.has(n)) places.set(n, { name: n, id: slug(n), v: [], shop: [], gym: [], garage: [], finds: [] }); return places.get(n); };
  const zonesOf = (v) => [...new Set((v.where || "").split(",").map((x) => x.trim()).filter(Boolean).map((x) => SAME[x] || x))];
  for (const v of vehicles.items) for (const z of zonesOf(v)) if (!WIDE[z]) at(z).v.push(v);
  for (const p of places.values()) {
    p.county = ORDER.find((c) => COUNTY[c]?.includes(p.name)) || "other";
    p.only = p.v.filter((v) => zonesOf(v).length === 1);
    p.finds = finds.items.filter((f) => ["easter", "secret", "reference", "tip"].includes(f.cat) && new RegExp(`(^|[^\\p{L}])${esRe(p.name)}($|[^\\p{L}])`, "u").test(`${f.title.en} ${f.text.en}`));
  }
  // Tablas de las guías: primera columna, nombre; la columna de la zona es la que se llama «Area» en inglés
  for (const [kind, id, title] of [["shop", "talleres", "Which shop customizes which car"], ["gym", "gimnasio", "All 9 gyms and their price"], ["garage", "garajes", "The 8 garages for sale"]]) {
    const t = guides.find((g) => g.id === id)?.sections.find((s) => s.type === "table" && s.title.en === title);
    const a = t?.head.en.indexOf("Area") ?? -1;
    if (a < 0) { console.warn(`⚠ scripts/lugares.mjs: no encuentro la tabla «${title}» de la guía «${id}»; el mapa sale sin ella. Si le has cambiado el título, cámbialo también aquí`); continue; }
    const info = t.head.en.findIndex((h, i) => i > 0 && i !== a);
    for (const r of t.rows) {
      const area = r[a].en || r[a], row = { name: r[0].en || r[0], info: r[info] };
      const p = area.split(",").map((x) => places.get(x.trim())).find(Boolean);
      const w = area.split(",").map((x) => WIDE[x.trim()]).find(Boolean);
      if (p) p[kind].push(row);
      else if (w) ((wide[w] ||= {})[kind] ||= []).push(row);
      else console.warn(`⚠ scripts/lugares.mjs: no sé dónde está «${row.name}» (${area}) y no sale en el mapa`);
    }
  }
  return { places: [...places.values()].filter((p) => p.v.length > 2 || p.shop.length || p.gym.length || p.garage.length || p.finds.length), wide, zonesOf };
};

export const placesApp = ({ L, vehicles, finds, guides, esc, u, hrefs, map }) => {
  const c = L.code, X = PLACES_T[c], cls = TOOLS_T[c].veh.cls;
  const { places, wide, zonesOf } = collect({ vehicles, finds, guides });
  const tr = (x) => (typeof x === "string" ? x : x[c]);
  const services = (o) => ["shop", "gym", "garage"].filter((k) => o[k]?.length).map((k) => `<p><b><a href="${u(hrefs[k])}">${esc(X.guide[k])}</a>:</b> ${o[k].map((s) => `${esc(s.name)}: ${esc(tr(s.info).replace(/^\p{Lu}(?=\p{Ll})/u, (x) => x.toLowerCase()))}`).join("; ")}</p>`).join("");
  const card = (p) => {
    const count = {};
    for (const v of p.v) count[v.cls] = (count[v.cls] || 0) + 1;
    const top = Object.entries(count).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 3);
    const kinds = ["shop", "gym", "garage"].filter((k) => p[k].length).concat(p.finds.length ? ["find"] : [], p.only.length ? ["only"] : []);
    const chips = kinds.filter((k) => k !== "only").map((k) => `<i>${esc(X.kinds[k])}</i>`).join("");
    const names = p.only.map((v) => v.name).sort((a, b) => a.localeCompare(b));
    return `<li class="lg" data-lg="${p.id}" data-k="${kinds.join(" ")}" data-s="${esc([...new Set([...p.v.map((v) => v.name), ...["shop", "gym", "garage"].flatMap((k) => p[k].map((s) => s.name))])].join(" "))}"><details id="${p.id}"><summary><span class="lg__t"><b>${esc(p.name)}</b><small>${esc(X.vehicles(p.v.length))}</small></span><span class="lg__c">${chips}</span></summary><div class="lg__b">${services(p)}${top.length ? `<p><b>${esc(X.types)}:</b> ${top.map(([k, n]) => `${esc(cls[k])} (${n})`).join(", ")}</p>` : ""}${names.length ? `<p><b>${esc(X.only)}:</b> ${esc(names.slice(0, 8).join(", "))}${names.length > 8 ? ` ${esc(X.more(names.length - 8))}` : ""}</p>` : ""}${p.finds.length ? `<p><b>${esc(X.finds)}:</b> ${p.finds.map((f) => `<a href="${u(hrefs.finds)}#${esc(f.id)}">${esc(f.title[c])}</a>`).join(" · ")}</p>` : ""}${p.v.length ? `<a class="lg__v" href="${u(hrefs.vehicles)}?q=${encodeURIComponent(`"${p.name.replace("Mount ", "")}"`)}" rel="nofollow">${esc(X.see)} →</a>` : ""}</div></details><button type="button" class="lg__ck" data-lg-ck aria-pressed="false" aria-label="${esc(`${X.been}: ${p.name}`)}" hidden><span aria-hidden="true">✓</span></button></li>`;
  };
  const groups = ORDER.map((k) => [k, places.filter((p) => p.county === k).sort((a, b) => a.name.localeCompare(b.name))]).filter(([, l]) => l.length);
  const countyOf = (z) => WIDE[z] || ORDER.find((k) => COUNTY[k]?.includes(z)) || "other";
  const seen = vehicles.items.map((v) => new Set(zonesOf(v).map(countyOf))).filter((s) => s.size);
  const rows = groups.filter(([k]) => k !== "other").map(([k, l]) => {
    const n = (s) => l.reduce((a, p) => a + p[s].length, 0) + (wide[k]?.[s]?.length || 0);
    return [X.county[k][0].replace(/^Condado de | County$/, ""), seen.filter((s) => s.has(k)).length, seen.filter((s) => s.has(k) && s.size === 1).length, n("shop"), n("gym"), n("garage")];
  });
  return `<section class="block" aria-labelledby="places"><div class="block__head"><h2 id="places">${esc(X.h)}</h2></div><p>${esc(X.lead(places.length))}</p>
  <div class="lg-app" data-places data-count="${esc(X.count)}">
    <div class="vh-bar" data-lg-bar hidden><div class="vh-sel"><label>${esc(X.search)}<input type="search" data-lg-q placeholder="${esc(X.ph)}" autocomplete="off"></label><label>${esc(X.need)}<select data-lg-k autocomplete="off"><option value="">${esc(X.any)}</option>${Object.entries(X.kinds).map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join("")}</select></label></div>
    <div class="lg-st"><p data-lg-n role="status"></p><button type="button" class="found-bar__hide" data-lg-hide aria-pressed="false">${esc(X.hide)}</button></div></div>
    ${groups.map(([k, l]) => `<div class="lg-g" data-lg-g><h3>${esc(X.county[k][0])}</h3><p class="muted">${esc(X.county[k][1])}</p><ul class="lg-l">${l.map(card).join("")}</ul>${wide[k] ? `<div class="lg-w"><p class="small muted">${esc(X.elsewhere)}:</p>${services(wide[k])}</div>` : ""}</div>`).join("")}
    <p data-lg-none hidden>${esc(X.none)}</p>
  </div>
  <p class="muted small lg-note">${esc(X.noteA).replace("{p}", `<a href="${esc(map.url)}" rel="noopener" target="_blank">${esc(map.name)}</a>`)} ${creditLine(esc, X.credit, vehicles.source)}</p></section>
  <section class="block" aria-labelledby="counties"><div class="block__head"><h2 id="counties">${esc(X.sumH)}</h2></div><div class="gtable lg-tb" tabindex="0" role="region" aria-label="${esc(X.sumH)}"><table><thead><tr>${X.sumHead.map((h, i) => `<th scope="col"${i ? ' class="n"' : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((x) => `<td class="n">${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="muted small">${esc(X.sumNote)}</p></section>
  <section class="block" aria-labelledby="uncover"><div class="block__head"><h2 id="uncover">${esc(X.planH)}</h2></div><div class="prose gtext">${X.plan.map((t) => (t.startsWith("## ") ? `<h3>${esc(t.slice(3))}</h3>` : `<p>${esc(t)}</p>`)).join("")}</div></section>`;
};
