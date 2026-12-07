# Bond Gold — Pi Testnet

Prototipe aplikasi kedua Pi Next: game **tap-to-earn gali harta karun** bertema Bond Gold.

**Demo live:** https://bond-gold-pi.art33759.workers.dev/

**Video demo:** https://youtube.com/shorts/uzjL_9FPeas
(AgentPay Wallet + Bond Gold, Pi Testnet)

> **Disclaimer:** Testnet/simulation only — no real funds. Poin Bond Gold (BG) hanya **simulasi dan hiburan**. Bukan uang, bukan token, dan **tidak dijamin bisa ditukar Pi** atau aset apa pun. Jangan kirim Pi/aset asli ke aplikasi ini.

## Fitur

- **Tambang** — tampilan terowongan kristal **pseudo-3D berlapis** karya orisinal CSS/SVG (perspektif, kedalaman berlapis, bayangan, cahaya lentera statis, aura kristal statis, nugget emas berfaset + serpihan rubi, miner sedikit lebih kecil; background diam total tanpa parallax/efek animasi berat supaya ringan di HP — hanya miner dan pickaxe yang bergerak — pseudo-3D web, bukan grafik PS5), karakter penambang detail memegang **pickaxe pixel dengan kedua tangan**, scene tambang **penuh sampai bawah layar** tanpa ruang kosong, karakter ikut gerak menambang (badan/lengan/pickaxe berayun), **tekan tahan untuk ancang-ancang lalu lepas menghantam**, ketuk kristal beberapa kali (**POW/CRACK/BANG/SMASH**), kristal retak lalu pecah jadi bijih perak/emas/kristal dengan popup **Bijih diperoleh** (tombol Tutup), HUD energi/bijih/poin/Test Pi, tombol **Tukarkan** bijih jadi poin BG simulasi, timer **Epoch** berjalan, energi 50 (terisi +1 tiap 10 detik dengan countdown refill jelas; energi 0 tetap bisa menambang dengan bijih kecil, tidak terkunci total)
- **Tugas harian + login harian** — menambang 10x, check-in, spin, claim box; runtutan 7 hari
- **Spin** — berisi poin, USDT testnet contoh, dan Test Pi; **cooldown 24 jam** setelah spin. Bukan hadiah asli/uang
- **Reload energi / Paket Pixel** — tombol reload energi penuh tampil di layar tambang: **Buy 0,5 Test Pi testnet lokal kapan saja** atau **klaim gratis dengan countdown cooldown 6 jam** yang jelas (buy tidak memulai cooldown klaim gratis); energi penuh + Pixel Pickaxe boost +1 tap 6 jam, dan energi 0 tetap bisa menambang bijih kecil sehingga tidak terkunci total tanpa pilihan
- **Box & alat mining** — box claim pertama dapat gacha alat tap **Bronze Pickaxe**; upgrade Silver/Gold/Diamond bisa buy pakai poin simulasi atau Test Pi testnet lokal, kekuatan tap naik
- **Check-in harian** — runtutan 7 hari, hadiah poin naik
- **Loading awal** — animasi logo sedang menggali harta dengan progress bar sampai penuh, lalu masuk game
- **Login Guest atau Masuk akun Pi** — Guest bisa **main penuh tanpa login Pi** dengan label **Mode Guest** jelas; progres tersimpan lokal dan bisa pindah login Pi kapan saja tanpa kehilangan progres
- **Profil** — mode akun (Guest/Pi), username + UID Pi setelah login Pi, poin, total galian, temuan terbesar, reset lokal
- **Pengaturan** — bahasa **ID/EN**, tautan **Lisensi**, **Privacy**, **Terms**
- **Login Pi** — Pi SDK pola AgentPay Wallet di Pi Browser (`sandbox: true` hanya di localhost/Pi Sandbox; mati di frontend terdeploy). Setelah auth, access token diverifikasi server-side lewat `POST /api/auth/verify` (Worker mengecek ke Pi Platform API `/v2/me`); username/UID terverifikasi tampil di Profil, token tidak disimpan/ditampilkan.
- UI mobile kompak, layar tambang lebar dan tinggi penuh sampai bawah layar, menu Spin/Misi/Alat/Profil di pinggir **kiri** layar supaya area nambang terlihat, tanpa scroll panjang
- State permainan lokal di `localStorage` browser

## Jalan lokal

```bash
npm run dev   # http://localhost:3001
npm test      # cek file + sintaks JS + disclaimer
```

## Deploy

- Live di Cloudflare Workers: https://bond-gold-pi.art33759.workers.dev/ (`wrangler.toml`: Worker `bond-gold-pi`, aset `./public`, `run_worker_first = true` supaya `/api/auth/verify` dan `/health` ditangani Worker)
- Alternatif Cloudflare Pages: Framework preset **None**, build command kosong, output directory `public`.
- Target domain rencana: `app.bondgold.dev` — **belum dibeli/didaftarkan**, perlu DNS sendiri sebelum custom domain dipasang.
- Setelah deploy: daftarkan app di Pi Developers (Staging/Testnet), isi frontend URL, lalu verifikasi domain seperti AgentPay Wallet. File `validation-key.txt` Bond Gold sudah terpasang dari portal Pi untuk verifikasi domain.

## Struktur

```
public/index.html   UI tambang + panel Gali/Tugas/Spin/Alat/Profil
public/app.js       logika game + login Pi terverifikasi server + ID/EN
public/styles.css   tema Bond Gold mobile
public/license.html, privacy.html, terms.html, _headers (CSP)
worker/src/index.js Cloudflare Worker: aset public + /api/auth/verify + /health
worker/test/        tes Worker lokal (mock Pi /me)
wrangler.toml       konfigurasi Worker bond-gold-pi (assets ./public)
LICENSE             MIT, Copyright (c) 2026 Tatang Agus Rudiansyah
tests/check.mjs     tes lokal sederhana
```

## Batasan jujur

- Testnet/simulasi saja; pembayaran Pi belum aktif (`/health` melaporkan `payments_enabled: false`), tidak ada token BG on-chain
- Belum masuk Pi Directory; backend hanya verifikasi login Pi, state game tetap lokal
- Poin tidak bisa ditukar dan tidak dijanjikan bernilai apa pun
