# Jurnal Informatika Indonesia — SINTA 1–4

Situs statis minimalis berisi daftar jurnal informatika Indonesia yang terakreditasi
**SINTA 1–4** dan aktif menerbitkan. Setiap entri memuat penerbit, P-ISSN/E-ISSN,
fokus ruang lingkup, frekuensi terbit beserta bulannya, biaya publikasi (APC), dan
tautan resmi.

Data diperbarui **12 Desember 2026, 14.33 WIB** (62 jurnal).

## Menjalankan

Situs ini murni HTML/CSS/JS tanpa build step.

- Buka `index.html` langsung di browser, **atau**
- Jalankan server lokal:

```bash
npx serve .
# atau
python -m http.server 8080
```

`index.html` memuat `data/journals.js` (data yang di-inline sebagai `window.JOURNALS`)
agar tetap bisa dibuka lewat `file://`. Versi JSON tersedia di `data/journals.json`
untuk konsumsi ulang.

## Struktur

```
.
├── index.html
├── styles.css
├── app.js
└── data/
    ├── journals.json   # sumber data utama
    ├── meta.json       # waktu pembaruan (updatedAt) & zona waktu
    └── journals.js     # hasil generate dari journals.json + meta.json
```

Folder `scripts/` (scraper, verifikasi, build data) dan `scrape/` (cache halaman
mentah) hanya dipakai saat pengembangan dan **tidak disertakan di repo** —
keduanya masuk `.gitignore`.

Setelah mengubah `data/journals.json` atau `data/meta.json`, buat ulang
`data/journals.js` secara lokal:

```bash
node scripts/build-data.mjs
```

`meta.json` mengatur label **“Terakhir diperbarui”** yang tampil di header situs:

```json
{
  "updatedAt": "2026-12-12T14:33:39+07:00",
  "timezone": "Asia/Jakarta",
  "timezoneLabel": "WIB"
}
```

## Skema data

```jsonc
{
  "id": "join",
  "name": "JOIN: Jurnal Online Informatika",
  "publisher": "UIN Sunan Gunung Djati Bandung",
  "pissn": "2528-1682",
  "eissn": "2527-9165",
  "scope": "…",
  "rank": 1,                       // 1–4
  "frequency": {
    "count": 2,                    // edisi per tahun; null = belum terverifikasi
    "months": ["Juni", "Desember"],
    "verified": true
  },
  "apc": {
    "status": "paid",             // "paid" | "free" | "unknown"
    "amount": "IDR 5.000.000 / USD 325",
    "note": "…",
    "verified": true
  },
  "links": {
    "official": "https://…",
    "sinta": "https://…",          // opsional
    "doaj": "https://…"            // opsional
  }
}
```

## Cakupan

Total **62 jurnal**, dengan penambahan terbaru difokuskan pada SINTA 1-2 bidang informatika/ilmu komputer.

- **SINTA 1 (15):** JOIN, IJECE, IJEECS, IJ-AI, JRC, TELKOMNIKA, Register, IJAIN, JICTRA, IJEEI, CommIT, BEEI, IJPEDS, IJRES, IJASEIT
- **SINTA 2 (29):** RESTI, JTIIK, JNTETI, JUITA, MATRIK, Kinetik, Lontar, JITK, ELTIKOM, Khazanah, Inovatif, JISEBI, EMITTER, JSINBIS, JIKI, JIKSI, JJKK, JUTIF, Teknimedia, JTI UIN Jakarta, JTISI, IJCCS, JENTIK, JANAPATI, INTENSIF, INFORM, JASIEK, UPGRADE, DECODE
- **SINTA 3 (10):** JuTISI, JUTI, JISKa, SISTEMASI, Infokom, JIKO, JTSI, IKOMTI, Biner, Computer Journal
- **SINTA 4 (8):** JATIKA, JATI, Komtika, Sinus, Infotek, JIMP, JurTI, JSISFOTEK

> Catatan: JOIN dipindahkan ke SINTA 1 mengikuti profil SINTA resmi (ID 1306) dan
> halaman *About* jurnal; situs rujukan awal masih menampilkannya di SINTA 2.
> JurTI juga dikoreksi menjadi *Jurnal Teknologi Informasi*, Universitas Asahan —
> bukan Informatika Mulawarman seperti pada situs rujukan.

## Sumber & verifikasi

- Profil dan peringkat: SINTA (`sinta.kemdiktisaintek.go.id`)
- ISSN, APC, dan frekuensi: situs resmi tiap jurnal (OJS)
- Lintas-cek: DOAJ API (`doaj.org/api/search/journals/issn:<ISSN>`), Crossref API
- Situs yang memblokir akses langsung diverifikasi lewat arsip Wayback Machine

Field yang belum dapat dipastikan ditandai **belum terverifikasi** dan tidak diisi
dengan tebakan.

## Disclaimer

Peringkat akreditasi, frekuensi terbit, dan biaya publikasi dapat berubah
sewaktu-waktu. Selalu konfirmasi ke situs resmi jurnal sebelum mengirim naskah.
