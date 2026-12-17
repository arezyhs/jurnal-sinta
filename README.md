# Jurnal Informatika Indonesia — SINTA 1–4

Direktori jurnal informatika Indonesia terakreditasi SINTA 1–4.

**Situs:** https://arezyhs.github.io/jurnal-sinta/

## Tentang

Workspace ini berisi situs statis untuk membantu menemukan jurnal informatika
Indonesia, lengkap dengan informasi singkat dan tautan resmi setiap jurnal.
Situs dibuat dengan HTML, CSS, dan JavaScript tanpa framework.

## Menjalankan secara lokal

```bash
npx serve .
```

Buka alamat yang ditampilkan. Data jurnal berada di folder `data/`.

## Pengembangan

Sumber data lokal tidak disimpan di repo. Jika perlu dipulihkan, jalankan
`node scripts/extract-data.mjs`, edit `data/journals.json`, lalu
`node scripts/build-data.mjs`. Situs dideploy otomatis lewat GitHub Actions.
Lihat `AGENTS.md` untuk catatan maintenance.

## Kredit

Dibuat oleh [arezyhs](https://github.com/arezyhs).
