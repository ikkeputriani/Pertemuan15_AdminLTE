# PanelKita — Angular 21 + AdminLTE

Contoh dashboard admin berbasis Angular 21 yang menggunakan tampilan AdminLTE 3.2. Sidebar menggunakan menu aplikasi sendiri, bukan menu contoh bawaan AdminLTE. Navigasi dan state sidebar dikelola oleh Angular; jQuery tidak digunakan untuk mengendalikan komponen.

## Menu sidebar

- Dashboard
- Data Pengguna
- Data Produk
- Kategori
- Transaksi
- Laporan
- Pengaturan

Menu di atas adalah menu yang digunakan untuk project ini; aplikasi tidak bergantung pada daftar menu dari project sebelumnya.

## Persyaratan

- Node.js 20.19+ atau 22.12+
- npm

## Menjalankan aplikasi

```bash
npm install --legacy-peer-deps --ignore-scripts
npm start
```

Buka `http://localhost:4200`.

## Build dan test

```bash
npm run build
npm test -- --watch=false
```

## Struktur fitur

- `src/app/app.html` — layout AdminLTE, navbar, dan sidebar.
- `src/app/app.routes.ts` — konfigurasi route Angular.
- `src/app/pages/dashboard-page.ts` — kartu ringkasan, grafik aktivitas, aktivitas terbaru, dan transaksi terbaru.
- `src/app/pages/management-page.ts` — halaman data pengguna, produk, kategori, transaksi, laporan, dan pengaturan.
- `src/styles.scss` — import aset AdminLTE serta penyesuaian tampilan dan responsivitas.

Data pada dashboard dan tabel saat ini merupakan data contoh frontend. Tombol aksi dan pencarian belum terhubung ke backend.

## Referensi

- Video integrasi AdminLTE 3.2 dengan Angular: https://youtu.be/hxlxe5mIuJU
- AdminLTE 3.2: https://adminlte.io/
