# IDS Visitor Monitoring System — Frontend

Frontend Visitor Monitoring System Inti Duta Surya yang di-hosting melalui **GitHub Pages**.
Backend tetap berjalan di Google Apps Script (Web App), dengan Google Sheets sebagai database dan Google Drive untuk foto.
Repository ini **hanya** berisi tampilan (HTML/CSS/JavaScript); tidak ada kode backend, data, atau kredensial.

## Isi repository

| File | Fungsi |
|---|---|
| `index.html` | Seluruh tampilan & logika halaman Visitor, Security, dan Admin (sama dengan versi Apps Script) |
| `config.js` | URL Web App Apps Script (`/exec`) yang dipanggil frontend |
| `.nojekyll` | Agar GitHub Pages menyajikan file apa adanya |

## Alamat halaman

Setelah GitHub Pages aktif:

- Visitor: `https://adminsystemgaspi.github.io/ids-visitor-monitoring-system/`
- Security: `https://adminsystemgaspi.github.io/ids-visitor-monitoring-system/?page=security`
- Admin: `https://adminsystemgaspi.github.io/ids-visitor-monitoring-system/?page=admin`

## Mengaktifkan GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.

## Cara kerja

Frontend memanggil backend dengan `POST` ke URL Web App (body JSON, `Content-Type: text/plain` agar tidak memicu preflight CORS).
Backend (`doPost`) menjalankan fungsi yang sama seperti sebelumnya dan membalas `{ ok, data }` atau `{ ok: false, error }`.
Seluruh validasi, login, dan hak akses tetap diperiksa di backend.

## Aturan keamanan repository ini (PUBLIC)

Jangan pernah menambahkan ke repository ini: kode backend (`.gs`), Spreadsheet ID, Folder ID, password, token, ekspor data spreadsheet, atau data visitor.
