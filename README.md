# Bond Gold — Pi Testnet

Prototipe aplikasi kedua Pi Next: game **tap-to-earn gali harta karun** bertema Bond Gold.

> **Disclaimer:** Poin Bond Gold (BG) hanya **simulasi dan hiburan**. Bukan uang, bukan token, dan **tidak dijamin bisa ditukar Pi** atau aset apa pun. Jangan kirim Pi/aset asli ke aplikasi ini.

## Fitur

- **Gali** — tombol gali besar, temuan poin acak, energi 50 (terisi 1/menit)
- **Check-in harian** — runtutan 7 hari, hadiah poin naik
- **Quest contoh** — gali 10x, check-in pertama, temuan besar, follow contoh (testnet, tidak wajib follow akun asli)
- **Loading awal** — animasi logo sedang menggali harta dengan progress bar sampai penuh, lalu masuk game
- **Profil** — username + UID Pi setelah login, poin, total galian, temuan terbesar, reset lokal
- **Pengaturan** — bahasa **ID/EN**, tautan **Lisensi**, **Privacy**, **Terms**
- **Login Pi** — Pi SDK pola AgentPay Wallet di Pi Browser (`sandbox: true` hanya di localhost/Pi Sandbox; mati di frontend terdeploy). Username tampil di Profil. Belum ada verifikasi token server-side.
- UI mobile kompak, menu bawah menonjol, tanpa scroll panjang
- State permainan lokal di `localStorage` browser

## Jalan lokal

```bash
npm run dev   # http://localhost:3001
npm test      # cek file + sintaks JS + disclaimer
```

## Deploy (Cloudflare Pages)

- Framework preset: **None**, build command: kosong, output directory: `public`
- Target domain rencana: `app.bondgold.dev` — **belum dibeli/didaftarkan**, perlu DNS Tatang sendiri sebelum custom domain dipasang. Sementara bisa pakai subdomain `*.pages.dev`.
- Setelah deploy: daftarkan app di Pi Developers (Staging/Testnet), isi frontend URL, lalu verifikasi domain (`validation-key.txt`) seperti AgentPay Wallet.

## Struktur

```
public/index.html   UI + panel Gali/Check-in/Quest/Profil
public/app.js       logika game + login Pi placeholder + ID/EN
public/styles.css   tema Bond Gold mobile
public/license.html, privacy.html, terms.html, _headers (CSP)
tests/check.mjs     tes lokal sederhana
```

## Batasan jujur

- Testnet/simulasi saja; pembayaran Pi belum aktif, tidak ada backend, tidak ada token BG on-chain
- Belum masuk Pi Directory; login belum terverifikasi server
- Poin tidak bisa ditukar dan tidak dijanjikan bernilai apa pun
