# Design Spec — `Landing-Page-Repo` (Hybrid C + B Static Showcase)

- **Product Name (`DEC-20`):** `Restock Urgency`
- **Stack (`DEC-18` / `DEC-19`):** **Astro + Tailwind v4 + GSAP ScrollTrigger + Lenis + Fontsource + Shiki** (`output: 'static'`, zero backend, zero external font pings, zero duplicate fuzzy engine).
- **Visual Tokens:** See `docs/brand-design.md`

## 1. Visual Direction (`DEC-19` — Hybrid C + B)
- Alternating **`#151613` dark editorial** and **`#F6F4EC` bone-white analytical** monograph bands (no repetitive rounded card grids) paired with a **precision hairline instrument choreography** for the pinned `S04` trace.
- Clean top bar & hero (**no** `"Tugas Mata Kuliah"` badge in hero/navbar).

## 2. Seven-Band Information Architecture
1. **Band 0 — Floating Minimal Header (Transparent → Solid on scroll):** 2×2 lime `+` logo + `Restock Urgency` + 3 anchors (`Alur`, `Paritas`, `Transparansi`).
2. **Band 1 — Hero (`#151613` Dark, Asymmetric Full-Viewport):** Oversized `Crimson Pro` headline, quiet 1-line `DEC-15` scope note (*khusus stok pakaian/thrift sistem bal non-perishable*), 3 doorway CTAs (`Unduh APK — Minimal Android 10+`, `Buka Lab Streamlit`, `Repositori`), architectural phone frame at rest (`69,81` / `Beli Bal`).
3. **Band 2 — Editorial Context & 3-Step Flow (`#F6F4EC` Bone-White):** Hairline-separated Swiss rows (`X1`–`X4` integer inputs → `81 Aturan` → `Skor 0–100`).
4. **Band 3 — Pinned `S04` Kinetic Scrollytelling Stage (`#151613` Dark):** Left scrolling narrative chapters + right sticky precision instrument column (precomputed static SVG membership curves, horizontal rule-firing meters `R05`, `R08`, `R32`, `R35`, scrubbed `Spline Sans Mono` counter to **`69,81` / `Beli Bal`**, `Σα = 1,5238`).
5. **Band 4 — Architectural Parity & Triad Strip (`#F6F4EC` Bone-White):** Giant structural numerals (`3,51%` MAPE · `2,04` RMSE · `15/15` akurasi · `≤ 0,05` toleransi) on hairline dividers beside a **Shiki-highlighted** read-only `rules_sugeno_v1.json` excerpt (`SHA-256` tagged).
6. **Band 5 — `Transparansi & Batasan Jujur` (`#F6F4EC` → `#EFEAE0`):** Tabular disclosure — `31/81` triggered (`α > 0`), `13` low-alpha (`Σα < 0,5`), `10` empirical-flag (`DEC-11`), `CAT_05` anonymization (`DEC-12`), `DEC-15` non-perishable clothing/thrift-bale scope, locked `X2` / `w2 = 4`.
7. **Band 6 — Closing CTA & Minimal Legal Footer (`#151613` Dark):** Split APK/Lab CTA + calm *tugas mata kuliah* notice (*bukan SaaS komersial / bukan nasihat hukum*), `Syarat Penggunaan (ToS)`, and `Kebijakan Privasi` (Sponsor-managed hosting log placeholder per `DEC-07`).

## 3. Interaction, Motion & Responsive Strategy
- **Hero load (`0–450ms`):** Crisp staggered `12px` y-shift + opacity (no bounce, no spinners).
- **Band 3 (`S04` pinned stage):** `0.0 → 0.33` highlights inputs; `0.33 → 0.72` animates `R05, R08, R32, R35` bars; `0.72 → 1.0` counts `Z` to `69,81` and snaps `Beli Bal`.
- **Reduced motion (`prefers-reduced-motion: reduce`):** Disables Lenis, unpins scroll scrubbing, stacks the 3 `S04` frames statically.
- **Responsive:** Desktop (`≥ 1024px`) asymmetric 12-col sticky split; Tablet (`768–1023px`) compact 2-col; Mobile (`360–767px`) single-column unpinned sequential stack (`overflow-x: clip`).

## 4. Visual QA Checklist
- Inspect actual rendered pages at **`360×800`**, **`768×1024`**, and **`1440×900`**.
- WCAG AA contrast (`>= 4.5:1`) on both `#151613` and `#F6F4EC` bands.
- Fontsource self-hosted fonts load with zero external font requests / zero fallback flash.
- `100%` readable with `prefers-reduced-motion: reduce`.
- Zero `"Kaos cewe"` or real store/location/supplier/financial leakage; exact `S04` `Z = 69,81` (`Σα = 1,5238`) and `DEC-11` counts (`31/81`, `13`, `10`).
