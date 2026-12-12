# Jurnal Informatika Indonesia — SINTA 1–4

Direktori sederhana untuk membantu mahasiswa, peneliti, dan akademisi menemukan
jurnal bidang **Teknik Informatika, Ilmu Komputer, Sistem Informasi, dan teknologi
terkait** di Indonesia.

## Website

https://arezyhs.github.io/jurnal-sinta/

## Isi direktori

Setiap entri menampilkan:

- nama jurnal dan penerbit;
- P-ISSN dan E-ISSN;
- fokus dan ruang lingkup;
- peringkat akreditasi SINTA;
- status indeksasi Scopus dan kuartil SCImago;
- frekuensi dan bulan terbit;
- informasi biaya publikasi/APC jika tersedia; dan
- tautan resmi jurnal serta profil SINTA.

Saat ini terdapat **59 jurnal** SINTA 1–4, dengan urutan alfabetis berdasarkan
nama jurnal. Data terakhir diperbarui pada **12 Desember 2026, 18.31 WIB**.

## Menjalankan secara lokal

Situs ini dibuat dengan HTML, CSS, dan JavaScript tanpa framework.

```bash
npx serve .
# atau
python -m http.server 8080
```

Kemudian buka alamat lokal yang ditampilkan oleh server.

## Struktur utama

```text
.
├── index.html
├── styles.css
├── app.js
└── data/
    ├── journals.json   # sumber data utama
    ├── journals.js     # data yang digunakan halaman
    └── meta.json       # waktu pembaruan data
```

Jika data di `data/journals.json` atau `data/meta.json` diubah, buat ulang file
`data/journals.js` dengan perintah berikut:

```bash
node scripts/build-data.mjs
```

## Sumber dan catatan

Data dirangkum dari profil SINTA, situs resmi jurnal, laman penerbit/indeksasi,
SCImago Journal & Country Rank, Crossref, DOAJ, dan sumber pendukung lain jika
diperlukan.

## Status Scopus

Kuartil yang ditampilkan adalah **best quartile SCImago 2025** (data berbasis
Scopus), bukan peringkat SINTA. Per 12 Desember 2026:

- 14 jurnal terindeks Scopus aktif (Q2–Q4);
- 3 jurnal ditandai *discontinued* oleh Scopus sejak 2025;
- 42 jurnal tidak ditemukan pada penelusuran SCImago/Scopus berdasarkan ISSN.

Dua jurnal SINTA 2 yang terindeks Scopus aktif adalah **JISEBI (Q2)** dan
**Jurnal RESTI (Q3)**. Badge Scopus aktif dan *discontinued* memiliki tautan bukti
ke halaman SCImago jurnal terkait. Status “tidak terindeks” berarti jurnal tidak
ditemukan pada daftar SCImago Indonesia (315 jurnal, data Scopus 2025), bukan
hasil tebakan. Status yang belum dapat dipastikan tetap ditampilkan sebagai
**belum terverifikasi**.

Peringkat SINTA, jadwal terbit, dan biaya publikasi dapat berubah. Selalu periksa
situs resmi jurnal sebelum mengirimkan naskah.
