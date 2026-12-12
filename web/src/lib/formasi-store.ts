import { readFile } from "node:fs/promises";
import path from "node:path";
import type {
  FormasiDataset,
  FormasiPageResponse,
  FormasiQuery,
  MetaData,
  PersyaratanRef,
  ProdiOption,
} from "@/types/formasi";

export const RELEASE_BASE_URL =
  process.env.DATA_RELEASE_BASE_URL ??
  "https://github.com/ihksanblny/RadarFormasi/releases/download/data-latest";

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 jam di memori serverless/server

interface MemoryCache<T> {
  value: T;
  loadedAt: number;
}

let datasetCache: MemoryCache<FormasiDataset> | null = null;
let metaCache: MemoryCache<MetaData> | null = null;

function localDataPath(filename: string): string {
  return path.resolve(process.cwd(), "..", "public", "data", filename);
}

async function readLocalOrRemote<T>(filename: string): Promise<T> {
  // Dev / monorepo local fallback: super cepat & bekerja offline
  try {
    const raw = await readFile(localDataPath(filename), "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    // Production (Vercel/Netlify): ambil dari GitHub Release data-latest
    const res = await fetch(`${RELEASE_BASE_URL}/${filename}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      throw new Error(`Gagal memuat ${filename} (HTTP ${res.status})`);
    }
    return (await res.json()) as T;
  }
}

export async function getDataset(): Promise<FormasiDataset> {
  const now = Date.now();
  if (datasetCache && now - datasetCache.loadedAt < CACHE_TTL_MS) {
    return datasetCache.value;
  }
  const value = await readLocalOrRemote<FormasiDataset>("formasi_cpns_2026.json");
  datasetCache = { value, loadedAt: now };
  return value;
}

export async function getMeta(): Promise<MetaData> {
  const now = Date.now();
  if (metaCache && now - metaCache.loadedAt < CACHE_TTL_MS) {
    return metaCache.value;
  }
  const value = await readLocalOrRemote<MetaData>("meta.json");
  metaCache = { value, loadedAt: now };
  return value;
}

export async function getInstansiPersyaratan(): Promise<
  Record<string, PersyaratanRef[]>
> {
  const dataset = await getDataset();
  const byInst = new Map<string, Set<string>>();

  for (const item of dataset.data) {
    let set = byInst.get(item.instansi);
    if (!set) {
      set = new Set<string>();
      byInst.set(item.instansi, set);
    }
    for (const pid of item.persyaratan_ids ?? []) {
      set.add(pid);
    }
  }

  const result: Record<string, PersyaratanRef[]> = {};
  for (const [inst, pids] of byInst.entries()) {
    result[inst] = Array.from(pids)
      .map((pid) => dataset.persyaratan_ref[pid])
      .filter(Boolean)
      .sort((a, b) => b.mandatory - a.mandatory || a.nama.localeCompare(b.nama, "id"));
  }
  return result;
}

export async function getAvailableProdi(opts: {
  instansi?: string;
  jenjang?: string;
}): Promise<ProdiOption[]> {
  const dataset = await getDataset();
  const inst = (opts.instansi ?? "").trim().toLowerCase();
  const jenjang = (opts.jenjang ?? "").trim().toLowerCase();

  const counts = new Map<string, number>();
  for (const item of dataset.data) {
    if (inst && item.instansi.toLowerCase() !== inst) continue;
    if (jenjang && !(item.group_pendidikan ?? "").toLowerCase().includes(jenjang)) {
      continue;
    }
    const raw = item.nama_pendidikan;
    if (!raw) continue;
    const seenInRow = new Set<string>();
    for (const part of raw.split("|")) {
      const name = part.trim();
      if (!name || seenInRow.has(name)) continue;
      seenInRow.add(name);
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "id"));
}

export async function queryFormasi(q: FormasiQuery): Promise<FormasiPageResponse> {
  const dataset = await getDataset();
  const keyword = (q.q ?? "").trim().toLowerCase();
  const instansi = (q.instansi ?? "").trim().toLowerCase();
  const prodi = (q.prodi ?? "").trim().toLowerCase();
  const skbType = (q.skb_type ?? "").trim();
  const tier = (q.tingkat_persaingan ?? "").trim();
  const jenisFormasi = (q.jenis_formasi ?? "").trim().toLowerCase();
  const jenjang = (q.jenjang ?? "").trim().toLowerCase();
  const sortBy = q.sort ?? "skor_asc";
  const limit = Math.min(60, Math.max(10, Number(q.limit) || 24));
  const page = Math.max(1, Number(q.page) || 1);

  // ponytail: O(n) in-memory filter over 9,870 rows (<10ms in Node V8).
  // Upgrade path: move to Turso/SQLite FTS5 if dataset grows beyond 100k rows.
  const filtered = dataset.data.filter((item) => {
    if (instansi && item.instansi.toLowerCase() !== instansi) return false;
    if (prodi) {
      const list = (item.nama_pendidikan ?? "")
        .split("|")
        .map((p) => p.trim().toLowerCase());
      if (!list.includes(prodi)) return false;
    }
    if (skbType && item.skb_type !== skbType) return false;
    if (tier && item.tingkat_persaingan !== tier) return false;
    if (jenisFormasi && item.jenis_formasi.toLowerCase() !== jenisFormasi) return false;
    if (jenjang && !(item.group_pendidikan ?? "").toLowerCase().includes(jenjang)) {
      return false;
    }
    if (keyword) {
      const haystack = `${item.nama_jabatan} ${item.instansi} ${item.lokasi_formasi} ${item.nama_pendidikan ?? ""} ${item.group_pendidikan ?? ""}`.toLowerCase();
      // Multi-term AND search (misal: "informatika hukum")
      const terms = keyword.split(/\s+/).filter(Boolean);
      for (const term of terms) {
        if (!haystack.includes(term)) return false;
      }
    }
    return true;
  });

  filtered.sort((a, b) => {
    switch (sortBy) {
      case "skor_desc":
        return b.skor_persaingan - a.skor_persaingan || b.jumlah - a.jumlah;
      case "kuota_desc":
        return b.jumlah - a.jumlah || a.skor_persaingan - b.skor_persaingan;
      case "gaji_desc":
        return (b.penghasilan_max ?? 0) - (a.penghasilan_max ?? 0);
      case "skor_asc":
      default:
        return a.skor_persaingan - b.skor_persaingan || b.jumlah - a.jumlah;
    }
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const items = filtered.slice(start, start + limit);

  // Hanya kirim persyaratan_ref yang dipakai halaman ini agar payload tetap super ringan
  const usedRef: Record<string, FormasiDataset["persyaratan_ref"][string]> = {};
  for (const item of items) {
    for (const pid of item.persyaratan_ids ?? []) {
      if (dataset.persyaratan_ref[pid]) {
        usedRef[pid] = dataset.persyaratan_ref[pid];
      }
    }
  }

  return {
    total,
    page: safePage,
    limit,
    total_pages: totalPages,
    items,
    persyaratan_ref: usedRef,
  };
}
