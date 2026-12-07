"use strict";

// Bond Gold — Pi Testnet tap-to-earn prototype.
// Points are simulation/entertainment only: not money, not guaranteed
// convertible to Pi. State is local to this browser (localStorage).

const STRINGS = {
  id: {
    tagline: "Gali harta · Pi Testnet", login: "Login Pi", loadingDig: "Sedang menggali harta…",
    username: "Username Pi", settings: "Pengaturan", language: "Bahasa", license: "Lisensi", notLoggedIn: "Belum login",
    points: "Poin Bond Gold (simulasi)", energy: "Energi", dig: "GALI!",
    disclaimer: "Poin hanya simulasi dan hiburan. Bukan uang, tidak dijamin bisa ditukar Pi.",
    checkinTitle: "Check-in Harian", streak: "Runtutan", days: "hari",
    checkinBtn: "Check-in hari ini (+100 BG)",
    questTitle: "Quest Contoh", questNote: "Quest contoh testnet. Tidak wajib follow akun asli mana pun.",
    profileTitle: "Profil", totalDigs: "Total galian", bestFind: "Temuan terbesar",
    status: "Status", simulation: "simulasi", reset: "Reset poin lokal",
    navDig: "Gali", navCheckin: "Check-in", navQuest: "Quest", navProfile: "Profil",
    found: (n) => `Ketemu ${n} BG!`, noEnergy: "Energi habis. Tunggu terisi lagi.",
    checkedIn: (n) => `Check-in berhasil +${n} BG.`, alreadyCheckedIn: "Sudah check-in hari ini.",
    claim: "Klaim", claimed: "Selesai",
    quests: [
      ["Gali 10 kali", "Selesaikan 10 galian", 50],
      ["Check-in pertama", "Lakukan check-in harian", 50],
      ["Temuan besar", "Ketemu 25 BG sekali gali", 100],
      ["Ikuti Bond Gold (contoh)", "Quest follow contoh testnet", 30],
    ],
    sdkMissing: "Pi SDK tidak tersedia. Buka melalui Pi Browser.",
    asking: "Meminta persetujuan Pi…",
    loginOk: (u) => `Login Pi sebagai ${u} (testnet).`,
    loginFail: (m) => `Login dibatalkan atau gagal: ${m}`,
    day: "Hari",
    tapMine: "Ketuk layar untuk menambang bijih!", tool: "Alat", dailyTasks: "Tugas harian",
    dailyLogin: "Login harian", boxTool: "Box & Alat", navTool: "Alat",
    spinBtn: "Spin gratis (cooldown 24 jam)", spinCost: "Spin lagi (50 BG)", navMission: "Misi",
    spinCooldown: (x) => `Cooldown spin 24 jam: tunggu ${x} lagi.`, spinReady: "Spin siap. Cooldown berikutnya 24 jam setelah spin.",
    pixelPack: "Paket Pixel", pixelPackNote: "Energi penuh + Pixel Pickaxe boost +1 tap selama 6 jam. Buy pakai Test Pi testnet lokal, atau claim gratis setelah cooldown 6 jam.",
    pixelBuy: (x) => `Buy Paket Pixel (${x} Test Pi)`, pixelClaim: "Claim gratis (cooldown 6 jam)",
    pixelWait: (x) => `Claim gratis lagi dalam ${x} (cooldown 6 jam), atau buy pakai Test Pi.`,
    pixelActive: (x) => `Pixel Pickaxe aktif +1 tap, sisa ${x}.`, pixelGot: "Paket Pixel aktif: energi penuh + Pixel Pickaxe +1 tap 6 jam (testnet contoh).",
    spinNote: "Spin cooldown 24 jam. USDT dan Test Pi di spin adalah saldo testnet contoh, bukan hadiah asli dan bukan uang.",
    firstBox: "Box claim pertama", firstBoxNote: "Claim pertama dapat gacha alat mining tap Bronze.",
    claimBox: "Claim Box", boxDone: "Box sudah diclaim", tapPower: "Kekuatan tap",
    upgradeNote: "Upgrade memakai poin simulasi atau Test Pi testnet lokal. Bukan pembayaran asli.",
    tools: ["Belum ada alat", "Bronze Pickaxe", "Silver Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"],
    boxWon: "Gacha box: dapat Bronze Pickaxe! Kekuatan tap x2.",
    upgradeTo: (n) => `Upgrade ke ${n}`, maxTool: "Alat sudah maksimal.",
    needBox: "Claim box pertama dulu untuk dapat Bronze Pickaxe.",
    notEnough: "Saldo tidak cukup.", upgraded: (n) => `Alat naik ke ${n}!`,
    spinWon: (x) => `Spin dapat ${x} (testnet contoh).`,
    dailyQuests: [
      ["Menambang 10 kali hari ini", "Ketuk tambang 10 kali", 50],
      ["Login harian", "Check-in hari ini", 50],
      ["Spin hari ini", "Putar spin sekali", 30],
      ["Claim box / punya alat", "Claim box pertama", 40],
    ],
  },
  en: {
    tagline: "Treasure dig · Pi Testnet", login: "Login Pi", loadingDig: "Digging for treasure…",
    username: "Pi username", settings: "Settings", language: "Language", license: "License", notLoggedIn: "Not logged in",
    points: "Bond Gold points (simulation)", energy: "Energy", dig: "DIG!",
    disclaimer: "Points are simulation and entertainment only. Not money, not guaranteed convertible to Pi.",
    checkinTitle: "Daily Check-in", streak: "Streak", days: "days",
    checkinBtn: "Check in today (+100 BG)",
    questTitle: "Sample Quests", questNote: "Sample testnet quests. No real account follow required.",
    profileTitle: "Profile", totalDigs: "Total digs", bestFind: "Biggest find",
    status: "Status", simulation: "simulation", reset: "Reset local points",
    navDig: "Dig", navCheckin: "Check-in", navQuest: "Quest", navProfile: "Profile",
    found: (n) => `Found ${n} BG!`, noEnergy: "Out of energy. Wait for refill.",
    checkedIn: (n) => `Checked in +${n} BG.`, alreadyCheckedIn: "Already checked in today.",
    claim: "Claim", claimed: "Done",
    quests: [
      ["Dig 10 times", "Complete 10 digs", 50],
      ["First check-in", "Do a daily check-in", 50],
      ["Big find", "Find 25 BG in one dig", 100],
      ["Follow Bond Gold (sample)", "Sample testnet follow quest", 30],
    ],
    sdkMissing: "Pi SDK unavailable. Open in Pi Browser.",
    asking: "Asking Pi approval…",
    loginOk: (u) => `Logged in with Pi as ${u} (testnet).`,
    loginFail: (m) => `Login cancelled or failed: ${m}`,
    day: "Day",
    tapMine: "Tap the screen to mine ore!", tool: "Tool", dailyTasks: "Daily tasks",
    dailyLogin: "Daily login", boxTool: "Box & Tool", navTool: "Tool",
    spinBtn: "Free spin (24h cooldown)", spinCost: "Spin again (50 BG)", navMission: "Missions",
    spinCooldown: (x) => `Spin 24h cooldown: wait ${x} more.`, spinReady: "Spin ready. Next cooldown is 24 hours after spinning.",
    pixelPack: "Pixel Pack", pixelPackNote: "Full energy + Pixel Pickaxe +1 tap boost for 6 hours. Buy with local Test Pi testnet, or claim free after the 6h cooldown.",
    pixelBuy: (x) => `Buy Pixel Pack (${x} Test Pi)`, pixelClaim: "Claim free (6h cooldown)",
    pixelWait: (x) => `Free claim again in ${x} (6h cooldown), or buy with Test Pi.`,
    pixelActive: (x) => `Pixel Pickaxe active +1 tap, ${x} left.`, pixelGot: "Pixel Pack active: full energy + Pixel Pickaxe +1 tap for 6 hours (sample testnet).",
    spinNote: "Spin has a 24h cooldown. USDT and Test Pi on the wheel are sample testnet balances, not real prizes or money.",
    firstBox: "First claim box", firstBoxNote: "First claim grants a Bronze tap mining tool gacha.",
    claimBox: "Claim Box", boxDone: "Box already claimed", tapPower: "Tap power",
    upgradeNote: "Upgrades use simulation points or local Test Pi testnet. Not a real payment.",
    tools: ["No tool yet", "Bronze Pickaxe", "Silver Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"],
    boxWon: "Box gacha: got Bronze Pickaxe! Tap power x2.",
    upgradeTo: (n) => `Upgrade to ${n}`, maxTool: "Tool is already max.",
    needBox: "Claim the first box to get the Bronze Pickaxe.",
    notEnough: "Not enough balance.", upgraded: (n) => `Tool upgraded to ${n}!`,
    spinWon: (x) => `Spin won ${x} (sample testnet).`,
    dailyQuests: [
      ["Mine 10 times today", "Tap the mine 10 times", 50],
      ["Daily login", "Check in today", 50],
      ["Spin today", "Spin once", 30],
      ["Claim box / own a tool", "Claim the first box", 40],
    ],
  },
};

const KEY = "bondgold-v1";
const MAX_ENERGY = 50;
const today = () => new Date().toISOString().slice(0, 10);

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch { return {}; }
}
const state = Object.assign(
  { points: 0, usdt: 0, testPi: 5, toolLevel: 0, boxClaimed: false, lastSpin: "", lastSpinAt: 0, pixelLastClaimAt: 0, pixelBoostUntil: 0, daily: { date: "", digs: 0, spun: false, tasksDone: [] }, energy: MAX_ENERGY, digs: 0, best: 0, streak: 0, lastCheckin: "", questsDone: [], lang: "id", energyAt: Date.now(), username: "", uid: "" },
  load()
);
// Energy refills 1 per minute.
const refilled = Math.floor((Date.now() - state.energyAt) / 60000);
if (refilled > 0) {
  state.energy = Math.min(MAX_ENERGY, state.energy + refilled);
  state.energyAt = Date.now();
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
const t = () => STRINGS[state.lang] || STRINGS.id;
const $ = (s) => document.querySelector(s);
if (!state.daily || state.daily.date !== today()) {
  state.daily = { date: today(), digs: 0, spun: false, tasksDone: [] };
}
const TOOL_POWER = [1, 2, 3, 5, 8];
const SPIN_COOLDOWN_MS = 24 * 60 * 60 * 1000;
const PIXEL_COOLDOWN_MS = 6 * 60 * 60 * 1000;
const PIXEL_PRICE_PI = 0.5;
// Migrate old daily-spin state to the 24h cooldown timestamp.
if (!state.lastSpinAt && state.lastSpin) {
  const parsed = new Date(`${state.lastSpin}T00:00:00`).getTime();
  if (Number.isFinite(parsed)) state.lastSpinAt = parsed;
}
const spinWaitMs = () => Math.max(0, (state.lastSpinAt || 0) + SPIN_COOLDOWN_MS - Date.now());
const pixelWaitMs = () => Math.max(0, (state.pixelLastClaimAt || 0) + PIXEL_COOLDOWN_MS - Date.now());
const pixelActive = () => (state.pixelBoostUntil || 0) > Date.now();
const tapPower = () => TOOL_POWER[state.toolLevel] + (pixelActive() ? 1 : 0);
function fmtWait(ms) {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h > 0 ? `${h}j ${m}m` : m > 0 ? `${m}m ${sec}d` : `${sec}d`;
}
const UPGRADE_POINTS = [0, 0, 500, 1500, 4000];
const UPGRADE_PI = [0, 0, 1, 3, 8];
const fmt = (n) => Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });

function questReady(i) {
  if (state.daily.tasksDone.includes(i)) return false;
  if (i === 0) return state.daily.digs >= 10;
  if (i === 1) return state.lastCheckin === today();
  if (i === 2) return state.daily.spun;
  return state.boxClaimed;
}

function renderCooldowns() {
  const wait = spinWaitMs();
  const spinBtn = $("#spin");
  if (spinBtn && !spinning) spinBtn.disabled = wait > 0;
  if (spinBtn) spinBtn.textContent = t().spinBtn;
  const sc = $("#spin-cooldown");
  if (sc) sc.textContent = wait > 0 ? t().spinCooldown(fmtWait(wait)) : t().spinReady;
  const pw = pixelWaitMs();
  const buy = $("#pixel-buy"), claim = $("#pixel-claim"), status = $("#pixel-status");
  if (buy) { buy.textContent = t().pixelBuy(PIXEL_PRICE_PI); buy.disabled = state.testPi < PIXEL_PRICE_PI; }
  if (claim) { claim.textContent = t().pixelClaim; claim.disabled = pw > 0; }
  if (status) status.textContent = pixelActive()
    ? t().pixelActive(fmtWait(state.pixelBoostUntil - Date.now()))
    : pw > 0 ? t().pixelWait(fmtWait(pw)) : t().pixelClaim;
  const tp = $("#tool-power"), tp2 = $("#tool-power-2");
  if (tp) tp.textContent = tapPower();
  if (tp2) tp2.textContent = tapPower();
}

function render() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t()[el.dataset.i18n];
    if (typeof v === "string") el.textContent = v;
  });
  $("#lang").textContent = state.lang === "id" ? "EN" : "ID";
  $("#language-select").value = state.lang;
  $("#profile-username").textContent = state.username || t().notLoggedIn;
  $("#profile-uid").textContent = state.uid || "—";
  $("#login").textContent = state.username || t().login;
  $("#points").textContent = state.points.toLocaleString();
  $("#usdt").textContent = fmt(state.usdt);
  $("#testpi").textContent = fmt(state.testPi);
  const toolName = t().tools[state.toolLevel] || t().tools[0];
  $("#tool-name").textContent = toolName;
  $("#tool-name-2").textContent = toolName;
  $("#tool-power").textContent = tapPower();
  $("#tool-power-2").textContent = tapPower();
  $("#profile-usdt").textContent = `${fmt(state.usdt)} USDT testnet`;
  $("#profile-testpi").textContent = `${fmt(state.testPi)} Test Pi`;
  $("#profile-tool").textContent = toolName;
  $("#claim-box").disabled = state.boxClaimed;
  $("#claim-box").textContent = state.boxClaimed ? t().boxDone : t().claimBox;
  const next = state.toolLevel + 1;
  const upP = $("#upgrade-points"), upPi = $("#upgrade-pi");
  if (!state.boxClaimed) {
    $("#upgrade-note").textContent = t().needBox;
    upP.disabled = upPi.disabled = true;
    upP.textContent = upPi.textContent = t().claimBox;
  } else if (next >= t().tools.length) {
    $("#upgrade-note").textContent = t().maxTool;
    upP.disabled = upPi.disabled = true;
    upP.textContent = upPi.textContent = t().maxTool;
  } else {
    $("#upgrade-note").textContent = t().upgradeTo(t().tools[next]);
    upP.disabled = state.points < UPGRADE_POINTS[next];
    upPi.disabled = state.testPi < UPGRADE_PI[next];
    upP.textContent = `${UPGRADE_POINTS[next].toLocaleString()} BG`;
    upPi.textContent = `${UPGRADE_PI[next]} Test Pi`;
  }
  renderCooldowns();
  $("#energy").textContent = `${state.energy}/${MAX_ENERGY}`;
  $("#energy-bar").style.width = `${(state.energy / MAX_ENERGY) * 100}%`;
  $("#streak").textContent = state.streak;
  $("#profile-points").textContent = `${state.points.toLocaleString()} BG`;
  $("#profile-digs").textContent = state.digs;
  $("#profile-best").textContent = `${state.best} BG`;
  $("#checkin").disabled = state.lastCheckin === today();
  $("#week").innerHTML = Array.from({ length: 7 }, (_, i) =>
    `<div class="${i < (state.streak % 7 || (state.streak ? 7 : 0)) ? "done" : ""}">${t().day} ${i + 1}<br>+${100 + i * 20}</div>`
  ).join("");
  $("#quests").innerHTML = t().dailyQuests.map(([title, desc, reward], i) => `
    <div class="quest"><div><b>${title}</b><small>${desc} · +${reward} BG</small></div>
    <button type="button" data-quest="${i}" ${questReady(i) ? "" : "disabled"}>${state.daily.tasksDone.includes(i) ? t().claimed : t().claim}</button></div>`
  ).join("");
  document.querySelectorAll("[data-quest]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.quest);
      if (!questReady(i)) return;
      state.daily.tasksDone.push(i);
      state.points += t().dailyQuests[i][2];
      save(); render();
    })
  );
}

// Subtle pseudo-3D parallax following the pointer/finger.
$("#dig").addEventListener("pointermove", (event) => {
  const r = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - r.left) / r.width - 0.5) * 2;
  const y = ((event.clientY - r.top) / r.height - 0.5) * 2;
  event.currentTarget.style.setProperty("--px", x.toFixed(3));
  event.currentTarget.style.setProperty("--py", y.toFixed(3));
}, { passive: true });

// Digging: random simulated find, energy cost 1.
$("#dig").addEventListener("click", () => {
  if (state.energy <= 0) { $("#dig-result").textContent = t().noEnergy; return; }
  state.energy -= 1;
  state.energyAt = Date.now();
  state.digs += 1;
  state.daily.digs += 1;
  const roll = Math.random();
  const found = roll < 0.6 ? 1 + Math.floor(Math.random() * 5)
    : roll < 0.9 ? 6 + Math.floor(Math.random() * 15)
    : 21 + Math.floor(Math.random() * 30);
  const total = found * tapPower();
  state.points += total;
  state.best = Math.max(state.best, total);
  $("#dig-result").textContent = t().found(total);
  const mine = $("#dig");
  mine.classList.remove("hit"); void mine.offsetWidth; mine.classList.add("hit");
  save(); render();
});

$("#checkin").addEventListener("click", () => {
  if (state.lastCheckin === today()) { $("#checkin-result").textContent = t().alreadyCheckedIn; return; }
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.streak = state.lastCheckin === yesterday ? state.streak + 1 : 1;
  state.lastCheckin = today();
  const reward = 100 + ((state.streak - 1) % 7) * 20;
  state.points += reward;
  $("#checkin-result").textContent = t().checkedIn(reward);
  save(); render();
});

$("#reset").addEventListener("click", () => {
  Object.assign(state, { points: 0, usdt: 0, testPi: 5, toolLevel: 0, boxClaimed: false, lastSpin: "", lastSpinAt: 0, pixelLastClaimAt: 0, pixelBoostUntil: 0, daily: { date: today(), digs: 0, spun: false, tasksDone: [] }, energy: MAX_ENERGY, digs: 0, best: 0, streak: 0, lastCheckin: "", questsDone: [] });
  save(); render();
});


// First claim box: gacha grants Bronze tap mining tool.
$("#claim-box").addEventListener("click", () => {
  if (state.boxClaimed) return;
  state.boxClaimed = true;
  state.toolLevel = Math.max(state.toolLevel, 1);
  $("#box-result").textContent = t().boxWon;
  save(); render();
});
function upgrade(usePi) {
  const next = state.toolLevel + 1;
  if (!state.boxClaimed || next >= t().tools.length) return;
  if (usePi) {
    if (state.testPi < UPGRADE_PI[next]) { $("#box-result").textContent = t().notEnough; return; }
    state.testPi -= UPGRADE_PI[next];
  } else {
    if (state.points < UPGRADE_POINTS[next]) { $("#box-result").textContent = t().notEnough; return; }
    state.points -= UPGRADE_POINTS[next];
  }
  state.toolLevel = next;
  $("#box-result").textContent = t().upgraded(t().tools[next]);
  save(); render();
}
$("#upgrade-points").addEventListener("click", () => upgrade(false));
$("#upgrade-pi").addEventListener("click", () => upgrade(true));

// Spin: points / sample USDT testnet / Test Pi. One spin, then 24h cooldown.
const PRIZES = [
  { label: "50 BG", apply: () => { state.points += 50; } },
  { label: "0.1 USDT testnet", apply: () => { state.usdt += 0.1; } },
  { label: "100 BG", apply: () => { state.points += 100; } },
  { label: "0.5 Test Pi", apply: () => { state.testPi += 0.5; } },
  { label: "25 BG", apply: () => { state.points += 25; } },
  { label: "0.25 USDT testnet", apply: () => { state.usdt += 0.25; } },
  { label: "200 BG", apply: () => { state.points += 200; } },
  { label: "1 Test Pi", apply: () => { state.testPi += 1; } },
];
let wheelDeg = 0, spinning = false;
$("#spin").addEventListener("click", () => {
  if (spinning) return;
  if (spinWaitMs() > 0) { $("#spin-result").textContent = t().spinCooldown(fmtWait(spinWaitMs())); renderCooldowns(); return; }
  spinning = true;
  $("#spin").disabled = true;
  const idx = Math.floor(Math.random() * PRIZES.length);
  wheelDeg += 1440 + (360 - idx * 45) - (wheelDeg % 360);
  $("#wheel").style.transform = `rotate(${wheelDeg}deg)`;
  setTimeout(() => {
    PRIZES[idx].apply();
    state.lastSpin = today();
    state.lastSpinAt = Date.now();
    state.daily.spun = true;
    spinning = false;
    $("#spin").disabled = false;
    $("#spin-result").textContent = t().spinWon(PRIZES[idx].label);
    save(); render();
  }, 2600);
});

// Pixel Pack: full energy + Pixel Pickaxe +1 tap for 6h. Buy with local
// Test Pi testnet anytime, or claim free after the 6h cooldown.
function grantPixelPack() {
  state.energy = MAX_ENERGY;
  state.energyAt = Date.now();
  state.pixelLastClaimAt = Date.now();
  state.pixelBoostUntil = Date.now() + PIXEL_COOLDOWN_MS;
  $("#pixel-result").textContent = t().pixelGot;
  save(); render();
}
$("#pixel-buy").addEventListener("click", () => {
  if (state.testPi < PIXEL_PRICE_PI) { $("#pixel-result").textContent = t().notEnough; return; }
  state.testPi -= PIXEL_PRICE_PI;
  grantPixelPack();
});
$("#pixel-claim").addEventListener("click", () => {
  if (pixelWaitMs() > 0) { $("#pixel-result").textContent = t().pixelWait(fmtWait(pixelWaitMs())); renderCooldowns(); return; }
  grantPixelPack();
});
setInterval(renderCooldowns, 1000);

$("#lang").addEventListener("click", () => {
  state.lang = state.lang === "id" ? "en" : "id";
  save(); render();
});
$("#language-select").addEventListener("change", (event) => {
  state.lang = event.target.value === "en" ? "en" : "id";
  save(); render();
});

function gotoPanel(id) {
  document.querySelectorAll(".side-menu button").forEach((b) => b.classList.toggle("active", b.dataset.panel === id));
  document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === id));
}
document.querySelectorAll(".side-menu button").forEach((btn) =>
  btn.addEventListener("click", () => gotoPanel(btn.dataset.panel))
);
document.querySelectorAll("[data-goto]").forEach((btn) =>
  btn.addEventListener("click", () => gotoPanel(btn.dataset.goto))
);

// Pi login placeholder, same pattern as AgentPay Wallet:
// sandbox:true only on localhost / Pi Sandbox, off on deployed frontend.
const inSandbox =
  location.hostname === "localhost" ||
  location.hostname === "127.0.0.1" ||
  location.hostname.endsWith(".minepi.com");
const authStatus = $("#auth-status");
if (window.Pi) {
  window.Pi.init({ version: "2.0", sandbox: inSandbox });
} else {
  authStatus.textContent = t().sdkMissing;
}
$("#login").addEventListener("click", async () => {
  if (!window.Pi) { authStatus.textContent = t().sdkMissing; return; }
  authStatus.textContent = t().asking;
  try {
    const auth = await Promise.race([
      window.Pi.authenticate(["username"], () => {}),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout 30s")), 30000)),
    ]);
    // Prototype only: no backend verification yet. Before real use, verify
    // auth.accessToken server-side against Pi API like AgentPay does.
    state.username = auth.user?.username || "";
    state.uid = auth.user?.uid || "";
    save(); render();
    authStatus.textContent = t().loginOk(state.username || state.uid || "Pi");
  } catch (error) {
    authStatus.textContent = t().loginFail(error.message || error);
  }
});

save();
render();

// Opening loading: animated digging logo until the progress bar is full.
(function runLoading() {
  const loading = $("#loading");
  const fill = $("#loading-fill");
  const percent = $("#loading-percent");
  if (!loading || !fill || !percent) return;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const duration = reduced ? 250 : 2200;
  const started = performance.now();
  function frame(now) {
    const ratio = Math.min(1, (now - started) / duration);
    const eased = 1 - Math.pow(1 - ratio, 2);
    const value = Math.round(eased * 100);
    fill.style.width = `${value}%`;
    percent.textContent = `${value}%`;
    if (ratio < 1) {
      requestAnimationFrame(frame);
    } else {
      setTimeout(() => {
        loading.classList.add("done");
        setTimeout(() => loading.remove(), reduced ? 0 : 500);
      }, 180);
    }
  }
  requestAnimationFrame(frame);
})();
