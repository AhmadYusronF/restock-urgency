# Restock Urgency Decision Support

Sistem pendukung keputusan urgensi *restock* berbasis logika fuzzy Takagi-Sugeno Orde Nol untuk inventaris pakaian dan bal *thrift* (`pcs` / `pcs/bln`). Repositori ini merupakan **halaman utama publik (main hub)** yang menampung *landing page* statis sekaligus menautkan ke repositori pendamping: lab verifikasi Streamlit dan APK Android *offline-first* (`v2.0.0`).

**Paket Aturan:** `v2.0.0` · **Android:** `10+ (API 29)` · **Lab:** Python / Streamlit · **Hub:** Astro 5

## Ekosistem & Layanan Aktif

| Platform | Repositori | Tujuan | Tautan Aktif / Unduhan |
| --- | --- | --- | --- |
| **Halaman Utama (Landing Hub)** *(repo ini)* | `restock-urgency` | Gambaran editorial statis, panduan `S04`, halaman Syarat Penggunaan & Privasi | `https://restock-urgency.vercel.app/` |
| **Lab Streamlit** | `restock-urgency-streamlit` | Workbench inferensi fuzzy interaktif, eksplorasi sensitivitas, evaluasi `33:15` | `https://restock-urgency-app-ljwpqntgmdgnesambpxthe.streamlit.app/` |
| **APK Android** | `restock-urgency-flutter` | Kalkulator toko *offline-first* dengan riwayat SQLite lokal (`Android 10+`) | `https://github.com/AhmadYusronF/restock-urgency/releases/download/v1.0.0/Restock.Urgency.apk` |

*(Ganti URL di dalam tanda kurung siku di atas setelah setiap repositori dan deployment aktif.)*

## Apa yang Dilakukan

Dengan empat input bilangan bulat yang menggambarkan kondisi stok saat ini, mesin Takagi-Sugeno Orde Nol menghitung skor urgensi kontinu (`0–100`) dan memetakannya menjadi rekomendasi *restock* yang dapat langsung ditindaklanjuti:

| Input | Deskripsi | Rentang (Bilangan Bulat) |
| --- | --- | --- |
| **X1 — Sisa Stok** | Sisa inventaris yang tersedia | `0–150 pcs` |
| **X2 — Barang Terjual** | Jumlah unit terjual per bulan | `0–600 pcs/bln` |
| **X3 — Cuaca / Tren** | Indeks permintaan / tren (`1 · Sepi`, `6 · Normal`, `10 · Ramai`) | `1–10` |
| **X4 — Momentum Bulan** | Momentum musiman bulanan | `1–3` |

* **Ambang batas output:** `< 35` → **Tunda Beli** · `35–65` → **Pertimbangkan** · `> 65` → **Beli Bal**
* **Contoh perhitungan (`S04`):** `X1 = 55`, `X2 = 120`, `X3 = 7`, `X4 = 2` → memicu `R05`, `R08`, `R32`, `R35` → **`Z = 69,57`** (`106,02 / 1,5238`) → **Beli Bal**

## Verifikasi Model (`v2.0.0`)

Ketiga repositori berbagi paket aturan `v2.0.0` dan vektor *golden* yang sama (`rules_sugeno_v2.json`, `test_vectors_v2.json`), yang diverifikasi dengan *checksum* `SHA-256` identik:

| Metrik | Nilai |
| --- | --- |
| Pembagian dataset | `48` sampel (`33` latih / `15` uji) di `8` kategori pakaian |
| Basis aturan | `81` aturan (`31` empiris: `18` solid + `13` *low-alpha*; `50` terkalibrasi) |
| `MAPE` / `RMSE` | `3.51%` / `2.04` |
| Akurasi kategori | `15/15` (`100%`) |
| Toleransi paritas lintas platform | ` |

```text
# release_tag: v2.0.0
c41979426cc9b25f24869ade84604af6bf0d9fcfa3226071070d595c8e3e7763  rules_sugeno_v2.json
0734ab82dae7a6e04b267e0962ec3cd87c797b68f6e03b30f2eb7d0d0f409148  test_vectors_v2.json
0999091822d7c317a9b33b527a63e4ffffd4dd7a12b3bc18a9d23136811c686e  rule_base_81_v2.csv
86d37001262d0f9b0707aae436febd902a9228bb982d529c55074aefe2fede88  test_predictions_v2.csv
87a6cccccfbeba7926ddca455f69d2ac57e865ecbd5a292bd9bc32aabb69db08  rule_support_audit.csv

```

## Tumpukan Teknologi (Tech Stack)

* **Landing Hub:** Astro 5, Tailwind CSS v4, GSAP ScrollTrigger, Lenis, Fontsource *self-hosted* (`Crimson Pro`, `Commissioner`, `Spline Sans Mono`) — tanpa *backend*, output statis.
* **Lab Bukti (Evidence Lab):** Python, Streamlit (`>= 1.38.0`), pytest (`>= 8.0.0`).
* **Klien Mobile:** Flutter / Dart (`Android 10+` / API 29), penyimpanan SQLite lokal, impor/ekspor CSV.

## Pengembangan Lokal

### Landing Hub (repo ini)

```bash
npm install
npm run dev      # server pengembangan lokal
npm run build    # output statis di ./dist
npm run preview  # pratinjau hasil build produksi

```

*(Di Windows PowerShell apabila `npm.ps1` diblokir oleh kebijakan eksekusi, gunakan `npm.cmd` sebagai pengganti `npm`.)*

### Repositori Pendamping

* **Lab Bukti Streamlit** — *clone* repositori lab, lalu jalankan:
```bash
pip install -r requirements.txt
pytest -v
streamlit run app.py

```


* **APK Android (Flutter)** — *clone* repositori mobile, lalu jalankan:
```bash
flutter test
flutter build apk --release

```



## Struktur Repositori

```text
.
├── public/                 # Aset statis
├── src/
│   ├── components/         # Hero phone fan, stage kinetik S04, bagian UI
│   ├── data/               # Data tampilan S04 v2.0.0 terkomputasi awal
│   ├── pages/              # index, syarat-penggunaan, kebijakan-privasi
│   └── scripts/            # Logika animasi & progres scroll
├── astro.config.mjs
└── package.json

```

## Ruang Lingkup, Batasan & Privasi

* **Konteks tugas kuliah:** Dibangun sebagai proyek akademik (*Tugas Mata Kuliah Kecerdasan Komputasi*) yang mendemonstrasikan inferensi fuzzy Takagi-Sugeno Orde Nol secara transparan di web dan mobile.
* **Hanya rekomendasi:** Dirancang khusus untuk *restock* pakaian dan bal *thrift* (`pcs` / `pcs/bln`). Sistem ini **tidak** melakukan perhitungan keuangan/anggaran, melacak harga pemasok langsung, atau memodelkan barang yang mudah rusak.
* **Anonimisasi data:** Seluruh sampel publik, tangkapan layar, dan paket aturan telah dianonimkan—tidak ada nama bisnis, penanda wilayah, atau data pemasok yang disertakan.
* **Tanpa *tuning* pasca-uji:** Bobot dan ambang batas aturan dibekukan sebelum evaluasi `15` sampel uji; cakupan aturan yang jarang (`31` empiris / `50` terkalibrasi) diungkapkan secara eksplisit di kedua aplikasi.

## Penulis & Lisensi

Dikelola oleh **Ahmad Yusron Fadil**.

Dilisensikan di bawah Lisensi MIT