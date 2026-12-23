// Actualiza content/precios.json con los datos abiertos de Leonida Bay (licencia CC BY 4.0).
// Uso: node scripts/update-precios.mjs
// La licencia obliga a citarla: el crédito sale en la página de precios y no se debe quitar.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const URL_DATOS = "https://leonidabay.com/datos/precios.json";
const EDICIONES = { estandar: "std", ultimate: "ult" };
const TIENDAS = { ps5: /^https:\/\/store\.playstation\.com\//, xbox: /^https:\/\/www\.xbox\.com\// };

const res = await fetch(URL_DATOS);
if (!res.ok) throw new Error(`${URL_DATOS}: respuesta ${res.status}`);
const d = await res.json();
if (!/creativecommons\.org\/licenses\/by\/4\.0/.test(d.licencia || "")) throw new Error(`La licencia ha cambiado («${d.licencia}»): no se actualiza nada hasta revisarla.`);

const clean = (s) => String(s || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
const countries = new Map();
for (const f of d.filas) {
  const ed = EDICIONES[f.edicion];
  if (!ed || !TIENDAS[f.plataforma]) throw new Error(`Fila con edición o plataforma nueva: ${JSON.stringify(f)}`);
  if (!TIENDAS[f.plataforma].test(f.fuente)) throw new Error(`Fuente inesperada en ${f.codigo_pais}: ${f.fuente}`);
  if (!countries.has(f.codigo_pais)) countries.set(f.codigo_pais, { id: f.codigo_pais, es: clean(f.pais_es), en: clean(f.pais_en) });
  const c = countries.get(f.codigo_pais);
  const p = (c[f.plataforma] ||= { cur: f.moneda, url: f.fuente, read: f.fecha_lectura });
  p[ed] = Number(f.precio);
  p[`${ed}Eur`] = Number(f.euros_aprox);
}
const items = [...countries.values()].sort((a, b) => a.es.localeCompare(b.es, "es"));
if (items.length < 40) throw new Error(`Solo han llegado ${items.length} países: parece un archivo incompleto y no se guarda.`);

const out = { updated: d.actualizado, source: { name: "Leonida Bay", url: "https://leonidabay.com/en/open-data", license: "CC BY 4.0", licenseUrl: d.licencia } };
const head = JSON.stringify(out, null, 1).slice(0, -2);
fs.writeFileSync(path.join(ROOT, "content/precios.json"), `${head},\n "items": [\n${items.map((i) => "  " + JSON.stringify(i)).join(",\n")}\n ]\n}\n`);
console.log(`✓ content/precios.json: ${items.length} países (datos del ${d.actualizado}). Ahora ejecuta: node scripts/build.mjs`);
