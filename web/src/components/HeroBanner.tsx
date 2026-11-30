"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles, Zap } from "lucide-react";
import { formatNumber } from "@/lib/format";
import type { MetaData } from "@/types/formasi";

interface HeroBannerProps {
  meta: MetaData;
  onQuickAction: (patch: { skb_type?: string; tingkat_persaingan?: string }) => void;
}

export function HeroBanner({ meta, onQuickAction }: HeroBannerProps) {
  const catOnly = meta.skb_breakdown.CAT_ONLY ?? 0;
  const lowComp = meta.persaingan_breakdown.Rendah ?? 0;

  return (
    <section className="overflow-hidden rounded-2xl border-2 border-[#111111] bg-white shadow-[6px_6px_0px_0px_#111111]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Kiri: Headline, CTA & Stat Stack */}
        <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
          <div>
            <h1 className="font-display text-2xl font-bold uppercase leading-[1.08] tracking-[-0.03em] text-[#111111] sm:text-4xl lg:text-[44px]">
              Cek Formasi{" "}
              <span className="inline-block -rotate-1 rounded-lg border-2 border-[#111111] bg-[#ffe500] px-2.5 py-0.5 shadow-[3px_3px_0px_0px_#111111]">
                CPNS 2026
              </span>{" "}
              Tanpa Ribet.
            </h1>

            <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-neutral-700 sm:text-base">
              Saring ribuan formasi berdasarkan jurusan, pisahkan{" "}
              <strong className="rounded bg-[#86efac] px-1.5 py-0.5 font-bold text-[#111111]">
                SKB Hanya CAT
              </strong>{" "}
              vs Non-CAT, dan ukur indeks persaingan sebelum Anda menentukan
              pilihan di SSCASN.
            </p>

            {/* Quick Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onQuickAction({ skb_type: "CAT_ONLY", tingkat_persaingan: "" })
                }
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-[#111111] bg-[#86efac] px-4 text-xs font-extrabold uppercase tracking-wide text-[#111111] shadow-[4px_4px_0px_0px_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#111111]"
              >
                <Zap className="h-4 w-4 stroke-[2.5]" />
                <span>SKB Hanya CAT ({formatNumber(catOnly)})</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onQuickAction({ skb_type: "", tingkat_persaingan: "Rendah" })
                }
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-[#111111] bg-[#7dd3fc] px-4 text-xs font-extrabold uppercase tracking-wide text-[#111111] shadow-[4px_4px_0px_0px_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#111111]"
              >
                <Sparkles className="h-4 w-4 stroke-[2.5]" />
                <span>Peluang Rendah ({formatNumber(lowComp)})</span>
                <ArrowDownRight className="h-4 w-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Inline Neo-Brutalist Stat Strip */}
          <div className="mt-6 grid grid-cols-3 divide-x-2 divide-[#111111] rounded-xl border-2 border-[#111111] bg-[#fffdf5] shadow-[4px_4px_0px_0px_#111111]">
            <div className="px-3.5 py-2.5">
              <p className="font-mono text-lg font-extrabold tabular-nums text-[#111111] sm:text-xl">
                {formatNumber(meta.total_formasi)}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-neutral-600">
                Formasi
              </p>
            </div>
            <div className="px-3.5 py-2.5">
              <p className="font-mono text-lg font-extrabold tabular-nums text-[#111111] sm:text-xl">
                {formatNumber(meta.total_kuota)}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-neutral-600">
                Total Kursi
              </p>
            </div>
            <div className="px-3.5 py-2.5">
              <p className="font-mono text-lg font-extrabold tabular-nums text-[#111111] sm:text-xl">
                {meta.instansi.length}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-neutral-600">
                Instansi Pusat
              </p>
            </div>
          </div>
        </div>

        {/* Kanan: Split Lavender Panel + Custom Neo-Brutalist Mascot */}
        <div className="relative flex items-center justify-center border-t-2 border-[#111111] bg-[#c0a6ff] p-6 lg:col-span-5 lg:border-l-2 lg:border-t-0">
          {/* Sticker Mengambang */}
          <div className="absolute left-4 top-4 z-10 -rotate-3 rounded-lg border-2 border-[#111111] bg-[#ffe500] px-3 py-1 font-mono text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_0px_#111111]">
            100% DATA RESMI BKN
          </div>

          <motion.div
            initial={{ rotate: -2, scale: 0.96 }}
            animate={{ rotate: 0, scale: 1 }}
            whileHover={{ rotate: 2, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative h-44 w-44 sm:h-60 sm:w-60 lg:h-72 lg:w-72"
          >
            <Image
              src="/images/hero-mascot.jpg"
              alt="Maskot RadarFormasi CPNS 2026"
              fill
              priority
              sizes="(max-width: 1024px) 256px, 288px"
              className="rounded-xl object-contain"
            />
          </motion.div>

          <div className="absolute bottom-4 right-4 z-10 rotate-2 rounded-lg border-2 border-[#111111] bg-[#86efac] px-3 py-1 font-mono text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_0px_#111111]">
            SKB CAT + SKOR LIVE
          </div>
        </div>
      </div>
    </section>
  );
}
