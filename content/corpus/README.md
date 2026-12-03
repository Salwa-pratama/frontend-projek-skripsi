# Korpus Python Indonesia (PyJourney)

Korpus materi belajar Python berbahasa Indonesia yang disusun dari dokumentasi
resmi CPython. Setiap node pada jalur belajar mewakili **satu section H2 resmi**
sehingga materi tetap dapat dilacak ke sumber aslinya.

## Sumber & atribusi

| Item                | Nilai                                                              |
| ------------------- | ------------------------------------------------------------------ |
| Dokumentasi sumber  | Python 3.13 (`https://docs.python.org/3.13/`)                      |
| Versi Python        | 3.13.7                                                             |
| Repositori CPython  | `https://github.com/python/cpython/tree/v3.13.7/Doc`               |
| Tarball sumber      | `https://www.python.org/ftp/python/3.13.7/Python-3.13.7.tar.xz`    |
| SHA-256 tarball     | `5462f9099dfd30e238def83c71d91897d8caa5ff6ebc7a50f14d4802cdaaa79a` |
| Sphinx              | 8.2.3, builder `sphinx-build -b json`                              |
| Lisensi dokumentasi | PSF License Agreement (`https://docs.python.org/3/license.html`)   |

Teks asli dokumentasi Python adalah milik Python Software Foundation dan
dirilis di bawah PSF License Agreement. Korpus ini adalah terjemahan Indonesia
yang disusun untuk kebutuhan penelitian skripsi; teks Inggris aslinya tetap
menjadi acuan.

Terminologi mengikuti glosarium proyek terjemahan resmi
[`python-docs-id`](https://github.com/python/python-docs-id). Terjemahan di
korpus ini **bukan** salinan keluaran `python-docs-id`; terjemahan disusun ulang
secara manual agar konsisten dan bebas dari campuran bahasa.

## Struktur direktori

```
content/corpus/
├── _en/                     # hasil ekstraksi Inggris yang bersih (perantara)
│   └── <slug>.json
├── _id/                     # overlay terjemahan (hand-authored)
│   ├── <slug>.json          # kunci blok -> teks Indonesia
│   ├── _code_comments.json  # kamus komentar kode
│   └── _missing.json        # laporan kunci yang belum diterjemahkan
├── <slug>.json              # korpus final per bab (dipakai aplikasi)
├── index.json               # daftar bab + section untuk jalur belajar
└── passages.jsonl           # passage siap pakai untuk GPL / IR
```

Bab final: `variabel-dan-tipe-data`, `percabangan`, `perulangan`, `fungsi`,
`list-dan-dictionary`.

## Pipeline

```bash
# 1. Ekstrak HTML Sphinx -> blok bersih + pecah per section H2
python3 tools/corpus/extract.py

# 2. Terapkan overlay terjemahan + kamus komentar kode
python3 tools/corpus/build.py

# 3. Validasi cakupan (gagal jika ada kunci belum diterjemahkan)
python3 tools/corpus/build.py --check

# 4. Tulis daftar kunci yang belum diterjemahkan ke _id/_missing.json
python3 tools/corpus/build.py --report
```

Ringkasan alur:

```
content/generated/chapters_backup_en/*.json   (HTML Sphinx, Inggris)
        │  extract.py
        ▼
content/corpus/_en/<slug>.json                (blok bersih, id stabil)
        │  build.py + _id/<slug>.json + _id/_code_comments.json
        ▼
content/corpus/<slug>.json                    (final, Indonesia)
content/corpus/index.json                     (jalur belajar)
content/corpus/passages.jsonl                 (dataset passage)
```

Kode contoh **tidak pernah ditulis ulang**. Komentar di dalam kode
diterjemahkan melalui kamus `_code_comments.json` dengan kunci berupa string
komentar aslinya, sehingga isi program tetap identik dengan sumber resmi.

## Skema blok

Bab:

```jsonc
{
  "slug": "variabel-dan-tipe-data",
  "order": 1,
  "title": "Variabel & Tipe Data",
  "subtitle": "...",
  "phase": "Fondasi",
  "docVersion": "3.13",
  "sectionCount": 7,
  "blockCount": 96,
  "wordCount": 2595,
  "sections": [/* ... */],
}
```

Section:

```jsonc
{
  "id": "numbers",
  "title": "Bilangan",
  "source": {
    "doc": "tutorial/introduction",
    "docTitle": "An Informal Introduction to Python",
    "url": "https://docs.python.org/3.13/tutorial/introduction.html#numbers",
  },
  "blockCount": 17,
  "wordCount": 312,
  "blocks": [/* ... */],
}
```

Tipe blok: `heading`, `paragraph`, `code`, `list`, `definition`, `table`,
`admonition`, `note`, `quote`, `separator`.

Teks memakai Markdown ringan:

- inline code di dalam backtick: `` `print()` ``
- miring: `*teks*`
- tebal: `**teks**`

Tidak ada HTML dekoratif Sphinx (anchor, `span`, `div`, kelas CSS) di korpus
final. Semua `id` blok stabil dan dipakai sebagai kunci terjemahan, misalnya
`numbers.4#md` atau `comparisons.2#cell.0.1`.

## Validasi

`python3 tools/corpus/build.py --check` memeriksa:

1. **missing** — semua kunci prosa, tabel, judul section, dan komentar kode
   sudah diterjemahkan.
2. **unknown_keys** — tidak ada kunci overlay yang tidak terpakai.
3. **English leftover** — heuristik kata Inggris pada prosa Indonesia,
   mengabaikan kata kunci Python (`for`, `while`, `and`, `not`, `is`, ...),
   blok kode, dan inline code.

Status saat ini: `missing=0 unknown_keys=0 english_markers=0` untuk kelima bab.

## Ekspor passage untuk GPL

`content/corpus/passages.jsonl` berisi satu baris JSON per section:

```jsonc
{
  "id": "list-dan-dictionary/mapping-types-dict",
  "chapter": "list-dan-dictionary",
  "chapterTitle": "List & Dictionary",
  "section": "mapping-types-dict",
  "sectionTitle": "Tipe Mapping — dict",
  "source": "https://docs.python.org/3.13/library/stdtypes.html#mapping-types-dict",
  "sourceDoc": "library/stdtypes",
  "text": "... passage bersih, kode dalam blok fenced ...",
}
```

Passage ini dirancang agar bisa langsung dipakai sebagai dokumen konteks pada
Generative Pseudo Labeling (GPL):

- satu passage = satu section resmi, sehingga metadata sumber dan judul bisa
  dipakai untuk membangkitkan pertanyaan yang dapat dilacak;
- `text` sudah berupa teks Indonesia yang bersih (tanpa HTML, tanpa penanda
  catatan kaki);
- `id`, `chapter`, `section`, dan `source` tersedia untuk menyimpan label dan
  melakukan evaluasi retrieval.

> Catatan: pelatihan GPL / fine-tuning sentence transformer **tidak** dijalankan
> dari repositori ini. File ini hanya menyiapkan korpus dan passage-nya.
