// Comprueba la web ya publicada como la vería un visitante. Lo ejecuta .github/workflows/vigilar.yml.
// Uso: node scripts/vigilar.mjs   (sale con error si algo no responde bien)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "site.config.json"), "utf8"));
const SITE = (process.env.SITE_URL || cfg.siteUrl).replace(/\/$/, "");
const errors = [];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Tres intentos: un corte de unos segundos no es una avería
const get = async (p) => {
  let why = "";
  for (let i = 0; i < 3; i++) {
    if (i) await wait(5000 * i);
    try {
      const res = await fetch(p.startsWith("http") ? p : SITE + p, { signal: AbortSignal.timeout(20000), headers: { "cache-control": "no-cache" } });
      const text = await res.text();
      if (res.ok) return text;
      why = `responde ${res.status}`;
    } catch (e) {
      why = e.name === "TimeoutError" ? "no responde" : e.message;
    }
  }
  errors.push(`${p}: ${why}`);
  return "";
};

const map = await get("/sitemap.xml");
const urls = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length < 40) errors.push(`sitemap.xml: solo tiene ${urls.length} páginas`);

const queue = [...urls];
const worker = async () => {
  for (let url = queue.shift(); url; url = queue.shift()) {
    const h = await get(url);
    if (h && (!/<h1[\s>]/.test(h) || !h.includes("</html>"))) errors.push(`${url}: llega incompleta`);
  }
};
await Promise.all(Array.from({ length: 6 }, worker));

const home = await get("/");
const assets = [...new Set([...home.matchAll(/(?:href|src)="(\/assets\/[^"]+\.(?:css|js)[^"]*)"/g)].map((m) => m[1]))];
if (home && assets.length < 2) errors.push("La portada no carga su CSS o su JS");
for (const a of assets) if ((await get(a)).length < 2000) errors.push(`${a}: está vacío o incompleto`);
for (const f of ["/search-es.json", "/search-en.json", "/version.json", "/manifest.webmanifest"]) {
  const t = await get(f);
  try { if (t) JSON.parse(t); } catch { errors.push(`${f}: JSON mal formado`); }
}
await get("/sw.js");
await get("/feed.xml");
if (cfg.adsense?.client && !(await get("/ads.txt")).includes(cfg.adsense.client.replace("ca-", ""))) errors.push("ads.txt no lleva el identificador de AdSense");

// La tarea diaria publica cada día; tres días sin nada nuevo apuntan a que se ha parado
const last = fs.readdirSync(path.join(ROOT, "content/briefs")).filter((f) => f.endsWith(".json")).sort().pop().slice(0, 10);
const days = Math.floor((Date.now() - new Date(last + "T00:00:00Z")) / 864e5);
const stale = days > 3;
if (stale) console.error(`✗ El último resumen es del ${last}, hace ${days} días: la tarea diaria puede haberse parado.`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `broken=${errors.length > 0}\nstale=${stale}\n`);

if (errors.length) console.error(`✗ ${errors.length} problema(s) en ${SITE}:\n` + [...new Set(errors)].slice(0, 30).map((e) => "  - " + e).join("\n"));
else console.log(`✓ ${SITE} funciona: ${urls.length} páginas y sus archivos responden bien.`);
if (errors.length || stale) process.exitCode = 1;
