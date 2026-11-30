const LOGO_MATCHERS: Array<{ match: string; file: string }> = [
  { match: "badan pengawasan keuangan dan pembangunan", file: "bpkp.webp" },
  { match: "badan pemeriksa keuangan", file: "bpk.webp" },
  { match: "badan gizi nasional", file: "bgn.webp" },
  { match: "badan intelijen negara", file: "bin.webp" },
  { match: "badan pusat statistik", file: "bps.webp" },
  { match: "badan siber dan sandi negara", file: "bssn.webp" },
  { match: "kejaksaan", file: "kejaksaan.webp" },
  { match: "kementerian agama", file: "kemenag.webp" },
  { match: "hak asasi manusia", file: "kemenham.webp" },
  { match: "kementerian hukum", file: "kemenkum.webp" },
  { match: "imigrasi dan pemasyarakatan", file: "kemenimipas.webp" },
  { match: "kementerian kehutanan", file: "kemenhut.webp" },
  { match: "kelautan dan perikanan", file: "kkp.webp" },
  { match: "kependudukan", file: "kemendukbangga.webp" },
  { match: "kementerian kesehatan", file: "kemenkes.webp" },
  { match: "kementerian keuangan", file: "kemenkeu.webp" },
  { match: "kementerian koperasi", file: "kemenkop.webp" },
  { match: "luar negeri", file: "kemlu.webp" },
  { match: "pemuda dan olahraga", file: "kemenpora.webp" },
  { match: "pendidikan dasar dan menengah", file: "kemendikdasmen.webp" },
  { match: "pendidikan tinggi", file: "kemdiktisaintek.webp" },
  { match: "kementerian pertanian", file: "kementan.webp" },
  { match: "kepolisian negara", file: "polri.webp" },
  { match: "mahkamah agung", file: "ma.webp" },
];

export function getInstansiLogo(instansiName: string): string {
  const lower = instansiName.toLowerCase();
  const found = LOGO_MATCHERS.find((m) => lower.includes(m.match));
  return `/logos/${found ? found.file : "pancasila.webp"}`;
}
