export interface PassingGradeRule {
  label: string;
  twk: number | null;
  tiu: number | null;
  tkp: number | null;
  kumulatif: number | null;
  durasiMenit: number;
  regulasi: string;
  note: string;
}

export const SKD_2026_META = {
  regulasi: "KepmenPAN-RB No. 674/2026 & PermenPAN-RB No. 18/2026",
  totalSoal: 110,
  twkSoal: 30,
  twkMaks: 150,
  tiuSoal: 35,
  tiuMaks: 175,
  tkpSoal: 45,
  tkpMaks: 225,
  totalMaks: 550,
  bobotSKD: 40,
  bobotSKB: 60,
} as const;

export interface SKDBenchmark {
  status: "VERIFIED_2024" | "EX_SPLIT_2024" | "NO_DATA_2024";
  terendah_lolos: number | null;
  median_lolos: number | null;
  tertinggi_lolos: number | null;
  catatan: string;
}

/**
 * Nilai Ambang Batas (Passing Grade) SKD Resmi CPNS 2026
 * mengacu KepmenPAN-RB No. 674 Tahun 2026 & PermenPAN-RB No. 18 Tahun 2026.
 * Total 110 soal (TWK 30/maks 150, TIU 35/maks 175, TKP 45/maks 225 -> maks 550).
 */
export function getPassingGrade(jenisFormasi: string): PassingGradeRule {
  const jf = (jenisFormasi || "UMUM").toUpperCase();

  if (
    jf.includes("LULUSAN TERBAIK") ||
    jf.includes("CUMLAUDE") ||
    jf.includes("DIASPORA")
  ) {
    return {
      label: jf.includes("DIASPORA") ? "Diaspora" : "Lulusan Terbaik (Cumlaude)",
      twk: null,
      tiu: 85,
      tkp: null,
      kumulatif: 311,
      durasiMenit: 100,
      regulasi: "KepmenPAN-RB 674/2026",
      note: "Wajib kumulatif ≥ 311 dan TIU ≥ 85 (110 soal, 100 menit). Lanjut SKB maks. 3× kuota; bobot akhir SKD 40% + SKB 60%.",
    };
  }

  if (jf.includes("DISABILITAS")) {
    return {
      label: "Penyandang Disabilitas",
      twk: null,
      tiu: 60,
      tkp: null,
      kumulatif: 286,
      durasiMenit: 100,
      regulasi: "KepmenPAN-RB 674/2026",
      note: "Wajib kumulatif ≥ 286 dan TIU ≥ 60 (100 menit; 130 menit khusus disabilitas sensorik netra). Bobot akhir SKD 40% + SKB 60%.",
    };
  }

  if (jf.includes("PAPUA") || jf.includes("KALIMANTAN")) {
    return {
      label: "Putra/Putri Papua",
      twk: null,
      tiu: 60,
      tkp: null,
      kumulatif: 286,
      durasiMenit: 100,
      regulasi: "KepmenPAN-RB 674/2026",
      note: "Wajib kumulatif ≥ 286 dan TIU ≥ 60 (110 soal, 100 menit). Lanjut SKB maks. 3× kuota; bobot akhir SKD 40% + SKB 60%.",
    };
  }

  if (jf.includes("OLAHRAGAWAN")) {
    return {
      label: "Olahragawan Berprestasi",
      twk: null,
      tiu: null,
      tkp: null,
      kumulatif: null,
      durasiMenit: 100,
      regulasi: "KepmenPAN-RB 674/2026",
      note: "Ambang batas mengikuti nilai terendah pelamar kebutuhan khusus olahragawan berprestasi (KepmenPAN-RB 674/2026).",
    };
  }

  return {
    label: "Formasi Umum",
    twk: 65,
    tiu: 80,
    tkp: 166,
    kumulatif: 311,
    durasiMenit: 100,
    regulasi: "KepmenPAN-RB 674/2026",
    note: "Wajib lulus ketiga subtes (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166) & peringkat 3× kuota. Jika skor sama: prioritas TKP → TIU → TWK. Bobot akhir SKD 40% + SKB 60%.",
  };
}

// Disinkronkan dari data/skd_benchmark_2024.json (hanya angka terverifikasi, tanpa angka karangan)
const BENCHMARK_2024: Record<string, SKDBenchmark> = {
  "Kementerian Keuangan": {
    status: "VERIFIED_2024",
    terendah_lolos: 290,
    median_lolos: 389,
    tertinggi_lolos: 440,
    catatan: "Rekap 63 formasi CPNS Kemenkeu 2024 (32 formasi tembus di bawah skor 400).",
  },
  "Badan Pengawasan Keuangan dan Pembangunan": {
    status: "VERIFIED_2024",
    terendah_lolos: 308,
    median_lolos: 398,
    tertinggi_lolos: 450,
    catatan: "Rekap 23 formasi CPNS BPKP 2024 (12 formasi tembus di bawah skor 400).",
  },
  "Kementerian Pertanian": {
    status: "VERIFIED_2024",
    terendah_lolos: 294,
    median_lolos: 376,
    tertinggi_lolos: 460,
    catatan: "Rekap 811 formasi CPNS Kementan 2024 (482 formasi tembus di bawah skor 400).",
  },
  "Badan Pemeriksa Keuangan": {
    status: "VERIFIED_2024",
    terendah_lolos: 321,
    median_lolos: 401,
    tertinggi_lolos: 435,
    catatan: "Rekap batas lolos SKB CPNS BPK 2024 (skor tertinggi individu tercatat hingga 483).",
  },
  "Kejaksaan Republik Indonesia": {
    status: "VERIFIED_2024",
    terendah_lolos: 286,
    median_lolos: 324,
    tertinggi_lolos: 412,
    catatan: "Rekap batas lolos SKB CPNS Kejaksaan 2024 (Jaksa/S-1 Hukum umumnya ~398–412).",
  },
  "Mahkamah Agung RI": {
    status: "VERIFIED_2024",
    terendah_lolos: 333,
    median_lolos: 377,
    tertinggi_lolos: 391,
    catatan: "Rekap batas lolos SKB CPNS Mahkamah Agung 2024.",
  },
  "Kementerian Agama": {
    status: "VERIFIED_2024",
    terendah_lolos: 286,
    median_lolos: 360,
    tertinggi_lolos: 452,
    catatan: "Rekap batas lolos SKB CPNS Kemenag 2024 (rekor individu nasional 2024: 509).",
  },
  "Kementerian Luar Negeri": {
    status: "VERIFIED_2024",
    terendah_lolos: 328,
    median_lolos: 414,
    tertinggi_lolos: 441,
    catatan: "Rekap batas lolos SKB CPNS Kemenlu 2024 (kisaran median 405–424; tertinggi individu 458).",
  },
  "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional": {
    status: "VERIFIED_2024",
    terendah_lolos: 302,
    median_lolos: 361,
    tertinggi_lolos: 455,
    catatan: "Rekap batas lolos SKB CPNS BKKBN 2024.",
  },
  "Kementerian Hukum": {
    status: "EX_SPLIT_2024",
    terendah_lolos: 286,
    median_lolos: 365,
    tertinggi_lolos: 427,
    catatan: "Mengacu data Kemenkumham CPNS 2024 sebelum pemekaran kementerian (skor tertinggi regional 478).",
  },
  "Kementerian Hak Asasi Manusia": {
    status: "EX_SPLIT_2024",
    terendah_lolos: 286,
    median_lolos: 365,
    tertinggi_lolos: 427,
    catatan: "Mengacu data Kemenkumham CPNS 2024 sebelum pemekaran kementerian.",
  },
  "Badan Gizi Nasional": {
    status: "NO_DATA_2024",
    terendah_lolos: null,
    median_lolos: null,
    tertinggi_lolos: null,
    catatan: "Instansi baru — belum memiliki riwayat data nilai SKD CPNS 2024.",
  },
  "Kementerian Kehutanan": {
    status: "EX_SPLIT_2024",
    terendah_lolos: null,
    median_lolos: 366,
    tertinggi_lolos: null,
    catatan: "Mengacu data KLHK CPNS 2024 sebelum pemekaran (median batas lolos SKB 366; mayoritas tembus di bawah 400).",
  },
  "Kementerian Koperasi": {
    status: "NO_DATA_2024",
    terendah_lolos: null,
    median_lolos: null,
    tertinggi_lolos: null,
    catatan: "Hasil pemekaran KemenkopUKM — belum tersedia rekapitulasi terverifikasi nilai SKD khusus Kemenkop 2024.",
  },
  "Badan Pusat Statistik": {
    status: "VERIFIED_2024",
    terendah_lolos: null,
    median_lolos: 370,
    tertinggi_lolos: null,
    catatan: "Rekap batas lolos SKB CPNS BPS 2024 (median 370; rentang min/max belum dipublikasikan secara agregat).",
  },
  "Kementerian Kelautan dan Perikanan": {
    status: "NO_DATA_2024",
    terendah_lolos: null,
    median_lolos: null,
    tertinggi_lolos: null,
    catatan: "Belum tersedia rekapitulasi agregat terverifikasi nilai SKD CPNS KKP 2024.",
  },
  "Kepolisian Negara": {
    status: "NO_DATA_2024",
    terendah_lolos: null,
    median_lolos: null,
    tertinggi_lolos: null,
    catatan: "Belum tersedia rekapitulasi agregat terverifikasi nilai SKD CPNS Polri 2024.",
  },
  "Badan Siber dan Sandi Negara": {
    status: "VERIFIED_2024",
    terendah_lolos: null,
    median_lolos: 359,
    tertinggi_lolos: null,
    catatan: "Rekap batas lolos SKB CPNS BSSN 2024 (median 359; rentang min/max belum dipublikasikan secara agregat).",
  },
  "Kementerian Kesehatan": {
    status: "VERIFIED_2024",
    terendah_lolos: 290,
    median_lolos: 372,
    tertinggi_lolos: 474,
    catatan: "Rekap batas lolos SKB CPNS Kemenkes 2024 (1.277 formasi tembus di bawah skor 400).",
  },
  "Kementerian Imigrasi dan Pemasyarakatan": {
    status: "EX_SPLIT_2024",
    terendah_lolos: 286,
    median_lolos: 365,
    tertinggi_lolos: 427,
    catatan: "Mengacu data Kemenkumham CPNS 2024 sebelum pemekaran kementerian (skor tertinggi regional 478).",
  },
  "Kementerian Pendidikan Dasar dan Menengah": {
    status: "EX_SPLIT_2024",
    terendah_lolos: null,
    median_lolos: 370,
    tertinggi_lolos: null,
    catatan: "Mengacu data Kemendikbudristek CPNS 2024 sebelum pemekaran (7.931 formasi, median 370; 4.559 tembus < 400).",
  },
  "Kementerian Pendidikan Tinggi, Sains, dan Teknologi": {
    status: "EX_SPLIT_2024",
    terendah_lolos: null,
    median_lolos: 370,
    tertinggi_lolos: null,
    catatan: "Mengacu data Kemendikbudristek CPNS 2024 sebelum pemekaran (7.931 formasi, median 370; 4.559 tembus < 400).",
  },
  "Badan Intelijen Negara": {
    status: "NO_DATA_2024",
    terendah_lolos: null,
    median_lolos: null,
    tertinggi_lolos: null,
    catatan: "Belum tersedia rekapitulasi agregat terverifikasi nilai SKD CPNS BIN 2024 (median nasional SKD 2024: 367).",
  },
};

export function getSKDBenchmark(instansi: string): SKDBenchmark {
  return (
    BENCHMARK_2024[instansi] ?? {
      status: "NO_DATA_2024",
      terendah_lolos: null,
      median_lolos: null,
      tertinggi_lolos: null,
      catatan: "Belum tersedia rekapitulasi publik nilai SKD CPNS 2024 untuk instansi ini.",
    }
  );
}
