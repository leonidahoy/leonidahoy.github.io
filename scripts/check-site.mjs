// Último control antes de publicar: repasa la web ya construida en _site/.
// Uso: node scripts/build.mjs && node scripts/check-site.mjs   (sale con error si algo está roto y no se publica)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.resolve(ROOT, process.env.OUT_DIR || "_site");
const errors = [];
const E = (m) => errors.push(m);
const read = (f) => fs.readFileSync(path.join(OUT, f), "utf8");

const files = fs.readdirSync(OUT, { recursive: true }).map((f) => f.split(path.sep).join("/"));
const pages = files.filter((f) => f.endsWith(".html"));
const html = new Map(pages.map((f) => [f, read(f)]));
const ids = new Map([...html].map(([f, h]) => [f, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const urlOf = (f) => "/" + f.replace(/index\.html$/, "");
const home = html.get("index.html") || "";
const canonical = home.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || "";
if (!canonical) E("La portada no tiene dirección canónica.");
const SITE = canonical.replace(/\/$/, "");
const BASE = canonical ? new URL(canonical).pathname.replace(/\/$/, "") : "";

const titles = new Map();
const sitemap = new Set([...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
for (const [f, h] of html) {
  const here = urlOf(f);
  // Enlaces y archivos internos
  for (const m of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    let link = m[1].replace(/&amp;/g, "&");
    if (SITE && link.startsWith(SITE)) link = link.slice(SITE.length) || "/";
    else if (BASE && link.startsWith(BASE + "/")) link = link.slice(BASE.length);
    if (/^([a-z]+:|\/\/)/i.test(link)) continue;
    const t = new URL(link, "http://x" + here);
    let target = decodeURIComponent(t.pathname).slice(1);
    if (target === "" || target.endsWith("/")) target += "index.html";
    if (!fs.existsSync(path.join(OUT, target))) E(`${here}: enlace roto a ${m[1]}`);
    else if (t.hash.length > 1 && ids.has(target) && !ids.get(target).has(decodeURIComponent(t.hash.slice(1)))) E(`${here}: el enlace ${m[1]} apunta a un sitio que no existe en esa página`);
  }
  for (const m of h.matchAll(/<script type="application\/(?:ld\+)?json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { E(`${here}: datos JSON mal formados`); }
  }
  if (/>\s*(undefined|NaN|\[object Object\])\s*</.test(h) || /="[^"]*(?:undefined|\[object Object\])[^"]*"/.test(h)) E(`${here}: se ha colado un «undefined» en la página`);
  if (f === "404.html" || f === "offline.html") continue;
  const ads = h.includes("pagead/js/adsbygoogle.js");
  if (ads && /name="robots" content="noindex/.test(h)) E(`${here}: lleva anuncios, pero no es una página con contenido propio (noindex)`);
  if (h.includes('http-equiv="refresh"')) continue; // ficha antigua que redirige al resumen de su día
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) E(`${here}: tiene ${h1} títulos principales (debe haber 1)`);
  const indexed = !/name="robots" content="noindex/.test(h);
  if (indexed) {
    const t = h.match(/<title>([^<]*)</)?.[1];
    if (!t || !/name="description" content="[^"]{50,}/.test(h)) E(`${here}: le falta el título o la descripción para Google`);
    if (titles.has(t)) E(`${here}: repite el título de ${titles.get(t)}`);
    titles.set(t, here);
  }
  if (indexed !== sitemap.has(SITE + here)) E(`${here}: ${indexed ? "se indexa pero no está en" : "no se indexa pero está en"} sitemap.xml`);
}
for (const s of sitemap) if (!fs.existsSync(path.join(OUT, decodeURIComponent(s.slice(SITE.length)), "index.html"))) E(`sitemap.xml: ${s} no existe`);

for (const f of files.filter((x) => /\.(json|webmanifest)$/.test(x))) {
  try { JSON.parse(read(f)); } catch { E(`${f}: JSON mal formado`); }
}
for (const f of ["sw.js", "assets/app.js", "assets/tools.js", "assets/games.js", "assets/games-accion.js", "assets/navidad.js"]) {
  try { execFileSync(process.execPath, ["--check", path.join(OUT, f)], { stdio: "pipe" }); } catch (e) { E(`${f}: error de código\n${String(e.stderr || e.message).slice(0, 400)}`); }
}
for (const [f, min] of [["assets/styles.css", 50000], ["feed.xml", 1000], ["en/feed.xml", 1000], ["robots.txt", 20]]) {
  if (!fs.existsSync(path.join(OUT, f)) || fs.statSync(path.join(OUT, f)).size < min) E(`${f}: falta o está incompleto`);
}

if (errors.length) {
  const list = [...new Set(errors)];
  console.error(`✗ ${list.length} problema(s). No se publica nada hasta arreglarlos:\n` + list.slice(0, 40).map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
console.log(`✓ web lista: ${pages.length} páginas, ${sitemap.size} en el sitemap, sin enlaces rotos.`);
