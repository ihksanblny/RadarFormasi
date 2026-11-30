"use client";

import { useEffect, useRef } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { ProdiCombobox } from "@/components/ProdiCombobox";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatNumber, shortInstansi } from "@/lib/format";
import type {
  FormasiQuery,
  InstansiSummary,
  MetaData,
  ProdiOption,
} from "@/types/formasi";

interface FilterBarProps {
  filters: FormasiQuery;
  meta: MetaData;
  instansiList: InstansiSummary[];
  prodiOptions: ProdiOption[];
  prodiLoading: boolean;
  onChange: (patch: Partial<FormasiQuery>) => void;
  onReset: () => void;
}

const ALL = "__all__";

export function FilterBar({
  filters,
  meta,
  instansiList,
  prodiOptions,
  prodiLoading,
  onChange,
  onReset,
}: FilterBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const hasActiveFilter = Boolean(
    filters.q ||
      filters.instansi ||
      filters.prodi ||
      filters.skb_type ||
      filters.tingkat_persaingan ||
      filters.jenjang ||
      filters.jenis_formasi
  );

  const quickTabs = [
    {
      id: "all",
      label: "Semua",
      count: meta.total_formasi,
      activeBg: "bg-[#ffe500]",
      active: !filters.skb_type && !filters.tingkat_persaingan,
      apply: () => onChange({ skb_type: "", tingkat_persaingan: "" }),
    },
    {
      id: "cat",
      label: "Hanya CAT",
      count: meta.skb_breakdown.CAT_ONLY ?? 0,
      activeBg: "bg-[#86efac]",
      active: filters.skb_type === "CAT_ONLY" && !filters.tingkat_persaingan,
      apply: () => onChange({ skb_type: "CAT_ONLY", tingkat_persaingan: "" }),
    },
    {
      id: "noncat",
      label: "CAT + Non-CAT",
      count: meta.skb_breakdown.CAT_PLUS_NON_CAT ?? 0,
      activeBg: "bg-[#fdba74]",
      active:
        filters.skb_type === "CAT_PLUS_NON_CAT" && !filters.tingkat_persaingan,
      apply: () =>
        onChange({ skb_type: "CAT_PLUS_NON_CAT", tingkat_persaingan: "" }),
    },
    {
      id: "low",
      label: "Persaingan Rendah",
      count: meta.persaingan_breakdown.Rendah ?? 0,
      activeBg: "bg-[#7dd3fc]",
      active: filters.tingkat_persaingan === "Rendah",
      apply: () =>
        onChange({
          tingkat_persaingan:
            filters.tingkat_persaingan === "Rendah" ? "" : "Rendah",
          skb_type: "",
        }),
    },
  ];

  return (
    <section
      id="filter-workspace"
      className="rounded-2xl border-2 border-[#111111] bg-white p-3.5 shadow-[5px_5px_0px_0px_#111111] sm:p-5"
    >
      {/* Baris 1: Pencarian Utama + Quick Tabs */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[2.5] text-[#111111]" />
          <input
            ref={inputRef}
            type="text"
            value={filters.q ?? ""}
            onChange={(e) => onChange({ q: e.target.value })}
            placeholder="Cari jabatan, jurusan, atau lokasi..."
            className="h-11 w-full rounded-xl border-2 border-[#111111] bg-[#fffdf5] pl-10 pr-12 text-base font-semibold text-[#111111] placeholder:font-medium placeholder:text-neutral-500 shadow-[3px_3px_0px_0px_#111111] transition focus:bg-[#fff9cc] focus:outline-none sm:text-sm"
          />
          {filters.q ? (
            <button
              type="button"
              onClick={() => onChange({ q: "" })}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-[#111111] bg-[#ff8fa3] p-1 text-[#111111] hover:bg-[#ff6b81]"
            >
              <X className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border-[1.5px] border-[#111111] bg-[#ffe500] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-[#111111] sm:inline-block">
              /
            </kbd>
          )}
        </div>

        {/* Scroll horizontal rapi di HP, wrap di tablet/desktop */}
        <div className="-mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {quickTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={tab.apply}
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border-2 border-[#111111] px-3 text-xs font-extrabold transition-all ${
                tab.active
                  ? `${tab.activeBg} translate-x-[1px] translate-y-[1px] shadow-[2px_2px_0px_0px_#111111]`
                  : "bg-white shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fffdf5] hover:shadow-[4px_4px_0px_0px_#111111]"
              }`}
            >
              <span>{tab.label}</span>
              <span className="rounded bg-[#111111] px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums text-white">
                {formatNumber(tab.count)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Baris 2: Filter Instansi, Jurusan (Dinamis), Jenjang, Jenis, Persaingan, Urut */}
      <div className="mt-3.5 grid grid-cols-2 gap-2.5 border-t-2 border-dashed border-neutral-300 pt-3.5 sm:grid-cols-3 lg:grid-cols-12">
        <div className="col-span-2 sm:col-span-1 lg:col-span-3">
          <Select
            value={filters.instansi || ALL}
            onValueChange={(v) =>
              onChange({ instansi: v === ALL ? "" : v })
            }
          >
            <SelectTrigger aria-label="Pilih Instansi">
              <SelectValue placeholder="Semua Instansi" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>
                Semua Instansi ({instansiList.length})
              </SelectItem>
              {instansiList.map((item) => (
                <SelectItem key={item.instansi} value={item.instansi}>
                  {shortInstansi(item.instansi)} ({item.formasi_count})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Filter Jurusan Dinamis (tersedia sesuai instansi & jenjang terpilih) */}
        <div className="col-span-2 sm:col-span-2 lg:col-span-3">
          <ProdiCombobox
            value={filters.prodi ?? ""}
            options={prodiOptions}
            loading={prodiLoading}
            instansiLabel={
              filters.instansi ? shortInstansi(filters.instansi) : undefined
            }
            onChange={(val) => onChange({ prodi: val })}
          />
        </div>

        <div className="col-span-1 lg:col-span-2">
          <Select
            value={filters.jenjang || ALL}
            onValueChange={(v) => onChange({ jenjang: v === ALL ? "" : v })}
          >
            <SelectTrigger aria-label="Pilih Jenjang">
              <SelectValue placeholder="Jenjang" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>Semua Jenjang</SelectItem>
              <SelectItem value="slta">SLTA / SMK</SelectItem>
              <SelectItem value="diploma iii">D-III</SelectItem>
              <SelectItem value="diploma iv">D-IV</SelectItem>
              <SelectItem value="s-1">S-1 / Sarjana</SelectItem>
              <SelectItem value="profesi">Profesi</SelectItem>
              <SelectItem value="s-2">S-2 / Magister</SelectItem>
              <SelectItem value="s-3">S-3 / Doktor</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="col-span-1 lg:col-span-2">
          <Select
            value={filters.jenis_formasi || ALL}
            onValueChange={(v) =>
              onChange({ jenis_formasi: v === ALL ? "" : v })
            }
          >
            <SelectTrigger aria-label="Pilih Jenis Formasi">
              <SelectValue placeholder="Jenis Formasi" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>Semua Jenis</SelectItem>
              <SelectItem value="UMUM">UMUM</SelectItem>
              <SelectItem value="LULUSAN TERBAIK">LULUSAN TERBAIK</SelectItem>
              <SelectItem value="PENYANDANG DISABILITAS">DISABILITAS</SelectItem>
              <SelectItem value="PUTRA/PUTRI PAPUA">PUTRA/PUTRI PAPUA</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="col-span-2 flex items-center gap-2 sm:col-span-2 lg:col-span-2">
          <div className="min-w-0 flex-1">
            <Select
              value={filters.sort ?? "skor_asc"}
              onValueChange={(v) =>
                onChange({ sort: v as FormasiQuery["sort"] })
              }
            >
              <SelectTrigger aria-label="Urutkan">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="skor_asc">Persaingan Terendah</SelectItem>
                <SelectItem value="skor_desc">Persaingan Tertinggi</SelectItem>
                <SelectItem value="kuota_desc">Kuota Terbesar</SelectItem>
                <SelectItem value="gaji_desc">Gaji Tertinggi</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {hasActiveFilter && (
            <Button
              variant="lavender"
              size="sm"
              onClick={onReset}
              aria-label="Reset semua filter"
              className="h-10 shrink-0 px-2.5"
            >
              <RotateCcw className="h-4 w-4 stroke-[2.5]" />
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
