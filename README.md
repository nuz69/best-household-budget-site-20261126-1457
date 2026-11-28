[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/nuz69/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/nuz69/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# KasRumah — Anggaran Keluarga Bulanan

KasRumah adalah aplikasi web pengelolaan anggaran keuangan rumah tangga yang dirancang secara intuitif untuk membantu keluarga mencatat dan memantau keuangan bulanan. Aplikasi ini menyediakan halaman dashboard keuangan, pencatatan transaksi (pemasukan dan pengeluaran), alokasi anggaran metode 50/30/20, target tabungan, serta laporan bulanan interaktif. Menyertakan data contoh untuk bulan November 2026 yang tersimpan dengan aman di `localStorage`.

## Fitur
- **Dashboard**: Ringkasan keuangan bulan berjalan, status anggaran, dan visualisasi ringkas.
- **Transaksi**: Manajemen pencatatan transaksi masuk dan keluar beserta kategori dan catatan.
- **Anggaran 50/30/20**: Panduan alokasi keuangan untuk kebutuhan, keinginan, dan tabungan.
- **Target Tabungan**: Pemantauan progres tabungan untuk berbagai tujuan keluarga.
- **Laporan Bulanan**: Analisis rekapitulasi keuangan bulanan.

## Menjalankan
Jalankan server pengembangan lokal:
```bash
node serve.ts
```
Lalu buka [http://localhost:8080](http://localhost:8080) di browser Anda. (Gunakan `--port <n>` untuk port lain).

## Struktur
- `app/index.html` - Halaman utama aplikasi
- `app/style.css` - Lembar gaya CSS
- `app/data.js` - Manajemen data dan contoh data transaksi
- `app/format.js` - Utilitas pemformatan mata uang Rupiah dan tanggal
- `app/charts.js` - Grafik dan visualisasi data keuangan
- `app/views.js` - Komponen tampilan antarmuka
- `app/main.js` - Logika utama aplikasi frontend
- `main.ts` - Skrip build untuk pembuatan dossier proyek

## Lisensi
MIT
