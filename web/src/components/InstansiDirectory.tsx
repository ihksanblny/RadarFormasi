"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Users, X } from "lucide-react";
import { InstansiLogo } from "@/components/InstansiLogo";
import { Badge } from "@/components/ui/badge";
import { formatNumber, shortInstansi, skbLabel, skbTone } from "@/lib/format";
import { getSKDBenchmark } from "@/lib/skd-benchmark";
import type { InstansiSummary } from "@/types/formasi";

interface InstansiDirectoryProps {
  instansiList: InstansiSummary[];
}

export function InstansiDirectory({ instansiList }: InstansiDirectoryProps) {
  const [query, setQuery] = useState("");
  const [skbFilter, setSkbFilter] = useState<string>("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return instansiList.filter((item) => {
      if (skbFilter !== "ALL" && item.skb_type !== skbFilter) return false;
      if (q) {
        const hay = `${item.instansi} ${shortInstansi(item.instansi)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [instansiList, query, skbFilter]);

  const tabs = [
    { id: "ALL", label: "Semua", count: instansiList.length, bg: "bg-[#ffe500]" },
    {
      id: "CAT_ONLY",
      label: "Hanya CAT",
      count: instansiList.filter((i) => i.skb_type === "CAT_ONLY").length,
      bg: "bg-[#86efac]",
    },
    {
      id: "HYBRID_PER_JABATAN",
      label: "Hybrid",
      count: instansiList.filter((i) => i.skb_type === "HYBRID_PER_JABATAN").length,
      bg: "bg-[#7dd3fc]",
    },
    {
      id: "CAT_PLUS_NON_CAT",
      label: "CAT + Non-CAT",
      count: instansiList.filter((i) => i.skb_type === "CAT_PLUS_NON_CAT").length,
      bg: "bg-[#fdba74]",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Search + Filter Strip */}
      <div className="flex flex-col gap-3 rounded-2xl border-2 border-[#111111] bg-white p-4 shadow-[5px_5px_0px_0px_#111111] lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[2.5] text-[#111111]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kementerian atau lembaga (mis. keuangan, bpk, kejaksaan)..."
            className="h-11 w-full rounded-xl border-2 border-[#111111] bg-[#fffdf5] pl-10 pr-10 text-sm font-semibold text-[#111111] placeholder:font-medium placeholder:text-neutral-500 shadow-[3px_3px_0px_0px_#111111] focus:bg-[#fff9cc] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian instansi"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-[#111111] bg-[#ff8fa3] p-1 text-[#111111]"
            >
              <X className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSkbFilter(t.id)}
              className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border-2 border-[#111111] px-3 text-xs font-extrabold transition-all ${
                skbFilter === t.id
                  ? `${t.bg} translate-x-[1px] translate-y-[1px] shadow-[2px_2px_0px_0px_#111111]`
                  : "bg-white shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fffdf5] hover:shadow-[4px_4px_0px_0px_#111111]"
              }`}
            >
              <span>{t.label}</span>
              <span className="rounded bg-[#111111] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                {t.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid Kartu Instansi */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const skd = getSKDBenchmark(item.instansi);
          return (
            <Link
              key={item.instansi}
              href={`/?instansi=${encodeURIComponent(item.instansi)}#filter-workspace`}
              className="group flex flex-col justify-between rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-[5px_5px_0px_0px_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fff9cc] hover:shadow-[7px_7px_0px_0px_#111111]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <InstansiLogo instansi={item.instansi} size="lg" />
                  <Badge tone={skbTone(item.skb_type)}>
                    {skbLabel(item.skb_type)}
                  </Badge>
                </div>

                <h2 className="mt-4 font-display text-base font-bold leading-snug text-[#111111]">
                  {shortInstansi(item.instansi)}
                </h2>

                <div className="mt-2.5 text-[11px] font-semibold">
                  {skd.status !== "NO_DATA_2024" ? (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#111111] bg-[#7dd3fc]/40 px-2 py-0.5 font-mono text-[#111111]">
                      {skd.terendah_lolos && skd.tertinggi_lolos
                        ? `SKD 2024: ${skd.terendah_lolos}–${skd.tertinggi_lolos} (med ${skd.median_lolos})`
                        : `SKD 2024: median ${skd.median_lolos}`}
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-md border border-neutral-300 bg-neutral-100 px-2 py-0.5 text-neutral-600">
                      SKD 2024: Belum ada data publik
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-neutral-300 pt-3.5 text-xs">
                <div className="flex items-center gap-3 font-mono font-extrabold tabular-nums text-[#111111]">
                  <span>{formatNumber(item.formasi_count)} formasi</span>
                  <span className="text-neutral-400">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 stroke-[2.5]" />
                    {formatNumber(item.kuota_total)}
                  </span>
                </div>

                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border-[1.5px] border-[#111111] bg-[#ffe500] text-[#111111] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
