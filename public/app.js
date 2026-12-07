"use strict";

// Bond Gold — Pi Testnet tap-to-earn prototype.
// Points are simulation/entertainment only: not money, not guaranteed
// convertible to Pi. State is local to this browser (localStorage).

const STRINGS = {
  id: {
    tagline: "Gali harta · Pi Testnet", login: "Login Pi", loadingDig: "Sedang menggali harta…",
    loginGuest: "Login Guest", loginPiAccount: "Masuk akun Pi", chooseLogin: "Pilih cara masuk",
    chooseLoginNote: "Guest bisa main penuh tanpa login Pi. Progres tersimpan lokal di perangkat ini. Bisa pindah login Pi kapan saja.",
    guestMode: "Mode Guest", guestPlaying: "Mode Guest — main penuh tanpa login Pi. Progres tersimpan lokal.",
    accountMode: "Mode akun", guestLabel: "Guest", notChosen: "Belum memilih",
    switchAnytime: "Bisa pindah Login Guest atau Masuk akun Pi kapan saja; progres lokal tetap tersimpan.",
    username: "Username Pi", settings: "Pengaturan", language: "Bahasa", license: "Lisensi", notLoggedIn: "Belum login",
    points: "Poin Bond Gold (simulasi)", energy: "Energi", dig: "GALI!",
    disclaimer: "Poin hanya simulasi dan hiburan. Bukan uang, tidak dijamin bisa ditukar Pi.",
    checkinTitle: "Check-in Harian", streak: "Runtutan", days: "hari",
    checkinBtn: "Check-in hari ini (+100 BG)",
    questTitle: "Quest Contoh", questNote: "Quest contoh testnet. Tidak wajib follow akun asli mana pun.",
    profileTitle: "Profil", totalDigs: "Total galian", bestFind: "Temuan terbesar",
    status: "Status", simulation: "simulasi", reset: "Reset poin lokal",
    navDig: "Gali", navCheckin: "Check-in", navQuest: "Quest", navProfile: "Profil",
    found: (n) => `Ketemu ${n} BG!`, noEnergy: "Energi 0 — tetap bisa menambang, bijih kecil saja.",
    energyFull: "Energi penuh", energyRefill: (x) => `+1 energi dalam ${x} · energi 0 tetap bisa menambang (bijih kecil)`,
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
    tokenInvalid: "Token Pi tidak valid.",
    day: "Hari",
    tapMine: "Tekan tahan ancang-ancang, lepas menghantam!", tool: "Alat", dailyTasks: "Tugas harian",
    dailyLogin: "Login harian", boxTool: "Box & Alat", navTool: "Alat",
    spinBtn: "Spin gratis (cooldown 24 jam)", spinCost: "Spin lagi (50 BG)", navMission: "Misi",
    spinCooldown: (x) => `Cooldown spin 24 jam: tunggu ${x} lagi.`, spinReady: "Spin siap. Cooldown berikutnya 24 jam setelah spin.",
    pixelPack: "Paket Pixel", pixelPackNote: "Energi penuh + Pixel Pickaxe boost +1 tap selama 6 jam. Buy pakai Test Pi testnet lokal, atau claim gratis setelah cooldown 6 jam.",
    pixelBuy: (x) => `Buy Paket Pixel (${x} Test Pi)`, pixelClaim: "Claim gratis (cooldown 6 jam)",
    pixelWait: (x) => `Claim gratis lagi dalam ${x} (cooldown 6 jam), atau buy pakai Test Pi.`,
    pixelActive: (x) => `Pixel Pickaxe aktif +1 tap, sisa ${x}.`,
    energyReload: "Reload energi penuh", energyBuy: (x) => `Buy ${x} Test Pi`, energyClaim: "Klaim gratis",
    energyClaimReady: "Klaim gratis energi penuh siap (cooldown 6 jam setelah klaim).",
    energyClaimWait: (x) => `Klaim gratis lagi dalam ${x} (cooldown 6 jam) — atau Buy pakai Test Pi lokal.`,
    pixelGot: "Paket Pixel aktif: energi penuh + Pixel Pickaxe +1 tap 6 jam (testnet contoh).",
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
    ore: "Bijih", exchangeOre: "Tukarkan", oreObtained: "Bijih diperoleh", close: "Tutup",
    oreNames: { silver: "Bijih Perak", gold: "Bijih Emas", crystal: "Bijih Kristal" },
    oreGot: (name, qty) => `${name} x${qty} masuk tas bijih. Tukarkan jadi poin BG simulasi.`,
    exchanged: (ore, points) => `${ore} bijih ditukarkan jadi ${points} BG (simulasi).`,
    noOre: "Belum ada bijih. Ketuk kristal sampai pecah dulu.",
    crystalHits: (left) => `Kristal retak! Sisa ${left} ketukan.`,
    dailyQuests: [
      ["Menambang 10 kali hari ini", "Ketuk tambang 10 kali", 50],
      ["Login harian", "Check-in hari ini", 50],
      ["Spin hari ini", "Putar spin sekali", 30],
      ["Claim box / punya alat", "Claim box pertama", 40],
    ],
  },
  en: {
    tagline: "Treasure dig · Pi Testnet", login: "Login Pi", loadingDig: "Digging for treasure…",
    loginGuest: "Login as Guest", loginPiAccount: "Sign in with Pi", chooseLogin: "Choose how to enter",
    chooseLoginNote: "Guests can play in full without Pi login. Progress is saved locally on this device. You can switch to Pi login anytime.",
    guestMode: "Guest mode", guestPlaying: "Guest mode — play in full without Pi login. Progress is saved locally.",
    accountMode: "Account mode", guestLabel: "Guest", notChosen: "Not chosen yet",
    switchAnytime: "Switch between Guest and Pi login anytime; local progress stays saved.",
    username: "Pi username", settings: "Settings", language: "Language", license: "License", notLoggedIn: "Not logged in",
    points: "Bond Gold points (simulation)", energy: "Energy", dig: "DIG!",
    disclaimer: "Points are simulation and entertainment only. Not money, not guaranteed convertible to Pi.",
    checkinTitle: "Daily Check-in", streak: "Streak", days: "days",
    checkinBtn: "Check in today (+100 BG)",
    questTitle: "Sample Quests", questNote: "Sample testnet quests. No real account follow required.",
    profileTitle: "Profile", totalDigs: "Total digs", bestFind: "Biggest find",
    status: "Status", simulation: "simulation", reset: "Reset local points",
    navDig: "Dig", navCheckin: "Check-in", navQuest: "Quest", navProfile: "Profile",
    found: (n) => `Found ${n} BG!`, noEnergy: "Energy 0 — you can still mine for small ore.",
    energyFull: "Energy full", energyRefill: (x) => `+1 energy in ${x} · at 0 energy you can still mine (small ore)`,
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
    tokenInvalid: "Pi token is not valid.",
    day: "Day",
    tapMine: "Hold to wind up, release to strike!", tool: "Tool", dailyTasks: "Daily tasks",
    dailyLogin: "Daily login", boxTool: "Box & Tool", navTool: "Tool",
    spinBtn: "Free spin (24h cooldown)", spinCost: "Spin again (50 BG)", navMission: "Missions",
    spinCooldown: (x) => `Spin 24h cooldown: wait ${x} more.`, spinReady: "Spin ready. Next cooldown is 24 hours after spinning.",
    pixelPack: "Pixel Pack", pixelPackNote: "Full energy + Pixel Pickaxe +1 tap boost for 6 hours. Buy with local Test Pi testnet, or claim free after the 6h cooldown.",
    pixelBuy: (x) => `Buy Pixel Pack (${x} Test Pi)`, pixelClaim: "Claim free (6h cooldown)",
    pixelWait: (x) => `Free claim again in ${x} (6h cooldown), or buy with Test Pi.`,
    pixelActive: (x) => `Pixel Pickaxe active +1 tap, ${x} left.`,
    energyReload: "Reload full energy", energyBuy: (x) => `Buy ${x} Test Pi`, energyClaim: "Claim free",
    energyClaimReady: "Free full-energy claim ready (6h cooldown after claiming).",
    energyClaimWait: (x) => `Free claim again in ${x} (6h cooldown) — or Buy with local Test Pi.`,
    pixelGot: "Pixel Pack active: full energy + Pixel Pickaxe +1 tap for 6 hours (sample testnet).",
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
    ore: "Ore", exchangeOre: "Exchange", oreObtained: "Ore obtained", close: "Close",
    oreNames: { silver: "Silver Ore", gold: "Gold Ore", crystal: "Crystal Ore" },
    oreGot: (name, qty) => `${name} x${qty} added to your ore bag. Exchange it for simulation BG points.`,
    exchanged: (ore, points) => `${ore} ore exchanged for ${points} BG (simulation).`,
    noOre: "No ore yet. Tap the crystal until it breaks first.",
    crystalHits: (left) => `Crystal cracking! ${left} taps left.`,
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
const ENERGY_REFILL_MS = 10000; // +1 energy every 10 seconds
const today = () => new Date().toISOString().slice(0, 10);

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch { return {}; }
}
const state = Object.assign(
  { points: 0, usdt: 0, testPi: 5, toolLevel: 0, boxClaimed: false, lastSpin: "", lastSpinAt: 0, pixelLastClaimAt: 0, pixelBoostUntil: 0, daily: { date: "", digs: 0, spun: false, tasksDone: [] }, energy: MAX_ENERGY, ores: { silver: 0, gold: 0, crystal: 0 }, crystalHp: 5, crystalMax: 5, digs: 0, best: 0, streak: 0, lastCheckin: "", questsDone: [], lang: "id", energyAt: Date.now(), username: "", uid: "", authMode: "" },
  load()
);
// Energy refills +1 every 10 seconds. Keep the remainder so the
// countdown is honest and tapping never resets the refill timer.
function applyEnergyRefill(now = Date.now()) {
  state.energy = Math.max(0, Math.min(MAX_ENERGY, Number(state.energy) || 0));
  if (!Number.isFinite(state.energyAt) || state.energyAt > now) state.energyAt = now;
  if (state.energy >= MAX_ENERGY) { state.energyAt = now; return false; }
  const refilled = Math.floor((now - state.energyAt) / ENERGY_REFILL_MS);
  if (refilled <= 0) return false;
  state.energy = Math.min(MAX_ENERGY, state.energy + refilled);
  state.energyAt = state.energy >= MAX_ENERGY ? now : state.energyAt + refilled * ENERGY_REFILL_MS;
  return true;
}
applyEnergyRefill();
// Existing Pi players keep their identity; everyone else starts unchosen
// and may pick Guest (full play, local progress) or Pi login anytime.
if (state.authMode !== "guest" && state.authMode !== "pi") {
  state.authMode = state.username || state.uid ? "pi" : "";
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
const HIT_WORDS = ["POW!", "CRACK!", "BANG!", "SMASH!"];
const ORE_TYPES = [
  { key: "silver", icon: "🥈", rate: 5, chance: 0.55 },
  { key: "gold", icon: "🥇", rate: 15, chance: 0.85 },
  { key: "crystal", icon: "💎", rate: 30, chance: 1 },
];
const EPOCH_MS = 6 * 60 * 60 * 1000;
if (!state.ores || typeof state.ores !== "object") state.ores = { silver: 0, gold: 0, crystal: 0 };
for (const o of ORE_TYPES) state.ores[o.key] = Number(state.ores[o.key] || 0);
if (!state.crystalMax || state.crystalMax < 1) state.crystalMax = 5;
if (!state.crystalHp || state.crystalHp < 1 || state.crystalHp > state.crystalMax) state.crystalHp = state.crystalMax;
const oreTotal = () => ORE_TYPES.reduce((sum, o) => sum + state.ores[o.key], 0);
const oreValue = () => ORE_TYPES.reduce((sum, o) => sum + state.ores[o.key] * o.rate, 0);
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
  return h > 0 ? `${h}j ${m}m ${sec}d` : m > 0 ? `${m}m ${sec}d` : `${sec}d`;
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
  const eBuy = $("#energy-buy"), eClaim = $("#energy-claim"), eStatus = $("#energy-reload-status");
  if (eBuy) { eBuy.textContent = t().energyBuy(PIXEL_PRICE_PI); eBuy.disabled = state.testPi < PIXEL_PRICE_PI; }
  if (eClaim) { eClaim.textContent = pw > 0 ? `${t().energyClaim} ${fmtWait(pw)}` : t().energyClaim; eClaim.disabled = pw > 0; }
  if (eStatus) eStatus.textContent = `${t().energyReload}: ${pw > 0 ? t().energyClaimWait(fmtWait(pw)) : t().energyClaimReady}`;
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
  const isGuest = state.authMode === "guest";
  const isPi = state.authMode === "pi";
  $("#profile-mode").textContent = isGuest ? t().guestMode : isPi ? t().loginPiAccount : t().notChosen;
  $("#profile-username").textContent = isPi ? state.username || t().notLoggedIn : isGuest ? t().guestLabel : t().notLoggedIn;
  $("#profile-uid").textContent = isPi ? state.uid || "—" : "—";
  $("#login").textContent = isPi && state.username ? state.username : t().loginPiAccount;
  $("#login").setAttribute("aria-pressed", String(isPi));
  $("#guest").setAttribute("aria-pressed", String(isGuest));
  $("#profile-guest").setAttribute("aria-pressed", String(isGuest));
  $("#profile-pi").setAttribute("aria-pressed", String(isPi));
  $("#login-choice").hidden = isGuest || isPi;
  $("#points").textContent = state.points.toLocaleString();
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
  $("#ore-count").textContent = oreTotal();
  const exchangeBtn = $("#exchange-ore");
  if (exchangeBtn) {
    exchangeBtn.disabled = oreTotal() <= 0;
    exchangeBtn.textContent = oreTotal() > 0 ? `${t().exchangeOre} (${oreTotal()} → ${oreValue()} BG)` : t().exchangeOre;
  }
  const damage = state.crystalMax - state.crystalHp;
  const cracks = $("#crystal-cracks");
  if (cracks) cracks.dataset.stage = damage <= 0 ? "0" : damage < state.crystalMax / 3 ? "1" : damage < (state.crystalMax * 2) / 3 ? "2" : "3";
  renderCooldowns();
  $("#energy").textContent = `${state.energy}/${MAX_ENERGY}`;
  $("#energy-bar").style.width = `${(state.energy / MAX_ENERGY) * 100}%`;
  const refillEl = $("#energy-refill");
  if (refillEl) {
    if (state.energy >= MAX_ENERGY) refillEl.textContent = t().energyFull;
    else {
      const leftMs = Math.max(0, state.energyAt + ENERGY_REFILL_MS - Date.now());
      refillEl.textContent = t().energyRefill(`${Math.ceil(leftMs / 1000)}d`);
    }
  }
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

// Background is intentionally static (Tatang feedback): no parallax.
// Only the miner body/arms and pickaxe move during wind-up and strike.

// Digging: tap the crystal several times (POW/CRACK/BANG/SMASH), it cracks
// then breaks into ore (silver/gold/crystal) shown in an "ore obtained"
// popup. Ore is exchanged for simulation BG points with the Tukarkan button.
let hitIndex = 0;
function strikeMine() {
  if (!$("#ore-popup").hidden) return;
  applyEnergyRefill();
  const lowEnergy = state.energy <= 0;
  if (!lowEnergy) {
    if (state.energy >= MAX_ENERGY) state.energyAt = Date.now();
    state.energy -= 1;
  }
  state.digs += 1;
  state.daily.digs += 1;
  state.crystalHp -= 1;
  const pow = $("#pow");
  if (pow) pow.textContent = HIT_WORDS[hitIndex++ % HIT_WORDS.length];
  const mine = $("#dig");
  mine.classList.remove("hit"); void mine.offsetWidth; mine.classList.add("hit");
  if (state.crystalHp > 0) {
    $("#dig-result").textContent = lowEnergy ? `${t().noEnergy} ${t().crystalHits(state.crystalHp)}` : t().crystalHits(state.crystalHp);
    save(); render();
    return;
  }
  // Crystal breaks: roll ore type, quantity scales with tap power.
  const roll = Math.random();
  const ore = ORE_TYPES.find((o) => roll < o.chance) || ORE_TYPES[0];
  const qty = lowEnergy ? 1 : (1 + Math.floor(Math.random() * 3)) * tapPower(); // energi 0: bijih kecil saja
  state.ores[ore.key] += qty;
  state.best = Math.max(state.best, qty * ore.rate);
  state.crystalMax = 4 + Math.floor(Math.random() * 4); // next crystal: 4-7 taps
  state.crystalHp = state.crystalMax;
  mine.classList.remove("break"); void mine.offsetWidth; mine.classList.add("break");
  $("#ore-popup-icon").textContent = ore.icon;
  $("#ore-popup-text").textContent = t().oreGot(t().oreNames[ore.key], qty);
  $("#ore-popup").hidden = false;
  $("#dig-result").textContent = t().oreGot(t().oreNames[ore.key], qty);
  save(); render();
}
// Hold to wind up (ancang-ancang): press and hold, body/arms/pickaxe pull
// back; release to strike. A quick tap still strikes once. Keyboard click
// (no pointer) also strikes via the click fallback below.
let holdStartedAt = 0;
let lastPointerStrikeAt = 0;
const digBtn = $("#dig");
digBtn.addEventListener("pointerdown", (event) => {
  if (!$("#ore-popup").hidden) return;
  holdStartedAt = Date.now();
  digBtn.classList.add("winding");
  digBtn.setPointerCapture?.(event.pointerId);
});
function endHold(strike) {
  if (!holdStartedAt) return;
  const heldMs = Date.now() - holdStartedAt;
  holdStartedAt = 0;
  digBtn.classList.remove("winding");
  if (!strike) return;
  digBtn.classList.toggle("charged", heldMs >= 450);
  lastPointerStrikeAt = Date.now();
  strikeMine();
  setTimeout(() => digBtn.classList.remove("charged"), 500);
}
digBtn.addEventListener("pointerup", () => endHold(true));
digBtn.addEventListener("pointercancel", () => endHold(false));
digBtn.addEventListener("contextmenu", (event) => event.preventDefault());
digBtn.addEventListener("click", () => {
  if (Date.now() - lastPointerStrikeAt < 400) return; // already struck on pointerup
  strikeMine();
});
$("#ore-popup-close").addEventListener("click", () => { $("#ore-popup").hidden = true; });
$("#exchange-ore").addEventListener("click", () => {
  const total = oreTotal();
  if (total <= 0) { $("#dig-result").textContent = t().noOre; return; }
  const points = oreValue();
  state.points += points;
  state.ores = { silver: 0, gold: 0, crystal: 0 };
  $("#dig-result").textContent = t().exchanged(total, points);
  save(); render();
});

// Epoch timer: 6-hour epochs with a live countdown.
function renderEpoch() {
  const now = Date.now();
  const epoch = Math.floor(now / EPOCH_MS);
  const left = EPOCH_MS - (now % EPOCH_MS);
  const s = Math.floor(left / 1000);
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  const num = $("#epoch-number"), timer = $("#epoch-timer");
  if (num) num.textContent = (epoch % 1000) + 1;
  if (timer) timer.textContent = `${hh}:${mm}:${ss}`;
}
renderEpoch();
setInterval(() => {
  renderEpoch();
  if (applyEnergyRefill()) { save(); render(); return; }
  const refillEl = $("#energy-refill");
  if (refillEl && state.energy < MAX_ENERGY) {
    const leftMs = Math.max(0, state.energyAt + ENERGY_REFILL_MS - Date.now());
    refillEl.textContent = t().energyRefill(`${Math.ceil(leftMs / 1000)}d`);
  }
}, 1000);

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
  Object.assign(state, { points: 0, usdt: 0, testPi: 5, toolLevel: 0, boxClaimed: false, lastSpin: "", lastSpinAt: 0, pixelLastClaimAt: 0, pixelBoostUntil: 0, daily: { date: today(), digs: 0, spun: false, tasksDone: [] }, energy: MAX_ENERGY, ores: { silver: 0, gold: 0, crystal: 0 }, crystalHp: 5, crystalMax: 5, digs: 0, best: 0, streak: 0, lastCheckin: "", questsDone: [], energyAt: Date.now() });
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
function grantPixelPack(source) {
  state.energy = MAX_ENERGY;
  state.energyAt = Date.now();
  // Only the free claim starts the 6-hour cooldown; Buy stays available
  // anytime with local Test Pi and never locks the player out.
  if (source === "claim") state.pixelLastClaimAt = Date.now();
  state.pixelBoostUntil = Date.now() + PIXEL_COOLDOWN_MS;
  $("#pixel-result").textContent = t().pixelGot;
  const digResult = $("#dig-result");
  if (digResult) digResult.textContent = t().pixelGot;
  save(); render();
}
function buyPixelPack() {
  if (state.testPi < PIXEL_PRICE_PI) { $("#pixel-result").textContent = t().notEnough; const d = $("#dig-result"); if (d) d.textContent = t().notEnough; return; }
  state.testPi -= PIXEL_PRICE_PI;
  grantPixelPack("buy");
}
function claimPixelPack() {
  if (pixelWaitMs() > 0) { $("#pixel-result").textContent = t().pixelWait(fmtWait(pixelWaitMs())); renderCooldowns(); return; }
  grantPixelPack("claim");
}
$("#pixel-buy").addEventListener("click", buyPixelPack);
$("#pixel-claim").addEventListener("click", claimPixelPack);
$("#energy-buy").addEventListener("click", buyPixelPack);
$("#energy-claim").addEventListener("click", claimPixelPack);
setInterval(renderCooldowns, 1000);

$("#lang").addEventListener("click", () => {
  state.lang = state.lang === "id" ? "en" : "id";
  save(); render(); renderAuthStatus();
});
$("#language-select").addEventListener("change", (event) => {
  state.lang = event.target.value === "en" ? "en" : "id";
  save(); render(); renderAuthStatus();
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

// Pi login, same pattern as AgentPay Wallet:
// sandbox:true only on localhost / Pi Sandbox, off on deployed frontend.
const inSandbox =
  location.hostname === "localhost" ||
  location.hostname === "127.0.0.1" ||
  location.hostname.endsWith(".minepi.com");
const authStatus = $("#auth-status");
if (window.Pi) {
  window.Pi.init({ version: "2.0", sandbox: inSandbox });
}
function renderAuthStatus() {
  if (state.authMode === "guest") authStatus.textContent = t().guestPlaying;
  else if (state.authMode === "pi") authStatus.textContent = t().loginOk(state.username || state.uid || "Pi");
  else authStatus.textContent = window.Pi ? t().chooseLoginNote : `${t().chooseLoginNote} ${t().sdkMissing}`;
}
function loginGuest() {
  // Guest plays the full game with no Pi login; progress stays in the
  // same local state, so switching to Pi later keeps everything.
  state.authMode = "guest";
  save(); render();
  authStatus.textContent = t().guestPlaying;
}
async function loginPi() {
  if (!window.Pi) { authStatus.textContent = t().sdkMissing; return; }
  authStatus.textContent = t().asking;
  try {
    const auth = await Promise.race([
      window.Pi.authenticate(["username"], () => {}),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout 30s")), 30000)),
    ]);
    // Verify the access token server-side (Worker checks it against the
    // Pi Platform API /me endpoint). The token is sent once for this
    // check and is never stored or displayed.
    const verifyRes = await fetch("/api/auth/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ accessToken: auth.accessToken }),
    });
    if (verifyRes.status === 401) throw new Error(t().tokenInvalid);
    if (!verifyRes.ok) throw new Error(`verify ${verifyRes.status}`);
    const verified = await verifyRes.json();
    if (!verified.authenticated) throw new Error(t().tokenInvalid);
    // Server-verified identity wins over the SDK payload.
    state.username = verified.username || auth.user?.username || "";
    state.uid = verified.uid || auth.user?.uid || "";
    state.authMode = "pi";
    save(); render();
    authStatus.textContent = t().loginOk(state.username || state.uid || "Pi");
  } catch (error) {
    authStatus.textContent = t().loginFail(error.message || error);
  }
}
$("#login").addEventListener("click", loginPi);
$("#choose-pi").addEventListener("click", loginPi);
$("#profile-pi").addEventListener("click", loginPi);
$("#guest").addEventListener("click", loginGuest);
$("#choose-guest").addEventListener("click", loginGuest);
$("#profile-guest").addEventListener("click", loginGuest);
renderAuthStatus();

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
