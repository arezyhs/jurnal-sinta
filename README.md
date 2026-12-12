# Jurnal Informatika Indonesia — SINTA 1–4

Situs statis minimalis berisi daftar jurnal informatika Indonesia yang terakreditasi
**SINTA 1–4** dan aktif menerbitkan. Setiap entri memuat penerbit, P-ISSN/E-ISSN,
fokus ruang lingkup, frekuensi terbit beserta bulannya, biaya publikasi (APC), dan
tautan resmi.

Data diperbarui **12 Desember 2026, 15.29 WIB** (59 jurnal). Seluruh entri diverifikasi
ulang terhadap profil SINTA dan situs resmi masing-masing jurnal pada tanggal tersebut.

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
  "updatedAt": "2026-12-12T15:29:39+07:00",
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
  "issueNote": "Terakhir terbit: Agustus 2025", // opsional, catatan status terbitan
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

Total **59 jurnal**, dengan penambahan terbaru difokuskan pada SINTA 1-2 bidang informatika/ilmu komputer.

- **SINTA 1 (15):** JOIN, IJECE, IJEECS, IJ-AI, JRC, TELKOMNIKA, Register, IJAIN, JICTRA, IJEEI, CommIT, BEEI, IJPEDS, IJRES, IJASEIT
- **SINTA 2 (29):** RESTI, JTIIK, JNTETI, JUITA, MATRIK, Kinetik, Lontar, JITK, ELTIKOM, Khazanah, Inovatif, JISEBI, EMITTER, JSINBIS, JIKI, JIKSI, JJKK, JUTIF, Teknimedia, JTI UIN Jakarta, JTISI, IJCCS, JENTIK, JANAPATI, INTENSIF, INFORM, JASIEK, UPGRADE, DECODE
- **SINTA 3 (11):** JuTISI, JUTI, JISKa, SISTEMASI, Infokom, JIKO, JTSI, IKOMTI, Biner, Computer Journal, Komtika
- **SINTA 4 (4):** JATIKA, JATI, Sinus, Infotek

> Catatan verifikasi 12 Desember 2026:
> - **Komtika** naik dari SINTA 4 ke **SINTA 3**.
> - **JurTI** turun ke SINTA 5 dan tidak menerbitkan artikel sejak 2024, sehingga dikeluarkan.
> - **JSISFOTEK** turun ke SINTA 5, sehingga dikeluarkan dari direktori SINTA 1–4.
> - **JIMP** tidak menerbitkan edisi baru sejak 2022/2023 (situs resmi dan SINTA), sehingga dikeluarkan.
> - **Lontar** tetap SINTA 2, tetapi belum menerbitkan edisi baru sejak Agustus 2025; status ini ditandai pada entri.
> - **JOIN** dipindahkan ke SINTA 1 mengikuti profil SINTA resmi (ID 1306) dan
>   halaman *About* jurnal; situs rujukan awal masih menampilkannya di SINTA 2.
> - Frekuensi **JRC** (6x: Jan/Mar/Mei/Jul/Sep/Nov), **TELKOMNIKA**
>   (6x: Feb/Apr/Jun/Agu/Okt/Des), **Infokom** (3x: Apr/Agu/Des), **JTSI**
>   (4x: Jan/Apr/Jul/Okt), dan **JIMP** (3x: Mar/Agu/Des) dikoreksi dari situs resmi.
> - **JICTRA** terbit 3x/tahun, tetapi bulan terbitnya tidak tetap sehingga bulan
>   dibiarkan belum terverifikasi.
> - **IKOMTI** hanya memiliki e-ISSN 2746-4237 (tidak ada P-ISSN).
> - **IJEEI** mencantumkan satu ISSN 2089-3272 (situs menuliskannya sebagai p-ISSN
>   dan e-ISSN sekaligus); data disimpan sebagai e-ISSN.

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
