"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Loader2, SearchX } from "lucide-react";
import { DetailPanel } from "@/components/DetailPanel";
import { FilterBar } from "@/components/FilterBar";
import { FormasiCard } from "@/components/FormasiCard";
import { HeroBanner } from "@/components/HeroBanner";
import { InstansiLogo } from "@/components/InstansiLogo";
import { Button } from "@/components/ui/button";
import { formatNumber, shortInstansi } from "@/lib/format";
import type {
  FormasiItem,
  FormasiPageResponse,
  FormasiQuery,
  MetaData,
  ProdiOption,
} from "@/types/formasi";

interface FormasiExplorerProps {
  meta: MetaData;
  initialData: FormasiPageResponse;
  initialProdi: ProdiOption[];
}

const DEFAULT_FILTERS: FormasiQuery = {
  q: "",
  instansi: "",
  prodi: "",
  skb_type: "",
  tingkat_persaingan: "",
  jenjang: "",
  jenis_formasi: "",
  sort: "skor_asc",
  page: 1,
  limit: 24,
};

export function FormasiExplorer({
  meta,
  initialData,
  initialProdi,
}: FormasiExplorerProps) {
  const [filters, setFilters] = useState<FormasiQuery>(DEFAULT_FILTERS);
  const [data, setData] = useState<FormasiPageResponse>(initialData);
  const [prodiOptions, setProdiOptions] = useState<ProdiOption[]>(initialProdi);
  const [prodiLoading, setProdiLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<FormasiItem | null>(
    initialData.items[0] ?? null
  );
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const isFirstRender = useRef(true);
  const isFirstProdiRender = useRef(true);

  // Tangkap query ?instansi=... jika user datang dari halaman /instansi
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const instFromUrl = params.get("instansi");
    if (instFromUrl) {
      setFilters((prev) => ({
        ...prev,
        instansi: instFromUrl,
        prodi: "",
        page: 1,
      }));
    }
  }, []);

  // Muat daftar jurusan dinamis setiap kali instansi atau jenjang berubah
  useEffect(() => {
    if (isFirstProdiRender.current) {
      isFirstProdiRender.current = false;
      return;
    }
    const controller = new AbortController();
    setProdiLoading(true);
    const sp = new URLSearchParams();
    if (filters.instansi) sp.set("instansi", filters.instansi);
    if (filters.jenjang) sp.set("jenjang", filters.jenjang);

    fetch(`/api/prodi?${sp.toString()}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("HTTP"))))
      .then((json: { items: ProdiOption[] }) => {
        setProdiOptions(json.items);
        setFilters((prev) => {
          if (
            prev.prodi &&
            !json.items.some((opt) => opt.name === prev.prodi)
          ) {
            return { ...prev, prodi: "", page: 1 };
          }
          return prev;
        });
      })
      .catch((err) => {
        if ((err as Error).name !== "AbortError") {
          setProdiOptions([]);
        }
      })
      .finally(() => setProdiLoading(false));

    return () => controller.abort();
  }, [filters.instansi, filters.jenjang]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const sp = new URLSearchParams();
        if (filters.q) sp.set("q", filters.q);
        if (filters.instansi) sp.set("instansi", filters.instansi);
        if (filters.prodi) sp.set("prodi", filters.prodi);
        if (filters.skb_type) sp.set("skb_type", filters.skb_type);
        if (filters.tingkat_persaingan)
          sp.set("tingkat_persaingan", filters.tingkat_persaingan);
        if (filters.jenjang) sp.set("jenjang", filters.jenjang);
        if (filters.jenis_formasi) sp.set("jenis_formasi", filters.jenis_formasi);
        if (filters.sort) sp.set("sort", filters.sort);
        sp.set("page", String(filters.page ?? 1));
        sp.set("limit", String(filters.limit ?? 24));

        const res = await fetch(`/api/formasi?${sp.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as FormasiPageResponse;
        setData(json);
        setSelected((prev) =>
          prev && json.items.some((i) => i.id === prev.id)
            ? prev
            : (json.items[0] ?? null)
        );
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Gagal memuat daftar formasi. Periksa koneksi lalu coba lagi.");
        }
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [filters]);

  const updateFilters = (patch: Partial<FormasiQuery>) => {
    setFilters((prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }));
  };

  const handleHeroQuickAction = (patch: {
    skb_type?: string;
    tingkat_persaingan?: string;
  }) => {
    updateFilters(patch);
    document
      .getElementById("filter-workspace")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-6">
      <HeroBanner meta={meta} onQuickAction={handleHeroQuickAction} />

      {/* Strip Logo Instansi Cepat */}
      <section aria-label="Pilih instansi cepat" className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#111111]">
            Pilih Instansi ({meta.instansi.length})
          </h2>
          <Link
            href="/instansi"
            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#111111] underline decoration-2 underline-offset-4 hover:text-neutral-700"
          >
            <span>Lihat direktori lengkap</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </Link>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2">
          {meta.instansi.map((inst) => {
            const active = filters.instansi === inst.instansi;
            return (
              <button
                key={inst.instansi}
                type="button"
                onClick={() =>
                  updateFilters({ instansi: active ? "" : inst.instansi })
                }
                className={`flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl border-2 border-[#111111] px-3 py-2 text-left transition-all ${
                  active
                    ? "bg-[#ffe500] translate-x-[1px] translate-y-[1px] shadow-[2px_2px_0px_0px_#111111]"
                    : "bg-white shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fff9cc] hover:shadow-[4px_4px_0px_0px_#111111]"
                }`}
              >
                <InstansiLogo instansi={inst.instansi} size="sm" />
                <div className="max-w-[140px]">
                  <p className="truncate text-xs font-extrabold text-[#111111]">
                    {shortInstansi(inst.instansi)}
                  </p>
                  <p className="font-mono text-[10px] font-bold text-neutral-600">
                    {formatNumber(inst.kuota_total)} kursi
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <FilterBar
        filters={filters}
        meta={meta}
        instansiList={meta.instansi}
        prodiOptions={prodiOptions}
        prodiLoading={prodiLoading}
        onChange={updateFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
      />

      {/* Result Counter */}
      <div className="flex items-center justify-between px-1 text-xs font-bold text-[#111111]">
        <p className="inline-flex items-center gap-2">
          <span>Menampilkan</span>
          <span className="rounded-md border-[1.5px] border-[#111111] bg-[#ffe500] px-2 py-0.5 font-mono font-extrabold tabular-nums shadow-[2px_2px_0px_0px_#111111]">
            {formatNumber(data.total)}
          </span>
          <span>formasi</span>
          {data.total > 0 && (
            <span className="font-semibold text-neutral-600">
              · Hal {data.page}/{data.total_pages}
            </span>
          )}
        </p>

        {loading && (
          <span className="inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-[#111111] bg-[#7dd3fc] px-2.5 py-1 font-bold text-[#111111]">
            <Loader2 className="h-3.5 w-3.5 animate-spin stroke-[2.5]" />
            Memfilter...
          </span>
        )}
      </div>

      {error && (
        <div className="rounded-xl border-2 border-[#111111] bg-[#ff8fa3] px-4 py-3 text-sm font-bold text-[#111111] shadow-[4px_4px_0px_0px_#111111]">
          {error}
        </div>
      )}

      {/* Master-Detail Grid */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="space-y-3.5 lg:col-span-7">
          {data.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#111111] bg-white p-12 text-center shadow-[5px_5px_0px_0px_#111111]">
              <SearchX className="h-10 w-10 stroke-[2.2] text-[#111111]" />
              <p className="mt-3 font-display text-base font-bold text-[#111111]">
                Formasi tidak ditemukan
              </p>
              <p className="mt-1 max-w-sm text-xs font-medium text-neutral-600">
                Coba gunakan kata kunci jurusan yang lebih singkat atau reset
                filter yang aktif.
              </p>
              <Button
                variant="yellow"
                size="sm"
                onClick={() => setFilters(DEFAULT_FILTERS)}
                className="mt-4"
              >
                Reset semua filter
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-1">
              {data.items.map((item) => (
                <FormasiCard
                  key={item.id}
                  item={item}
                  selected={selected?.id === item.id}
                  onSelect={() => {
                    setSelected(item);
                    setMobileDetailOpen(true);
                  }}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {data.total_pages > 1 && (
            <div className="flex items-center justify-between rounded-xl border-2 border-[#111111] bg-white px-4 py-3 text-xs shadow-[4px_4px_0px_0px_#111111]">
              <Button
                variant="white"
                size="sm"
                disabled={data.page <= 1 || loading}
                onClick={() => updateFilters({ page: data.page - 1 })}
              >
                <ChevronLeft className="h-4 w-4 stroke-[2.5]" />
                Sebelumnya
              </Button>

              <span className="font-mono font-extrabold tabular-nums text-[#111111]">
                {data.page} / {data.total_pages}
              </span>

              <Button
                variant="yellow"
                size="sm"
                disabled={data.page >= data.total_pages || loading}
                onClick={() => updateFilters({ page: data.page + 1 })}
              >
                Berikutnya
                <ChevronRight className="h-4 w-4 stroke-[2.5]" />
              </Button>
            </div>
          )}
        </div>

        {/* Sticky Detail Inspector (Desktop) */}
        <aside className="hidden lg:sticky lg:top-20 lg:col-span-5 lg:block">
          <DetailPanel item={selected} persyaratanRef={data.persyaratan_ref} />
        </aside>
      </div>

      {/* Animated Mobile Sheet */}
      <AnimatePresence>
        {mobileDetailOpen && selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-end bg-[#111111]/55 p-2 sm:items-center sm:justify-center lg:hidden"
            onClick={() => setMobileDetailOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <DetailPanel
                item={selected}
                persyaratanRef={data.persyaratan_ref}
                onCloseMobile={() => setMobileDetailOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
