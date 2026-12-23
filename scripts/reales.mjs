// Coches reales y su equivalente en GTA 6, por marca. Sale de content/vehiculos.json: no hay que mantener otra lista.
import { creditLine } from "./extras.mjs";

export const REAL_T = {
  es: {
    title: "Coches reales en GTA 6: su equivalente, marca por marca", h1: "Coches reales en GTA 6", eyebrow: "Equivalencias",
    desc: (n, b) => `Qué Ferrari, Lamborghini, Ford o BMW hay en GTA 6 y cómo se llaman en el juego. ${n} vehículos de ${b} marcas reales, con su nombre en Leónida.`,
    lead: "GTA 6 no usa marcas de verdad, pero casi todos sus coches imitan a uno. Busca el tuyo por la marca real.",
    tile: "Cómo se llama tu coche en el juego", ph: "Ej.: Mustang, Ferrari, Yamaha", label: "Busca un coche o una moto real",
    jump: "Ir a una marca", count: "{n} modelos reales", one: "1 modelo real", none: "No hay ninguno con ese nombre. Prueba solo con la marca o solo con el modelo.",
    is: "En el juego", rest: "Otras marcas", noteT: "Cómo leer esta lista",
    notes: [
      "Son parecidos que han visto los jugadores, no datos oficiales. Rockstar mezcla rasgos de varios modelos, así que un mismo vehículo puede salir en dos marcas.",
      "Al tocar un nombre ves su ficha, con las zonas donde se ha visto y lo que cuesta matricularlo, si se sabe.",
      "Las marcas reales son de sus dueños y no tienen relación con esta web ni con el juego. Aquí solo sirven para comparar.",
    ],
    credit: "Datos: {a}, con licencia {b}. Los hemos agrupado por marca real.", faqT: "Preguntas frecuentes",
    q: (b) => `¿Qué ${b} hay en GTA 6?`, a: (b, l) => `Con ese nombre, ninguno. Los que se inspiran en ${b} son: ${l}.`,
    faq: ["¿Hay coches de marcas reales en GTA 6?", "No. El juego usa marcas inventadas, como Grotti, Pegassi o Vapid, con diseños que recuerdan a coches de verdad."],
  },
  en: {
    title: "Real cars in GTA 6: their in-game match, brand by brand", h1: "Real cars in GTA 6", eyebrow: "Lookalikes",
    desc: (n, b) => `Which Ferrari, Lamborghini, Ford or BMW models are in GTA 6 and what they're called in the game. ${n} vehicles from ${b} real brands, with their Leonida names.`,
    lead: "GTA 6 doesn't use real brands, but almost every car copies one. Find yours by its real maker.",
    tile: "What your car is called in the game", ph: "E.g. Mustang, Ferrari, Yamaha", label: "Search for a real car or bike",
    jump: "Jump to a brand", count: "{n} real models", one: "1 real model", none: "Nothing with that name. Try just the brand or just the model.",
    is: "In the game", rest: "Other brands", noteT: "How to read this list",
    notes: [
      "These are likenesses spotted by players, not official data. Rockstar mixes features from several models, so one vehicle can appear under two brands.",
      "Tap a name to see its entry, with the areas where it has been seen and what it costs to register, when known.",
      "Real brands belong to their owners and have no connection with this site or the game. They're here only for comparison.",
    ],
    credit: "Data: {a}, licensed under {b}. We've grouped it by real brand.", faqT: "Frequently asked questions",
    q: (b) => `Which ${b} cars are in GTA 6?`, a: (b, l) => `None by that name. The ones inspired by ${b} are: ${l}.`,
    faq: ["Are there real car brands in GTA 6?", "No. The game uses made-up brands, such as Grotti, Pegassi or Vapid, with designs that resemble real cars."],
  },
};

// Nombre que se muestra y, si hace falta, otras formas de escribirlo en los datos
const BRANDS = [
  ["Acura"], ["Alfa Romeo"], ["Aprilia"], ["Aston Martin"], ["Audi"], ["Bentley"], ["BMW"], ["Bugatti"], ["Buick"], ["Cadillac"], ["Chevrolet", "Chevrolet|Chevy|Corvette"], ["Chrysler"], ["Dodge"], ["Ducati"],
  ["Ferrari"], ["Fiat"], ["Ford"], ["Freightliner"], ["GMC"], ["Harley-Davidson", "Harley[- ]Davidson"], ["Honda"], ["Hummer"], ["Hyundai"], ["Indian"], ["Infiniti"], ["Jaguar"], ["Jeep"], ["Kawasaki"], ["Kenworth"], ["Kia"], ["Koenigsegg"], ["KTM"],
  ["Lamborghini"], ["Land Rover", "Land Rover|Range Rover"], ["Lexus"], ["Lincoln"], ["Lotus"], ["Maserati"], ["Mazda"], ["McLaren"], ["Mercedes-Benz", "Mercedes(?:-Benz|-AMG)?"], ["Mercury"], ["Mini"], ["Mitsubishi"], ["Nissan"], ["Oldsmobile"], ["Pagani"], ["Peterbilt"], ["Plymouth"], ["Polaris"], ["Pontiac"], ["Porsche"],
  ["Ram", "(?:Ram|RAM) \\d{4}"],
  ["Rolls-Royce"], ["Subaru"], ["Suzuki"], ["Tesla"], ["Toyota"], ["Volkswagen", "Volkswagen|VW"], ["Volvo"], ["Yamaha"],
].map(([name, re]) => ({ name, id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), re: new RegExp(`(?<![\\w-])(?:${re || name})(?![\\w])`) }));

// El modelo real en cada idioma. Los datos vienen casi todos en inglés: para el español se traducen las fórmulas que se repiten y las frases sueltas
const FRASES = [
  ["1956 Ford Fairlane Club Sedan; The yellow-on-white Stanier is inspired by the 1955 Oldsmobile 88 parked on Ocean Drive, Miami Beach.", "Ford Fairlane Club Sedan de 1956. El Stanier amarillo y blanco recuerda al Oldsmobile 88 de 1955 aparcado en Ocean Drive (Miami Beach)"],
  ["1984 GMC General with an Aerodynamic Sleeper Cab", "GMC General de 1984 con cabina dormitorio aerodinámica"],
  ["with some design cues from the", "con detalles del"],
  ["Beach Cruiser bike style, which was popular in the 1930s", "Bicicletas de paseo «beach cruiser», populares en los años 30"],
  ["Bobber variant of", "Versión bobber de"],
  [", in several variants (Splashback, Ultralite, and Primo)", ", en varias versiones (Splashback, Ultralite y Primo)"],
  [" in Monster Truck form", " convertida en monster truck"],
  ["Elliott Bay Design Group's Fisher Island Ferry (such as the Eagle, Pelican, Heron, and Flamingo ferries)", "Ferris de Fisher Island, de Elliott Bay Design Group (Eagle, Pelican, Heron y Flamingo)"],
  [", with lifted suspension", ", con suspensión elevada"],
  ["Generica mostly-naked chopper", "Chopper genérica"],
  ["Innovia APM 100 used by the Miami Metromover", "Innovia APM 100, el del Metromover de Miami"],
  ["International 4700 Delivery Truck Chassis", "Camión de reparto International 4700"],
  ["proposed 2015 Lotus Esprit", "proyecto de Lotus Esprit de 2015"],
  ["Late 80's Pontiac Bonneville", "Pontiac Bonneville de finales de los 80"],
  ["MCI Renaissance E series bus, Greyhound Lines", "Autobús MCI Renaissance serie E, de Greyhound"],
  ["Mitsubishi Eclipse (The Fast and the Furious)", "Mitsubishi Eclipse (el de «A todo gas»)"],
  ["second generation Porsche Panamera and the 991.2 Porsche 911", "Porsche Panamera (2.ª gen.) y Porsche 911 (991.2)"],
  ["Rat Rodded 1953–1956 Ford F-Series (pickup form), 1950s Ford F-Series", "Ford F-Series de 1953 a 1956 al estilo rat rod, Ford F-Series de los 50"],
  ["(formerly Hughes 300 and Schweizer 300)", "(antes Hughes 300 y Schweizer 300)"],
  ["(front)", "(por delante)"], ["(rear)", "(por detrás)"],
  ["Yale Forklift truck model (Yale GLP060VX)", "Carretilla elevadora Yale GLP060VX"],
  ["1980s International Harvester S-Series", "International Harvester S-Series de los 80"],
  ["Contender 24S boat", "Contender 24S"],
];
const ORD = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7 };
const gen = (w) => `${ORD[w.toLowerCase()] || parseInt(w, 10)}.ª gen.`;
const N = "(First|Second|Third|Fourth|Fifth|Sixth|Seventh|\\d+(?:st|nd|rd|th))[- ]gen(?:eration)?";
export const realName = (code, v) => {
  if (!v.real) return "";
  if (typeof v.real === "object") return v.real[code];
  if (code !== "es") return v.real;
  let t = v.real;
  for (const [a, b] of FRASES) t = t.replace(a, b);
  return t
    .replace(new RegExp(`\\(${N}\\)`, "gi"), (_, w) => `(${gen(w)})`) // Ford Ranger (2nd Gen)
    .replace(new RegExp(`${N} ([^,&(]*[^,&( ])`, "gi"), (_, w, m) => `${m} (${gen(w)})`) // 2nd generation Dodge Durango
    .replace(new RegExp(N, "gi"), (_, w) => gen(w))
    .replace(/ and /g, " y ");
};

// «Grotti Cheetah», pero sin repetir la marca cuando el nombre ya la lleva
const full = (v) => (v.maker && !v.name.startsWith(v.maker) ? `${v.maker} ${v.name}` : v.name);

export const realBrands = (code, vehicles) => {
  const rows = vehicles.items.filter((v) => v.real).map((v) => ({ v, real: realName(code, v) }));
  const all = BRANDS.map((b) => ({ ...b, items: rows.filter((r) => b.re.test(r.real)).sort((x, y) => x.real.localeCompare(y.real, code) || x.v.name.localeCompare(y.v.name, code)) }));
  const brands = all.filter((b) => b.items.length >= 3);
  const shown = new Set(brands.flatMap((b) => b.items.map((r) => r.v.id)));
  return { brands, rest: rows.filter((r) => !shown.has(r.v.id) && !["air", "boat", "bike"].includes(r.v.cls)), total: shown.size };
};

export const realFaq = (code, data) => {
  const X = REAL_T[code];
  const top = ["Ferrari", "Lamborghini", "BMW", "Porsche"].map((n) => data.brands.find((b) => b.name === n)).filter(Boolean);
  const names = (b) => new Intl.ListFormat(code, { type: "conjunction" }).format([...new Set(b.items.map((r) => full(r.v)))].slice(0, 12));
  return [X.faq, ...top.map((b) => [X.q(b.name), X.a(b.name, names(b))])];
};

export const realApp = ({ L, data, vehicles, esc, vehUrl }) => {
  const X = REAL_T[L.code];
  const row = ([real, vs]) => `<li class="rl"><span class="rl__r">${esc(real)}</span><span class="rl__gs"><span class="sr-only">${esc(X.is)}: </span>${vs.map((v) => `<a class="rl__g" href="${vehUrl}#${esc(v.id)}">${esc(full(v))}</a>`).join(" ")}</span></li>`;
  // Las versiones especiales de un mismo coche van juntas
  const byReal = (items) => [...items.reduce((m, r) => m.set(r.real, [...(m.get(r.real) || []), r.v]), new Map())];
  const group = (id, name, items) => `<section class="rl-b" id="${id}" data-rl-b><h2>${esc(name)} <small>${byReal(items).length}</small></h2><ul>${byReal(items).map(row).join("")}</ul></section>`;
  const n = [...data.brands.map((b) => b.items), data.rest].reduce((t, l) => t + byReal(l).length, 0);
  return `<div class="rl-app" data-reals data-count="${esc(X.count)}" data-one="${esc(X.one)}">
        <div class="vh-bar"><label for="rl-q">${esc(X.label)}</label><input id="rl-q" type="search" placeholder="${esc(X.ph)}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" data-rl-q></div>
        <nav class="rl-nav" aria-label="${esc(X.jump)}">${data.brands.map((b) => `<a href="#${b.id}">${esc(b.name)}</a>`).join("")}</nav>
        <p class="vh-n" role="status" data-rl-n>${esc(X.count.replace("{n}", n))}</p>
        ${data.brands.map((b) => group(b.id, b.name, b.items)).join("\n        ")}
        ${data.rest.length ? group("otras", X.rest, data.rest) : ""}
        <p class="muted" data-rl-none hidden>${esc(X.none)}</p>
      </div>
      <section class="block"><div class="block__head"><h2>${esc(X.noteT)}</h2></div><div class="prose gtext">${X.notes.map((p) => `<p>${esc(p)}</p>`).join("")}<p>${creditLine(esc, X.credit, vehicles.source)}</p></div></section>`;
};
