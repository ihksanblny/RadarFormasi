export interface RegulasiDoc {
  id: string;
  nomor: string;
  judul: string;
  tanggal: string;
  ringkasan: string;
  portalLabel: string;
  url: string;
  badge: string;
}

export interface JadwalTahap {
  tahap: string;
  tanggalLabel: string;
  start: string; // YYYY-MM-DD
  end: string;   // YYYY-MM-DD
  highlight?: boolean;
}

export interface PortalInstansi {
  instansi: string;
  portalUrl: string;
  portalLabel: string;
  pdfUrl?: string;
  nomorPengumuman?: string;
  instagram?: string;
  catatan?: string;
}

export const REGULASI_2026: RegulasiDoc[] = [
  {
    id: "permenpan-18-2026",
    nomor: "PermenPAN-RB No. 18 Tahun 2026",
    judul: "Pengadaan Pegawai Aparatur Sipil Negara",
    tanggal: "Diundangkan 20 Nov 2026 (BN 2026 No. 810)",
    ringkasan:
      "Aturan induk seleksi CPNS 2026 pengganti PermenPAN-RB No. 6/2024: bobot integrasi SKD 40% + SKB 60%, batas lanjut SKB 3× kebutuhan, tie-breaker TKP → TIU → TWK, dan batas SKB Non-CAT maksimal 50% (wawancara maks. 10%).",
    portalLabel: "Unduh PDF Langsung (JDIH)",
    url: "https://data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf",
    badge: "ATURAN INDUK",
  },
  {
    id: "kepmenpan-674-2026",
    nomor: "KepmenPAN-RB No. 674 Tahun 2026",
    judul: "Mekanisme Seleksi & Nilai Ambang Batas SKD CPNS 2026",
    tanggal: "Ditetapkan 19 Nov 2026",
    ringkasan:
      "Menetapkan komposisi 110 soal SKD (100 menit; 130 menit disabilitas sensorik netra), bobot nilai maks. 550, serta Passing Grade jalur Umum (TWK 65, TIU 80, TKP 166), Cumlaude/Diaspora (311 / TIU 85), dan Disabilitas/Papua (286 / TIU 60).",
    portalLabel: "Unduh PDF Langsung (JDIH)",
    url: "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf",
    badge: "PASSING GRADE",
  },
  {
    id: "surat-bkn-7758-2026",
    nomor: "Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026",
    judul: "Jadwal Seleksi Pengadaan CPNS Tahun Anggaran 2026",
    tanggal: "Tertanggal 24 Nov 2026",
    ringkasan:
      "Jadwal resmi nasional 26 tahapan CPNS 2026 mulai dari Pengumuman (25 Nov 2026), Pendaftaran (27 Nov – 21 Des 2026), SKD (Feb 2027), SKB (Mar–Apr 2027), hingga Usul Penetapan NIP (Juni 2027).",
    portalLabel: "Portal Resmi SSCASN BKN",
    url: "https://sscasn.bkn.go.id/",
    badge: "JADWAL RESMI",
  },
];

export const JADWAL_CPNS_2026: JadwalTahap[] = [
  { tahap: "Pengumuman Seleksi", tanggalLabel: "25 Nov – 9 Des 2026", start: "2026-11-25", end: "2026-12-09" },
  { tahap: "Pendaftaran Seleksi (SSCASN)", tanggalLabel: "27 Nov – 21 Des 2026", start: "2026-11-27", end: "2026-12-21", highlight: true },
  { tahap: "Seleksi Administrasi", tanggalLabel: "27 Nov 2026 – 4 Jan 2027", start: "2026-11-27", end: "2027-01-04" },
  { tahap: "Pengumuman Hasil Administrasi", tanggalLabel: "5 – 8 Jan 2027", start: "2027-01-05", end: "2027-01-08" },
  { tahap: "Masa & Jawab Sanggah Administrasi", tanggalLabel: "9 – 13 Jan 2027", start: "2027-01-09", end: "2027-01-13" },
  { tahap: "Pengumuman Pasca Sanggah", tanggalLabel: "14 – 16 Jan 2027", start: "2027-01-14", end: "2027-01-16" },
  { tahap: "Pengumuman Daftar Peserta & Jadwal SKD", tanggalLabel: "27 Jan – 1 Feb 2027", start: "2027-01-27", end: "2027-02-01" },
  { tahap: "Pelaksanaan SKD (CAT BKN)", tanggalLabel: "2 – 21 Feb 2027", start: "2027-02-02", end: "2027-02-21", highlight: true },
  { tahap: "Pengumuman Hasil SKD", tanggalLabel: "1 – 7 Mar 2027", start: "2027-03-01", end: "2027-03-07" },
  { tahap: "Pemilihan Titik Lokasi SKB CAT", tanggalLabel: "18 – 20 Mar 2027", start: "2027-03-18", end: "2027-03-20" },
  { tahap: "Pelaksanaan SKB CAT BKN", tanggalLabel: "30 Mar – 6 Apr 2027", start: "2027-03-30", end: "2027-04-06", highlight: true },
  { tahap: "Pelaksanaan SKB Tambahan (Non-CAT)", tanggalLabel: "3 – 12 Apr 2027", start: "2027-04-03", end: "2027-04-12" },
  { tahap: "Integrasi Nilai SKD & SKB", tanggalLabel: "13 – 17 Apr 2027", start: "2027-04-13", end: "2027-04-17" },
  { tahap: "Pengumuman Hasil Akhir CPNS", tanggalLabel: "15 – 20 Apr 2027", start: "2027-04-15", end: "2027-04-20", highlight: true },
  { tahap: "Pengisian DRH NIP CPNS", tanggalLabel: "1 – 31 Mei 2027", start: "2027-05-01", end: "2027-05-31" },
  { tahap: "Usul Penetapan NIP CPNS", tanggalLabel: "1 – 30 Jun 2027", start: "2027-06-01", end: "2027-06-30" },
];

export const KANAL_NASIONAL = [
  {
    nama: "Portal Utama SSCASN BKN",
    desc: "Pembuatan akun, unggah dokumen, pemilihan formasi, dan cetak kartu ujian.",
    url: "https://sscasn.bkn.go.id/",
    instagram: "bkngoidofficial",
  },
  {
    nama: "Helpdesk SSCASN BKN",
    desc: "Layanan pengaduan kendala NIK/KK, ijazah, data kependudukan, dan akun.",
    url: "https://helpdesk-sscasn.bkn.go.id/",
    instagram: "bkngoidofficial",
  },
  {
    nama: "JDIH Kementerian PAN-RB",
    desc: "Repositori resmi dokumen PDF PermenPAN-RB & KepmenPAN-RB CPNS 2026.",
    url: "https://jdih.menpan.go.id/",
    instagram: "kemenpanrb",
  },
];

export const PORTAL_INSTANSI_2026: PortalInstansi[] = [
  {
    instansi: "Kementerian Kehutanan",
    portalUrl: "https://casn.kehutanan.go.id/",
    portalLabel: "casn.kehutanan.go.id",
    nomorPengumuman: "PG.2/MENHUT-SETJEN/ROSDM/PEG.02/11/2026",
    instagram: "kemenhut_ri",
    catatan: "70.000 kuota (Polhut, Manggala Agni, PEH, Penyuluh).",
  },
  {
    instansi: "Kementerian Kesehatan",
    portalUrl: "https://casn.kemkes.go.id/",
    portalLabel: "casn.kemkes.go.id",
    nomorPengumuman: "KP.01.02/A/19423/2026",
    instagram: "kemenkes_ri",
    catatan: "KepmenPAN-RB No. 638/2026; wajib STR untuk nakes.",
  },
  {
    instansi: "Kementerian Imigrasi dan Pemasyarakatan",
    portalUrl: "https://seleksicasn.kemenimipas.go.id/",
    portalLabel: "seleksicasn.kemenimipas.go.id",
    nomorPengumuman: "SDM/SA.02.01/19/2026",
    instagram: "kemenimipas",
    catatan: "KepmenPAN-RB No. 648/2026 (9.507 teknis + 1.122 nakes).",
  },
  {
    instansi: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    portalUrl: "https://osdm.kemdiktisaintek.go.id/pengadaan",
    portalLabel: "osdm.kemdiktisaintek.go.id",
    pdfUrl:
      "https://osdm.kemdiktisaintek.go.id/pengadaan/uploads/jalur/PENGUMUMAN-SELEKSI-PENERIMAAN-CPNS-KEMDIKTISAINTEK-TA-2026-u-f63a099f0098.pdf",
    instagram: "kemdiktisaintek.ri",
    catatan: "Didominasi formasi Jabatan Fungsional Dosen PTN.",
  },
  {
    instansi: "Badan Pusat Statistik",
    portalUrl: "https://casn.bps.go.id/",
    portalLabel: "casn.bps.go.id",
    nomorPengumuman: "KepmenPAN-RB No. 644/2026",
    instagram: "bps_statistics",
    catatan: "7.285 kuota (Statistisi & Pranata Komputer).",
  },
  {
    instansi: "Kementerian Agama",
    portalUrl:
      "https://sulteng.kemenag.go.id/informasi-penting/7q7j/30-11-2026-pengumuman-pengadaan-calon-pegawai-negeri-sipil-kementerian-agama-republik-indonesia-tahun-anggaran-2026",
    portalLabel: "Pengumuman Kemenag 2026",
    nomorPengumuman: "1/SJ/KP.00.1/Peng/11/2026",
    instagram: "kemenag_ri",
    catatan: "Kanal SDM: @sdmkemenag · Portal utama: kemenag.go.id",
  },
  {
    instansi: "Mahkamah Agung RI",
    portalUrl: "https://rekrutmen.mahkamahagung.go.id/pengumuman/cpns2026-",
    portalLabel: "rekrutmen.mahkamahagung.go.id",
    nomorPengumuman: "34/SEK/PENG.KP1.1.2/XI/2026",
    instagram: "humasmahkamahagung",
    catatan: "KepmenPAN-RB No. 643/2026 (4.430 kuota).",
  },
  {
    instansi: "Kementerian Pendidikan Dasar dan Menengah",
    portalUrl: "https://casn.kemendikdasmen.go.id/",
    portalLabel: "casn.kemendikdasmen.go.id",
    instagram: "kemendikdasmen",
    catatan: "3.187 kuota (termasuk penempatan SNT).",
  },
  {
    instansi: "Kementerian Pertanian",
    portalUrl: "https://casn.pertanian.go.id/",
    portalLabel: "casn.pertanian.go.id",
    pdfUrl:
      "https://casn.pertanian.go.id/berkas/01a229d1-adaa-7c41-9d0c-3d29e7ffad16/pengumuman-cpns-kementan-tahun-2026.pdf",
    nomorPengumuman: "B-3728/KP.110/A2/11/2026",
    instagram: "kementerianpertanian",
  },
  {
    instansi: "Kementerian Kelautan dan Perikanan",
    portalUrl:
      "https://sdmao.kkp.go.id/article/Pengumuman/pengadaan-pegawai-negeri-sipil-di-lingkungan-kementerian-kelautan-dan-perikanan-tahun-anggaran-2026/detail/",
    portalLabel: "sdmao.kkp.go.id",
    nomorPengumuman: "B.1389/SJ/KP.310/XI/2026",
    instagram: "kkpgoid",
  },
  {
    instansi: "Badan Pengawasan Keuangan dan Pembangunan",
    portalUrl:
      "https://www.bpkp.go.id/id/pengumuman/X69D/pengumuman-seleksi-cpns-bpkp-ta-2026",
    portalLabel: "Pengumuman BPKP 2026",
    instagram: "bpkp_id",
    catatan: "2.007 kuota; psikotes passing grade min. 61.",
  },
  {
    instansi: "Kementerian Keuangan",
    portalUrl:
      "https://rekrutmen.kemenkeu.go.id/pengumuman/fc64ddd7-7a0d-40a1-9f47-07e5f11396ef",
    portalLabel: "rekrutmen.kemenkeu.go.id",
    instagram: "kemenkeuri",
    catatan: "1.915 kuota (Tenaga Teknis, Bea Cukai, Pajak, dll.).",
  },
  {
    instansi: "Kejaksaan Republik Indonesia",
    portalUrl: "https://biropeg.kejaksaan.go.id/",
    portalLabel: "biropeg.kejaksaan.go.id",
    pdfUrl:
      "https://rekrutmen.kejaksaan.go.id/media/pengumuman/2026/PENG-1_2026_Pengadaan_CPNS_2026_signed.pdf",
    nomorPengumuman: "PENG-1/C/Cp.2/11/2026",
    instagram: "kejaksaan.ri",
  },
  {
    instansi: "Badan Gizi Nasional",
    portalUrl:
      "https://www.bgn.go.id/news/pengumuman/pengumuman-seleksi-cpns-badan-gizi-nasional-tahun-anggaran-2026",
    portalLabel: "Pengumuman BGN 2026",
    nomorPengumuman: "001/PANSELNAS.BGN/XI/2026",
    instagram: "badangizinasional.ri",
  },
  {
    instansi: "Kementerian Hukum",
    portalUrl:
      "https://casn.kemenkum.go.id/pengumuman/pengumuman-seleksi-pengadaan-cpns-kementerian-hukum-t-a-2026",
    portalLabel: "casn.kemenkum.go.id",
    nomorPengumuman: "SEK.2-KP.02.01-326",
    instagram: "kemenkumhamri",
  },
  {
    instansi: "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
    portalUrl: "https://www.kemendukbangga.go.id/",
    portalLabel: "kemendukbangga.go.id",
    instagram: "bkkbnofficial",
    catatan: "1.049 kuota; SKB 100% CAT BKN.",
  },
  {
    instansi: "Kementerian Hak Asasi Manusia",
    portalUrl: "https://kemenham.go.id/",
    portalLabel: "kemenham.go.id",
    nomorPengumuman: "SEK-1143.KP.02.01 TAHUN 2026",
    catatan: "1.000 kuota (CAT 50% + Praktik 40% + Wawancara 10%).",
  },
  {
    instansi: "Kementerian Koperasi",
    portalUrl: "https://pengumuman-cpns2026.kop.go.id/",
    portalLabel: "pengumuman-cpns2026.kop.go.id",
    nomorPengumuman: "12/Pum/SM.KOP/2026",
    instagram: "kemenkopukm",
  },
  {
    instansi: "Badan Pemeriksa Keuangan",
    portalUrl:
      "https://rekrutmen-asn.bpk.go.id/pengumuman/pengadaan-calon-pegawai-negeri-sipil-pada-pelaksana-badan-pemeriksa-keuangan-tahun-anggaran-2026/",
    portalLabel: "rekrutmen-asn.bpk.go.id",
    instagram: "bpkri",
    catatan: "952 kuota; info resmi X: @CASNBPK.",
  },
  {
    instansi: "Kepolisian Negara",
    portalUrl:
      "https://portal.divhumas.polri.go.id/id/explore/seleksi-cpns-polri-tahun-2026-resmi-dibuka-a979cee9",
    portalLabel: "Pengumuman Polri 2026",
    instagram: "divhumaspolri",
    catatan: "750 kuota PNS Polri (Tenaga Kesehatan, Teknis, Pendidik).",
  },
  {
    instansi: "Badan Intelijen Negara",
    portalUrl: "https://sscasn.bkn.go.id/daftar-formasi/",
    portalLabel: "SSCASN BKN (Formasi BIN)",
    nomorPengumuman: "PENG-01/PANSEL CPNS/XI/2026",
    catatan: "300 kuota; pendaftaran & dokumen terpusat di SSCASN.",
  },
  {
    instansi: "Kementerian Luar Negeri",
    portalUrl: "https://e-casn.kemlu.go.id/pengumuman/detail/343243399",
    portalLabel: "e-casn.kemlu.go.id",
    instagram: "kemlu_ri",
    catatan: "285 kuota (Diplomat, Penata Kanselerai, PID).",
  },
  {
    instansi: "Badan Siber dan Sandi Negara",
    portalUrl: "https://www.bssn.go.id/cpns-bssn-2026/",
    portalLabel: "bssn.go.id/cpns-bssn-2026",
    nomorPengumuman: "PENG.102/BSSN/SU/KP.02.01/11/2026",
    instagram: "bssn_ri",
  },
];
