import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const root = new URL("..", import.meta.url).pathname;
const required = [
  "public/index.html", "public/app.js", "public/styles.css",
  "public/privacy.html", "public/terms.html", "public/license.html", "public/_headers", "README.md",
  "LICENSE", "wrangler.toml", "worker/src/index.js", "worker/test/worker.test.js",
];
let failed = 0;
for (const f of required) {
  if (!existsSync(root + f)) { console.error("MISSING", f); failed++; }
}
execFileSync("node", ["--check", root + "public/app.js"]);
execFileSync("node", ["--check", root + "worker/src/index.js"]);
const html = readFileSync(root + "public/index.html", "utf8");
const js = readFileSync(root + "public/app.js", "utf8");
const css = readFileSync(root + "public/styles.css", "utf8");
const worker = readFileSync(root + "worker/src/index.js", "utf8");
const wrangler = readFileSync(root + "wrangler.toml", "utf8");
const license = readFileSync(root + "LICENSE", "utf8");
for (const needle of ["tidak dijamin bisa ditukar Pi", "sdk.minepi.com", "panel-dig", "panel-quest", "panel-spin", "panel-tool", "Tekan tahan ancang-ancang, lepas menghantam", "Box claim pertama", "Bronze Pickaxe", "USDT testnet", "bukan hadiah asli", "loading-fill", "Sedang menggali harta", "profile-username", "language-select", "href=\"/license\"", "href=\"/privacy\"", "href=\"/terms\"", "side-menu", "cooldown 24 jam", "Paket Pixel", "cooldown 6 jam", "SPIN_COOLDOWN_MS", "PIXEL_COOLDOWN_MS", "preserveAspectRatio", "pseudo-3D", "p-front", "lamp-halo", "sparkles", "360 560", "pixel-pickaxe", "two-hands", "full-height mine scene", "POW!", "CRACK!", "BANG!", "SMASH!", "Bijih diperoleh", "Tukarkan", "Epoch", "ore-popup", "crystal-cracks", "exchange-ore", "epoch-timer", "miner-upper", "side-menu-left", "winding", "pointerdown", "pointerup", "charge-bar", "/api/auth/verify", "accessToken", "Token Pi tidak valid", "api.minepi.com/v2/me", "payments_enabled", "run_worker_first", "bond-gold-pi", "Copyright (c) 2026 Tatang Agus Rudiansyah", "MIT License", ".wheel span:nth-child(8)", "Masuk akun Pi", "Login hanya memakai akun Pi lewat Pi SDK", "Progres tersimpan lokal", "delete state.authMode", "renderAuthStatus", "crystal-aura", "floor-reflection", "prefers-reduced-motion", "not PS5 graphics", "gold-nuggets", "ruby-shards", "crystal-facets", "scale(.82)", "ENERGY_REFILL_MS = 10000", "energy-refill", "tetap bisa menambang", "bijih kecil", "applyEnergyRefill", "lowEnergy ? 1", "energy-reload", "energy-buy", "energy-claim", "Reload energi penuh", "Klaim gratis lagi dalam", "cooldown 6 jam) — atau Buy", "grantPixelPack(\"claim\")", "buyPixelPack", "claimPixelPack"]) {
  if (!html.includes(needle) && !js.includes(needle) && !css.includes(needle) && !worker.includes(needle) && !wrangler.includes(needle) && !license.includes(needle)) { console.error("MISSING TEXT", needle); failed++; }
}
for (const banned of ["parallaxFrame", "pointermove", 'class="god-rays"', 'class="facet-sweep"', 'class="hit-burst"', "feGaussianBlur", "state.energy <= 0) { $\"#dig-result\""]) {
  if (js.includes(banned) || html.includes(banned)) { console.error("MOVING BACKGROUND", banned); failed++; }
}
const readme = readFileSync(root + "README.md", "utf8");
if (/guest/i.test(html + js + css + readme)) { console.error("GUEST LOGIN REMAINS"); failed++; }
if (!css.includes("Static background fix") || !css.includes(".mine:active{transform:none}")) { console.error("STATIC BG CSS MISSING"); failed++; }
if (/private.?key|seed phrase.*=|api[_-]?key\s*=\s*["'][^"']+/i.test(js)) {
  console.error("SECRET-LIKE CONTENT"); failed++;
}
if (/href="(?:license|privacy|terms)\.html"/.test(html)) { console.error("NON-CLEAN LEGAL LINK"); failed++; }
if (html.includes('style="--a:')) { console.error("INLINE WHEEL ANGLE"); failed++; }
if (/localStorage[^;]*accessToken|state\.accessToken/.test(js)) { console.error("TOKEN STORED"); failed++; }
if (failed) process.exit(1);
console.log("Bond Gold checks OK:", required.length, "files, JS syntax valid, disclaimer present.");
