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
- status indeksasi Scopus dan kuartil SCImago jika telah terverifikasi;
- frekuensi dan bulan terbit;
- informasi biaya publikasi/APC jika tersedia; dan
- tautan resmi jurnal serta profil SINTA.

Saat ini terdapat **59 jurnal** SINTA 1–4, dengan urutan alfabetis berdasarkan
nama jurnal. Data terakhir diperbarui pada **12 Desember 2026, 16.35 WIB**.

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
diperlukan. Badge Scopus memiliki tautan bukti pada entri terkait. Kuartil yang
ditampilkan adalah **best quartile SCImago 2025**, bukan peringkat SINTA.

Jurnal yang pernah terindeks tetapi ditandai *discontinued* tidak dihitung sebagai
Scopus aktif. Status yang belum dapat dipastikan ditampilkan sebagai **belum
terverifikasi**, bukan sebagai “tidak terindeks”.

Peringkat SINTA, jadwal terbit, dan biaya publikasi dapat berubah. Selalu periksa
situs resmi jurnal sebelum mengirimkan naskah.
