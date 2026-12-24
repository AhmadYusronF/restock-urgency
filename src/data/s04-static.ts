/**
 * Data statis pra-hitung untuk situs showcase Restock Urgency.
 * Seluruh nilai S04 disalin langsung dari vektor uji rujukan.
 */

export const SITE_META = {
  productName: 'Restock Urgency',
  rulePackVersion: 'v2.0.0',
  deviceFloor: 'Minimal Android 10+',
  apkUrl: '#unduh-apk',
  streamlitUrl: '#penutup-cta',
  repoUrl: '#paritas',
} as const;

export interface StaticVariableCard {
  id: 'X1' | 'X2' | 'X3' | 'X4';
  name: string;
  unit: string;
  range: string;
  value: string;
  degrees: { label: string; value: string; active: boolean }[];
  weightNote: string;
  viewBox: string;
  curves: {
    label: string;
    points: string;
    active: boolean;
  }[];
  markerX: number;
  dots: { cx: number; cy: number; label: string }[];
}

export const S04_VARIABLES: readonly StaticVariableCard[] = [
  {
    id: 'X1',
    name: 'Sisa Stok',
    unit: 'pcs',
    range: '0–150',
    value: '55',
    degrees: [
      { label: 'Sedikit', value: '0,3333', active: true },
      { label: 'Sedang', value: '0,4286', active: true },
      { label: 'Banyak', value: '0,0000', active: false },
    ],
    weightNote: 'w₁: +14 / 0 / −14',
    viewBox: '0 0 280 64',
    curves: [
      { label: 'Sedikit', points: '0,8 65.3,8 121.3,56 280,56', active: true },
      { label: 'Sedang', points: '0,56 74.7,56 140,8 205.3,56 280,56', active: true },
      { label: 'Banyak', points: '0,56 158.7,56 224,8 280,8', active: false },
    ],
    markerX: 102.7,
    dots: [
      { cx: 102.7, cy: 40, label: '0,3333' },
      { cx: 102.7, cy: 35.4, label: '0,4286' },
    ],
  },
  {
    id: 'X2',
    name: 'Barang Terjual',
    unit: 'pcs/bln',
    range: '0–600',
    value: '120',
    degrees: [
      { label: 'Rendah', value: '1,0000', active: true },
      { label: 'Sedang', value: '0,0000', active: false },
      { label: 'Tinggi', value: '0,0000', active: false },
    ],
    weightNote: 'w₂: −4 / 0 / +4 (terkunci)',
    viewBox: '0 0 280 64',
    curves: [
      { label: 'Rendah', points: '0,8 56,8 112,56 280,56', active: true },
      { label: 'Sedang', points: '0,56 70,56 128.3,8 186.7,56 280,56', active: false },
      { label: 'Tinggi', points: '0,56 149.3,56 224,8 280,8', active: false },
    ],
    markerX: 56,
    dots: [{ cx: 56, cy: 8, label: '1,0000' }],
  },
  {
    id: 'X3',
    name: 'Cuaca, Tren & Permintaan',
    unit: 'skor 1–10',
    range: '1–10',
    value: '7',
    degrees: [
      { label: 'Sepi', value: '0,0000', active: false },
      { label: 'Normal', value: '0,5000', active: true },
      { label: 'Ramai', value: '0,5000', active: true },
    ],
    weightNote: 'w₃: −8 / 0 / +8',
    viewBox: '0 0 280 64',
    curves: [
      { label: 'Sepi', points: '0,8 93.3,8 155.6,56 280,56', active: false },
      { label: 'Normal', points: '0,56 93.3,56 155.6,8 217.8,56 280,56', active: true },
      { label: 'Ramai', points: '0,56 155.6,56 217.8,8 280,8', active: true },
    ],
    markerX: 186.7,
    dots: [{ cx: 186.7, cy: 32, label: '0,5000' }],
  },
  {
    id: 'X4',
    name: 'Momentum Bulan',
    unit: 'skor 1–3',
    range: '1–3',
    value: '2',
    degrees: [
      { label: 'Sepi', value: '0,0000', active: false },
      { label: 'Normal', value: '1,0000', active: true },
      { label: 'Ramai', value: '0,0000', active: false },
    ],
    weightNote: 'w₄: −8 / 0 / +8',
    viewBox: '0 0 280 64',
    curves: [
      { label: 'Sepi', points: '0,8 140,56 280,56', active: false },
      { label: 'Normal', points: '0,56 140,8 280,56', active: true },
      { label: 'Ramai', points: '0,56 140,56 280,8', active: false },
    ],
    markerX: 140,
    dots: [{ cx: 140, cy: 8, label: '1,0000' }],
  },
] as const;

export interface StaticFiredRule {
  id: 'R05' | 'R08' | 'R32' | 'R35';
  antecedent: string;
  alpha: string;
  z: string;
  weighted: string;
  sourceFlag: 'calibrated' | 'empirical';
  barWidthPct: number;
}

export const S04_FIRED_RULES: readonly StaticFiredRule[] = [
  {
    id: 'R05',
    antecedent: 'Sedikit · Rendah · Normal · Normal',
    alpha: '0,3333',
    z: '74,00',
    weighted: '24,67',
    sourceFlag: 'calibrated',
    barWidthPct: 77.8,
  },
  {
    id: 'R08',
    antecedent: 'Sedikit · Rendah · Ramai · Normal',
    alpha: '0,3333',
    z: '80,00',
    weighted: '26,67',
    sourceFlag: 'calibrated',
    barWidthPct: 77.8,
  },
  {
    id: 'R32',
    antecedent: 'Sedang · Rendah · Normal · Normal',
    alpha: '0,4286',
    z: '53,59',
    weighted: '22,97',
    sourceFlag: 'empirical',
    barWidthPct: 100,
  },
  {
    id: 'R35',
    antecedent: 'Sedang · Rendah · Ramai · Normal',
    alpha: '0,4286',
    z: '74,00',
    weighted: '31,71',
    sourceFlag: 'empirical',
    barWidthPct: 100,
  },
] as const;

export const S04_SUMMARY = {
  vectorId: 'S04',
  sumAlpha: '1,5238',
  weightedSum: '106,02',
  finalScore: '69,57',
  finalScoreNumeric: 69.57,
  category: 'Beli Bal',
  marginNote: '+4,57 di atas ambang 65',
  confidenceLabel: 'Tinggi (Σα ≥ 0,50)',
} as const;

export const FLOW_STEPS = [
  {
    index: '01',
    title: 'Empat Input Bilangan Bulat',
    summary:
      'Masukkan kondisi stok harian tanpa desimal: Sisa Stok (0–150 pcs), Barang Terjual (0–600 pcs/bln), Cuaca/Tren (1–10), dan Momentum Bulan (1–3).',
    meta: 'X1 · X2 · X3 · X4',
  },
  {
    index: '02',
    title: 'Evaluasi 81 Aturan Sugeno Orde-Nol',
    summary:
      'Keempat input dipetakan ke himpunan linguistik lalu dicocokkan terhadap 81 aturan menggunakan operator min untuk menghasilkan kekuatan aktivasi αᵢ tiap aturan.',
    meta: 'R01–R81 · Aturan Terkunci',
  },
  {
    index: '03',
    title: 'Skor 0–100 & Label Keputusan Jelas',
    summary:
      'Rata-rata berbobot (Σ αᵢ·zᵢ / Σ αᵢ) menghasilkan satu skor objektif beserta label Bahasa Indonesia: Tunda Beli (< 35), Pertimbangkan (35–65), atau Beli Bal (> 65).',
    meta: 'Tunda Beli · Pertimbangkan · Beli Bal',
  },
] as const;

export const PARITY_METRICS = [
  {
    value: '3,51%',
    label: 'MAPE',
    detail: 'Rata-rata galat persentase absolut pada 15 data uji.',
  },
  {
    value: '2,04',
    label: 'RMSE',
    detail: 'Akar kuadrat rata-rata selisih skor pada skala 0–100.',
  },
  {
    value: '15/15',
    label: 'Akurasi',
    detail: 'Kecocokan penuh label Tunda Beli, Pertimbangkan, dan Beli Bal.',
  },
  {
    value: '≤ 0,05',
    label: 'Toleransi Parity',
    detail: 'Batas selisih mutlak |Z_dart − Z_py| antara Python dan Flutter.',
  },
] as const;

export const TRANSPARENCY_ROWS = [
  {
    category: 'Cakupan',
    metric: '31 / 81',
    title: 'Aturan Terpicu pada Data Latih (α > 0)',
    note: 'Dari 81 aturan dalam matriks lengkap, 31 aturan aktif pada 33 data latih; 50 aturan lainnya belum tersentuh distribusi sampel saat ini.',
    tone: 'neutral' as const,
  },
  {
    category: 'Peringatan',
    metric: '13',
    title: 'Aturan Berkepercayaan Rendah (Σα < 0,5)',
    note: 'Ditampilkan terbuka sebagai indikator kelangkaan data latih. Aplikasi Android dan Lab Streamlit memunculkan peringatan kuning saat Σα < 0,50.',
    tone: 'warning' as const,
  },
  {
    category: 'Status Data',
    metric: '10',
    title: 'Aturan Bertanda empirical',
    note: 'Dibedakan tegas dari 31 aturan terpicu. Sepuluh baris (R09, R14, R17, R27, R32, R35, R41, R44, R55, R64) berstatus empirical; nilai R35.sum_alpha_train dibiarkan kosong hingga dihitung skrip verifikasi Python.',
    tone: 'warning' as const,
  },
  {
    category: 'Anonimisasi',
    metric: 'CAT_05',
    title: 'Anonimisasi Kategori & Penghapusan Identitas',
    note: 'Seluruh 48 data rujukan disamarkan menjadi CAT_01–CAT_08 dan Bulan 1–Bulan 6. Label kategori asli (termasuk CAT_05) tidak dipublikasikan, tanpa nama toko, wilayah, pemasok, maupun nominal keuangan.',
    tone: 'neutral' as const,
  },
  {
    category: 'Ruang Lingkup',
    metric: 'Pakaian / Thrift',
    title: 'Batas Domain Stok Bal',
    note: 'Dirancang khusus untuk kebutuhan restock pakaian & bal thrift (pcs / pcs/bln) dengan perputaran stok non-harian.',
    tone: 'green' as const,
  },
  {
    category: 'Kalibrasi',
    metric: 'w₂ = 4',
    title: 'Bobot & Rentang X2 Terkunci',
    note: 'Barang Terjual memiliki sebaran miring kanan (0–600 pcs/bln, maks sampel 585). Eksplorasi sensitivitas di Lab Streamlit hanya bersifat baca tanpa mengubah aturan produksi.',
    tone: 'neutral' as const,
  },
] as const;
