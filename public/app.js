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
  { points: 0, energy: MAX_ENERGY, digs: 0, best: 0, streak: 0, lastCheckin: "", questsDone: [], lang: "id", energyAt: Date.now(), username: "", uid: "" },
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

function questReady(i) {
  if (state.questsDone.includes(i)) return false;
  if (i === 0) return state.digs >= 10;
  if (i === 1) return state.streak >= 1;
  if (i === 2) return state.best >= 25;
  return true; // sample follow quest: claimable example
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
  $("#quests").innerHTML = t().quests.map(([title, desc, reward], i) => `
    <div class="quest"><div><b>${title}</b><small>${desc} · +${reward} BG</small></div>
    <button type="button" data-quest="${i}" ${questReady(i) ? "" : "disabled"}>${state.questsDone.includes(i) ? t().claimed : t().claim}</button></div>`
  ).join("");
  document.querySelectorAll("[data-quest]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.quest);
      if (!questReady(i)) return;
      state.questsDone.push(i);
      state.points += t().quests[i][2];
      save(); render();
    })
  );
}

// Digging: random simulated find, energy cost 1.
$("#dig").addEventListener("click", () => {
  if (state.energy <= 0) { $("#dig-result").textContent = t().noEnergy; return; }
  state.energy -= 1;
  state.energyAt = Date.now();
  state.digs += 1;
  const roll = Math.random();
  const found = roll < 0.6 ? 1 + Math.floor(Math.random() * 5)
    : roll < 0.9 ? 6 + Math.floor(Math.random() * 15)
    : 21 + Math.floor(Math.random() * 30);
  state.points += found;
  state.best = Math.max(state.best, found);
  $("#dig-result").textContent = t().found(found);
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
  Object.assign(state, { points: 0, energy: MAX_ENERGY, digs: 0, best: 0, streak: 0, lastCheckin: "", questsDone: [] });
  save(); render();
});

$("#lang").addEventListener("click", () => {
  state.lang = state.lang === "id" ? "en" : "id";
  save(); render();
});
$("#language-select").addEventListener("change", (event) => {
  state.lang = event.target.value === "en" ? "en" : "id";
  save(); render();
});

document.querySelectorAll(".bottomnav button").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".bottomnav button").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === btn.dataset.panel));
  })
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
