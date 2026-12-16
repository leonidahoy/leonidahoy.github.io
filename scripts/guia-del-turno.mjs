// Dice qué guía toca mejorar hoy (mantenimiento por turnos de la tarea diaria).
// Uso: node scripts/guia-del-turno.mjs
// Elige la guía con `updated` más antiguo; si empatan, la primera de content/guias.json.
// Los cambios por noticias del día en otra guía no cuentan como turno.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const guides = JSON.parse(fs.readFileSync(path.join(ROOT, "content/guias.json"), "utf8")).guides;
const sorted = guides
  .map((g, i) => ({ id: g.id, updated: g.updated, i }))
  .sort((a, b) => a.updated.localeCompare(b.updated) || a.i - b.i);
const turno = sorted[0];
console.log(`Guía del turno: ${turno.id} (updated ${turno.updated})`);
console.log("Cola: " + sorted.map((g) => `${g.id} ${g.updated}`).join(" · "));
