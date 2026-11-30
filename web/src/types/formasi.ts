export type SKBType =
  | "CAT_ONLY"
  | "CAT_PLUS_NON_CAT"
  | "HYBRID_PER_JABATAN"
  | "PENDING_VERIFICATION"
  | "UNKNOWN";

export type PersainganTier = "Rendah" | "Sedang" | "Tinggi" | "Sangat Ketat";

export interface PersyaratanRef {
  nama: string;
  mandatory: number;
}

export interface FormasiItem {
  id: string;
  nama_event: string;
  instansi: string;
  jenis_formasi: string;
  jabatan_kode: string;
  nama_jabatan: string;
  lokasi_formasi: string;
  jumlah: number;
  group_pendidikan?: string;
  nama_pendidikan?: string;
  jumlah_prodi: number;
  usia_min: number;
  usia_max: number;
  penghasilan_min?: number;
  penghasilan_max?: number;
  is_disabilitas?: string;
  is_butuh_str?: string;
  skb_type: SKBType;
  cat_weight_pct?: string;
  non_cat_weight_pct?: string;
  non_cat_components?: string;
  eliminatory_tests?: string;
  skor_persaingan: number;
  tingkat_persaingan: PersainganTier;
  alasan_skor?: string;
  jobdesc?: string;
  persyaratan_ids?: string[];
}

export interface FormasiDataset {
  updated_at_wib: string;
  total: number;
  persyaratan_ref: Record<string, PersyaratanRef>;
  data: FormasiItem[];
}

export interface InstansiSummary {
  instansi: string;
  formasi_count: number;
  kuota_total: number;
  skb_type: SKBType;
}

export interface MetaData {
  updated_at_wib: string;
  total_formasi: number;
  total_kuota: number;
  skb_breakdown: Record<string, number>;
  persaingan_breakdown: Record<string, number>;
  instansi: InstansiSummary[];
}

export interface FormasiQuery {
  q?: string;
  instansi?: string;
  prodi?: string;
  skb_type?: string;
  tingkat_persaingan?: string;
  jenis_formasi?: string;
  jenjang?: string;
  sort?: "skor_asc" | "skor_desc" | "kuota_desc" | "gaji_desc";
  page?: number;
  limit?: number;
}

export interface ProdiOption {
  name: string;
  count: number;
}

export interface FormasiPageResponse {
  total: number;
  page: number;
  limit: number;
  total_pages: number;
  items: FormasiItem[];
  persyaratan_ref: Record<string, PersyaratanRef>;
}
