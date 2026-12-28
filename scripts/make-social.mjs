// Imagen propia (1200 × 630) de cada guía y herramienta para redes y Google Discover. Dibujo propio, sin material del juego.
// Uso: node scripts/build.mjs && node scripts/make-social.mjs   (requiere Playwright; solo rehace las que faltan o cambian de título; --todas las rehace todas)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.join(ROOT, "_site");
const DIR = path.join(ROOT, "assets/social");
fs.mkdirSync(DIR, { recursive: true });
const LIST = path.join(DIR, "textos.json");
const before = fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, "utf8")) : {};
const mark = fs.readFileSync(path.join(ROOT, "assets/logo-mark.svg"), "utf8");
const b64 = (f) => fs.readFileSync(path.join(ROOT, "assets/fonts", f)).toString("base64");
const font = (name, file, weight) => `@font-face{font-family:${name};font-weight:${weight};src:url(data:font/woff2;base64,${b64(file)}) format("woff2")}`;
const css = `${font("Anton", "anton-latin.woff2", 400)}${font("Yellowtail", "yellowtail-latin.woff2", 400)}${font("Inter", "inter-latin.woff2", "100 900")}
  html,body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff}
  .sky{position:absolute;inset:0;background:linear-gradient(180deg,#0d0626 0%,#2a0b52 38%,#6b1466 66%,#c2266f 84%,#ff7a59 100%)}
  .sun{position:absolute;left:800px;bottom:110px;width:380px;height:380px;border-radius:50%;background:linear-gradient(180deg,#ffe066,#ff9a3c 38%,#ff2fa3 72%,#b026ff);
    -webkit-mask:linear-gradient(#000 0 52%,transparent 52% 55%,#000 55% 62%,transparent 62% 66%,#000 66% 72%,transparent 72% 77%,#000 77% 82%,transparent 82% 88%,#000 88%)}
  .sea{position:absolute;left:0;right:0;bottom:0;height:110px;background:linear-gradient(#2a0a4c,#0b0618);border-top:3px solid #26f0f1}
  .veil{position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,6,24,.92),rgba(11,6,24,.7) 60%,rgba(11,6,24,.05))}
  .copy{position:absolute;left:70px;top:0;bottom:120px;width:760px;display:flex;flex-direction:column;justify-content:center}
  .k{font-weight:800;color:#26f0f1;font-size:30px;margin-bottom:18px}
  h1{font-family:Anton,sans-serif;font-weight:400;line-height:1.12;margin:0;text-wrap:balance}
  .ic{position:absolute;left:900px;top:205px;width:180px;height:180px;display:grid;place-items:center;border-radius:44px;background:rgba(11,6,24,.86);color:#fff}
  .ic svg{width:108px;height:108px}
  .brand{position:absolute;left:70px;bottom:26px;display:flex;align-items:center;gap:16px;font:400 38px Anton,sans-serif}
  .brand svg{width:58px;height:58px}.brand em{font:400 42px Yellowtail,cursive;color:#ff7ac6}`;

const urls = [...fs.readFileSync(path.join(SITE, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
// Las páginas de la propia web se quedan con la imagen general
const SKIP = /^(en-)?(app|acerca|about|contacto|contact|privacidad|privacy|aviso-legal|legal)$/;
const after = {};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
let made = 0;
for (const url of urls) {
  const name = url.replace(/^\/|\/$/g, "").replace(/\//g, "-");
  if (!name || name === "en" || SKIP.test(name)) continue;
  const html = fs.readFileSync(path.join(SITE, url, "index.html"), "utf8");
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, "").trim();
  const icon = html.match(/class="quick__ic"[^>]*>(<svg[\s\S]*?<\/svg>)/)?.[1] || "";
  const file = path.join(DIR, `${name}.jpg`);
  after[name] = h1;
  if (before[name] === h1 && fs.existsSync(file) && !process.argv.includes("--todas")) continue;
  const size = h1.length < 24 ? 104 : h1.length < 40 ? 86 : h1.length < 60 ? 72 : 60;
  await page.setContent(`<style>${css}h1{font-size:${size}px}</style><div class="sky"></div><div class="sun"></div><div class="sea"></div><div class="veil"></div>${icon ? `<div class="ic">${icon}</div>` : ""}
    <div class="copy"><div class="k">${/mini-?(juegos|games)/.test(name) ? (url.startsWith("/en/") ? "Free in your browser" : "Gratis en el navegador") : url.startsWith("/en/") ? "GTA 6 guide" : "Guía de GTA 6"}</div><h1>${h1.replace(/GTA 6/g, "GTA&nbsp;6")}</h1></div><div class="brand">${mark}<span>LEÓNIDA <em>Hoy</em></span></div>`);
  await page.evaluate(() => document.fonts.ready);
  if (await page.evaluate(() => document.querySelector("h1").scrollWidth > 760 || document.querySelector("h1").offsetHeight > 430)) console.warn(`! ${name}: el título no cabe bien`);
  await page.screenshot({ path: file, type: "jpeg", quality: 80 });
  made++;
}
await browser.close();
for (const f of fs.readdirSync(DIR)) if (f.endsWith(".jpg") && !after[f.slice(0, -4)]) fs.unlinkSync(path.join(DIR, f));
fs.writeFileSync(LIST, JSON.stringify(after, null, 1) + "\n");
console.log(`✓ ${made} imagen(es) nuevas de ${Object.keys(after).length} en assets/social/`);
