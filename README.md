[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/nuz69/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/nuz69/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# KasRumah — Anggaran Keluarga Bulanan

KasRumah adalah aplikasi web pengelolaan anggaran keuangan rumah tangga v2 yang dirancang secara intuitif untuk membantu keluarga mencatat dan memantau keuangan bulanan. Aplikasi ini menyediakan halaman dashboard keuangan dengan **Skor Kesehatan Keuangan** dan pengingat tagihan, pencatatan transaksi lengkap (14 kategori, 60 transaksi) dengan fitur **Ekspor CSV**, Kalkulator finansial (aturan 50/30/20, Dana Darurat, Cicilan KPR/Kendaraan, acuan UMP 2026), target tabungan, serta laporan bulanan interaktif. Menyertakan data contoh untuk bulan November 2026 yang tersimpan dengan aman di `localStorage`.

## Fitur V2
- **Dashboard**: Ringkasan keuangan bulan berjalan, Skor Kesehatan Keuangan (0–100), chip perbandingan bulan lalu (MoM), tagihan segera jatuh tempo, status anggaran, dan visualisasi donat.
- **Transaksi**: Manajemen pencatatan pemasukan dan pengeluaran (14 kategori, 60 transaksi) lengkap dengan tombol **Unduh CSV**.
- **Kalkulator**: Simulasi aturan 50/30/20 dengan UMP provinsi, kalkulator Dana Darurat, kalkulator cicilan (KPR/Kendaraan), dan acuan UMP 2026.
- **Tagihan**: Pengingat tagihan rutin bulanan dengan status lunas dan jatuh tempo.
- **Target Tabungan**: Pemantauan progres tabungan untuk berbagai tujuan keluarga.
- **Laporan Bulanan**: Analisis arus kas bulanan interaktif (6 bulan terakhir) dengan tombol **Unduh CSV**.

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
- `app/format.js` - Utilitas pemformatan mata uang Rupiah, tanggal, dan unduh CSV
- `app/charts.js` - Grafik dan visualisasi data keuangan
- `app/views.js` - Komponen tampilan antarmuka (Dashboard, Transaksi, Anggaran, Tabungan, Laporan)
- `app/views2.js` - Komponen Kalkulator & Tagihan
- `app/main.js` - Logika utama aplikasi frontend
- `main.ts` - Skrip build untuk pembuatan dossier proyek

## Lisensi
MIT
