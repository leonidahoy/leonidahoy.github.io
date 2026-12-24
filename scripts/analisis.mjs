// Análisis propios a partir de los datos con licencia (vehículos y precios). Los usa scripts/build.mjs.
// Se calculan al construir la web: si cambian los datos, cambian las cifras y los textos.
import { TOOLS_T } from "./tools.mjs";
import { priceTools } from "./extras.mjs";

const T = {
  es: {
    route: {
      h: "Por dónde empezar a descubrir modelos",
      intro: (n, seen, tot) => `Para el 100 % hay que descubrir 200 modelos base, así que conviene elegir bien la zona. Hemos ordenado los lugares del mapa para ver el mayor número de vehículos distintos con el menor número de paradas. Con estas ${n} se cubren ${seen} de los ${tot} que tienen zona conocida.`,
      head: ["Parada", "Vehículos nuevos", "Total acumulado"],
      note: "Cada parada cuenta solo lo que no se ha visto en las anteriores. La lista incluye variantes especiales, que no siempre suman como modelo base. El orden busca variedad, no la distancia más corta, y un vehículo puede tardar en aparecer.",
    },
    where: {
      h: "Dónde buscar cada tipo",
      intro: "Las zonas en las que se han visto más modelos distintos de cada clase, con el número de modelos entre paréntesis.",
      head: ["Tipo", "Mejores zonas"],
    },
    cost: {
      h: "Cuánto cuesta matricular cada tipo",
      intro: (cheap, cm, dear, dm) => `La mitad de los modelos cuesta menos que el precio central de su fila, y la otra mitad, más. ${cheap} es lo más barato de matricular (precio central: ${cm}) y ${dear}, lo más caro (${dm}).`,
      head: ["Tipo", "Modelos con precio", "Más barato", "Precio central", "Más caro"],
      note: (a, b) => `Calculado con los ${a} vehículos de la lista que tienen precio, de ${b}. Solo salen los tipos con al menos 10.`,
    },
    slack: {
      intro: (free, all) => `El 100 % no pide encontrarlo todo. De estos ${all} apartados, ${free} dejan margen. Ordenados de menos a más margen:`,
      head: ["Qué", "Hay", "Pide el 100 %", "Puedes saltarte"], none: "Ninguno",
      note: "Son las mismas cifras de «Mi 100 %», según las guías. El menú del juego es el que manda.",
    },
    price: {
      h: "Qué dicen los precios",
      groups: (n, eur, usd) => `De los ${n} países con precio en PlayStation Store, ${eur} pagan en euros y ${usd} en dólares. En los de dólares, lo que te cobren al final depende del cambio de tu banco ese día.`,
      gapH: "Dónde cambia más entre PS5 y Xbox",
      gap: (n, same) => `Hay ${n} países con precio en las dos tiendas. En ${same} la edición estándar cuesta casi lo mismo (menos de 1 € de diferencia). En estos, elegir tienda sí se nota:`,
      head: ["País", "PS5", "Xbox", "Más barato en"], by: (s, d) => `${s} (unos ${d} menos)`,
      ultH: "Cuánto más se paga por la Ultimate",
      ult: (lo, hi) => `La Ultimate cuesta entre un ${lo} % y un ${hi} % más que la estándar, según el país. En España y en el resto de la zona euro son 20 € más.`,
      note: "Comparamos con el cambio aproximado que trae el archivo de datos. Los precios de las dos tiendas se leyeron en fechas distintas, así que una diferencia pequeña puede deberse al cambio de moneda.",
    },
  },
  en: {
    route: {
      h: "Where to start discovering models",
      intro: (n, seen, tot) => `100% completion needs 200 base models discovered, so it pays to pick the right area. We've ordered the places on the map to see as many different vehicles as possible in the fewest stops. These ${n} cover ${seen} of the ${tot} with a known location.`,
      head: ["Stop", "New vehicles", "Running total"],
      note: "Each stop only counts what you haven't seen at the earlier ones. The list includes special variants, which don't always count as a base model. The order goes for variety, not the shortest drive, and a vehicle can take a while to show up.",
    },
    where: {
      h: "Where to look for each type",
      intro: "The areas where the most different models of each class have been seen, with the number of models in brackets.",
      head: ["Type", "Best areas"],
    },
    cost: {
      h: "What each type costs to register",
      intro: (cheap, cm, dear, dm) => `Half the models cost less than the middle price in their row and half cost more. The cheapest type to register is ${cheap} (middle price: ${cm}) and the most expensive is ${dear} (${dm}).`,
      head: ["Type", "Models with a price", "Cheapest", "Middle price", "Most expensive"],
      note: (a, b) => `Worked out from the ${a} vehicles on the list that have a price, out of ${b}. Only types with at least 10 are shown.`,
    },
    slack: {
      intro: (free, all) => `100% doesn't ask you to find everything. Of these ${all} categories, ${free} leave some slack. From least to most:`,
      head: ["What", "Total", "Needed for 100%", "You can skip"], none: "None",
      note: "These are the same figures as in \"My 100%\", according to guides. The in-game menu has the final say.",
    },
    price: {
      h: "What the prices tell us",
      groups: (n, eur, usd) => `Of the ${n} countries with a PlayStation Store price, ${eur} pay in euros and ${usd} in US dollars. Outside the US, what you're finally charged in dollars depends on your bank's rate that day.`,
      gapH: "Where PS5 and Xbox differ most",
      gap: (n, same) => `${n} countries have a price on both stores. In ${same} of them the standard edition costs almost the same (a gap of less than €1). In these, the store you choose does matter:`,
      head: ["Country", "PS5", "Xbox", "Cheaper on"], by: (s, d) => `${s} (about ${d} less)`,
      ultH: "How much more the Ultimate costs",
      ult: (lo, hi) => `The Ultimate costs between ${lo}% and ${hi}% more than the standard edition, depending on the country. In the US it's $20 more.`,
      note: "We compare using the approximate exchange rates in the data file. The two stores were read on different dates, so a small gap may just be currency movement.",
    },
  },
};

const median = (list) => {
  const a = [...list].sort((x, y) => x - y), m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};
const zonesOf = (v) => [...new Set((v.where || "").split(",").map((x) => x.trim()).filter(Boolean))];
const table = (esc, label, head, rows, num = []) => {
  const n = (i) => (num.includes(i) ? ' class="n"' : "");
  return `<div class="gtable" tabindex="0" role="region" aria-label="${esc(label)}"><table><thead><tr>${head.map((h, i) => `<th scope="col"${n(i)}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c, i) => `<td${n(i + 1)}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
};
const block = (esc, h, inner) => `<section class="block"><div class="block__head"><h2>${esc(h)}</h2></div>${inner}</section>`;
const p = (esc, t, cls = "") => `<p${cls ? ` class="${cls}"` : ""}>${esc(t)}</p>`;

export const vehicleInsights = ({ L, vehicles, esc }) => {
  const X = T[L.code], cls = TOOLS_T[L.code].veh.cls;
  const nf = (n) => new Intl.NumberFormat(L.intl, { useGrouping: "always", maximumFractionDigits: 0 }).format(n);
  const money = (n) => (L.code === "es" ? `${nf(n)} $` : `$${nf(n)}`);
  const items = vehicles.items, types = Object.keys(cls);

  // Paradas: en cada paso, la zona con más vehículos que aún no han salido
  const zones = new Map();
  for (const v of items) for (const z of zonesOf(v)) zones.set(z, [...(zones.get(z) || []), v.id]);
  const located = items.filter((v) => zonesOf(v).length).length;
  const seen = new Set(), stops = [];
  while (stops.length < 8) {
    const [z, fresh] = [...zones].map(([k, ids]) => [k, ids.filter((id) => !seen.has(id))]).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))[0] || [];
    if (!fresh?.length) break;
    fresh.forEach((id) => seen.add(id));
    stops.push([z, nf(fresh.length), nf(seen.size)]);
  }

  const where = types.map((c) => {
    const count = {};
    for (const v of items) if (v.cls === c) for (const z of zonesOf(v)) count[z] = (count[z] || 0) + 1;
    const top = Object.entries(count).filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 3);
    return top.length ? [cls[c], top.map(([z, n]) => `${z} (${n})`).join(", ")] : null;
  }).filter(Boolean);

  const priced = items.filter((v) => v.price);
  const cost = types.map((c) => {
    const list = priced.filter((v) => v.cls === c).map((v) => v.price);
    return list.length >= 10 ? { c, n: list.length, min: Math.min(...list), mid: median(list), max: Math.max(...list) } : null;
  }).filter(Boolean).sort((a, b) => a.mid - b.mid);

  let out = "";
  if (stops.length) out += block(esc, X.route.h, p(esc, X.route.intro(stops.length, nf(seen.size), nf(located))) + table(esc, X.route.h, X.route.head, stops, [1, 2]) + p(esc, X.route.note, "muted small"));
  if (where.length) out += block(esc, X.where.h, p(esc, X.where.intro) + table(esc, X.where.h, X.where.head, where));
  if (cost.length > 1) {
    const a = cost[0], b = cost[cost.length - 1];
    out += block(esc, X.cost.h, p(esc, X.cost.intro(`«${cls[a.c]}»`, money(a.mid), `«${cls[b.c]}»`, money(b.mid)).replace(/[«»]/g, (q) => (L.code === "es" ? q : '"')))
      + table(esc, X.cost.h, X.cost.head, cost.map((r) => [cls[r.c], nf(r.n), money(r.min), money(r.mid), money(r.max)]), [1, 2, 3, 4]) + p(esc, X.cost.note(nf(priced.length), nf(items.length)), "muted small"));
  }
  return out;
};

export const priceInsights = ({ L, prices, esc }) => {
  const X = T[L.code].price;
  const { money, ref } = priceTools(L, prices);
  const ps = prices.items.filter((c) => c.ps5);
  const cur = (k) => ps.filter((c) => c.ps5.cur === k).length;
  const both = prices.items.filter((c) => c.ps5 && c.xbox).map((c) => ({ c, d: c.ps5.stdEur - c.xbox.stdEur }));
  const gaps = both.filter((x) => Math.abs(x.d) >= 1).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
  const show = (o) => money(o.std, o.cur);
  const extra = ps.map((c) => Math.round((c.ps5.ult / c.ps5.std - 1) * 100));
  return block(esc, X.h,
    p(esc, X.groups(ps.length, cur("EUR"), cur("USD")))
    + (gaps.length ? `<h3>${esc(X.gapH)}</h3>` + p(esc, X.gap(both.length, both.length - gaps.length)) + table(esc, X.gapH, X.head, gaps.slice(0, 6).map(({ c, d }) => [c[L.code], show(c.ps5), show(c.xbox), X.by(d > 0 ? "Xbox" : "PS5", ref(Math.abs(d)))])) : "")
    + `<h3>${esc(X.ultH)}</h3>` + p(esc, X.ult(Math.min(...extra), Math.max(...extra))) + p(esc, X.note, "muted small"));
};

// Margen de cada apartado del 100 %: cuántos hay, cuántos hacen falta y cuántos se pueden dejar
export const slackTable = ({ L, title, prog, esc }) => {
  const X = T[L.code].slack;
  const nf = (n) => new Intl.NumberFormat(L.intl, { useGrouping: "always" }).format(n);
  const groups = prog.groups.filter((g) => !g.extra && g.items.some((it) => ["escaneos", "saltos", "animales"].includes(it.id)));
  const rows = groups.flatMap((g) => g.items).filter((it) => it.max >= 5).map((it) => ({ t: it.t[L.code], max: it.max, goal: it.goal || it.max }))
    .sort((a, b) => (a.max - a.goal) / a.max - (b.max - b.goal) / b.max);
  return block(esc, title, p(esc, X.intro(rows.filter((r) => r.goal < r.max).length, rows.length))
    + table(esc, title, X.head, rows.map((r) => [r.t, nf(r.max), nf(r.goal), r.goal < r.max ? `${nf(r.max - r.goal)} (${Math.round((1 - r.goal / r.max) * 100)}${L.code === "es" ? " " : ""}%)` : X.none]), [1, 2, 3]) + p(esc, X.note, "muted small"));
};
