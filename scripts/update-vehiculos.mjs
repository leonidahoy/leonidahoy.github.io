// Actualiza content/vehiculos.json con los datos abiertos de Leonida Bay (licencia CC BY 4.0).
// Uso: node scripts/update-vehiculos.mjs
// La licencia obliga a citarla: el crédito sale en la página de vehículos y no se debe quitar.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const URL_DATOS = "https://leonidabay.com/datos/vehiculos.json";
// Clases del original → grupos de la web
const CLASES = {
  "Deportivos y superdeportivos": "sport",
  "Muscle y lujo personal": "muscle", "Muscle cars americanos": "muscle",
  "Berlinas y familiares": "sedan", Berlinas: "sedan", Compactos: "sedan",
  SUV: "suv",
  "Pickups y todoterreno": "offroad", "Todoterrenos y pickups": "offroad",
  Motos: "moto", "Bicicletas y movilidad": "bike",
  Furgonetas: "work", Camiones: "work", "Industriales, obras y servicio público": "work", "Servicio y transporte": "work",
  "Emergencias, rescate y gobierno": "police",
  Barcos: "boat", "Vehículos acuáticos": "boat",
  "Aviones y dirigibles": "air", Helicópteros: "air", Aeronaves: "air",
  Trenes: "other", Remolques: "other",
};

const res = await fetch(URL_DATOS);
if (!res.ok) throw new Error(`${URL_DATOS}: respuesta ${res.status}`);
const d = await res.json();
if (!/creativecommons\.org\/licenses\/by\/4\.0/.test(d.licencia || "")) throw new Error(`La licencia ha cambiado («${d.licencia}»): no se actualiza nada hasta revisarla.`);

const clean = (s) => String(s || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
const items = d.filas
  .filter((f) => f.estado === "juego" || f.estado === "unafuente") // solo lo que está en el juego publicado
  .map((f) => {
    const cls = CLASES[f.clase_es];
    if (!cls) throw new Error(`Clase nueva sin asignar: «${f.clase_es}» (${f.slug})`);
    const real = { es: clean(f.modelo_real_es), en: clean(f.modelo_real_en) };
    return {
      id: f.slug, name: clean(f.nombre_es), cls,
      ...(f.fabricante ? { maker: clean(f.fabricante) } : {}),
      ...(real.es ? { real: real.es === real.en ? real.es : real } : {}),
      ...(Number(f.precio_registro_dolares_juego) > 0 ? { price: Number(f.precio_registro_dolares_juego) } : {}),
      ...(f.donde_aparece ? { where: clean(f.donde_aparece) } : {}),
      ...(f.estado === "unafuente" ? { single: true } : {}),
    };
  })
  .sort((a, b) => a.name.replace(/^\W?\d+ /, "").localeCompare(b.name.replace(/^\W?\d+ /, ""), "es"));

const out = { updated: d.actualizado, source: { name: "Leonida Bay", url: "https://leonidabay.com/en/open-data", license: "CC BY 4.0", licenseUrl: d.licencia }, items };
const head = JSON.stringify({ updated: out.updated, source: out.source }, null, 1).slice(0, -2);
fs.writeFileSync(path.join(ROOT, "content/vehiculos.json"), `${head},\n "items": [\n${items.map((i) => "  " + JSON.stringify(i)).join(",\n")}\n ]\n}\n`);
console.log(`✓ content/vehiculos.json: ${items.length} vehículos, datos del ${out.updated}.`);
