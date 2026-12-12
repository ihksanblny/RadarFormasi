"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Info,
  MapPin,
  ShieldAlert,
  X,
} from "lucide-react";
import { InstansiLogo } from "@/components/InstansiLogo";
import { Badge } from "@/components/ui/badge";
import {
  formatNumber,
  formatRupiahFull,
  scoreBarColor,
  skbLabel,
  skbTone,
  tierTone,
} from "@/lib/format";
import {
  getPassingGrade,
  getSKDBenchmark,
  SKD_2026_META,
} from "@/lib/skd-benchmark";
import type { FormasiItem, PersyaratanRef } from "@/types/formasi";

interface DetailPanelProps {
  item: FormasiItem | null;
  persyaratanRef: Record<string, PersyaratanRef>;
  onCloseMobile?: () => void;
}

type TabKey = "ringkasan" | "syarat";

export function DetailPanel({
  item,
  persyaratanRef,
  onCloseMobile,
}: DetailPanelProps) {
  const [tab, setTab] = useState<TabKey>("ringkasan");

  useEffect(() => {
    setTab("ringkasan");
  }, [item?.id]);

  useEffect(() => {
    if (!onCloseMobile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseMobile();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCloseMobile]);

  if (!item) {
    return (
      <div className="flex h-72 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#111111] bg-white p-8 text-center shadow-[5px_5px_0px_0px_#111111]">
        <Briefcase className="h-9 w-9 stroke-[2.2] text-[#111111]" />
        <p className="mt-3 font-display text-base font-bold text-[#111111]">
          Pilih formasi di sebelah kiri
        </p>
        <p className="mt-1 max-w-xs text-xs font-medium text-neutral-600">
          Klik salah satu kartu formasi untuk melihat rincian bobot SKB, indeks
          persaingan, gaji, dan persyaratan administrasi.
        </p>
      </div>
    );
  }

  const prodiList = (item.nama_pendidikan ?? "")
    .split("|")
    .map((p) => p.trim())
    .filter(Boolean);

  const syaratList = (item.persyaratan_ids ?? [])
    .map((pid) => persyaratanRef[pid])
    .filter(Boolean);

  const reasonTags = (item.alasan_skor ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const passingGrade = getPassingGrade(item.jenis_formasi);
  const skd2024 = getSKDBenchmark(item.instansi);

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[#111111] bg-white shadow-[6px_6px_0px_0px_#111111]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header Strip Berwarna */}
          <div className="border-b-2 border-[#111111] bg-[#c4b5fd] px-5 pt-5 pb-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <InstansiLogo instansi={item.instansi} size="md" />
                <div className="min-w-0">
                  <span className="inline-block rounded-md border-[1.5px] border-[#111111] bg-white px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#111111] shadow-[2px_2px_0px_0px_#111111]">
                    {item.instansi}
                  </span>
                  <h2 className="mt-2 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#111111]">
                    {item.nama_jabatan}
                  </h2>
                </div>
              </div>
              {onCloseMobile && (
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Tutup detail"
                  className="rounded-lg border-2 border-[#111111] bg-white p-1.5 text-[#111111] shadow-[2px_2px_0px_0px_#111111] hover:bg-[#ffe500]"
                >
                  <X className="h-4 w-4 stroke-[2.5]" />
                </button>
              )}
            </div>

            <p className="mt-2 flex items-start gap-1.5 text-xs font-semibold leading-relaxed text-[#111111]/85">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5]" />
              <span>{item.lokasi_formasi}</span>
            </p>

            {/* Neo-Brutalist Tab Switcher */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                { id: "ringkasan" as const, label: "Ringkasan & SKB" },
                {
                  id: "syarat" as const,
                  label: `Prodi (${prodiList.length}) & Syarat (${syaratList.length})`,
                },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`cursor-pointer rounded-lg border-2 border-[#111111] py-2 text-xs font-extrabold transition-all ${
                    tab === t.id
                      ? "bg-[#ffe500] text-[#111111] shadow-[3px_3px_0px_0px_#111111]"
                      : "bg-white text-[#111111] hover:bg-[#fff9cc]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Konten Tab */}
          <div className="max-h-[58dvh] space-y-5 overflow-y-auto px-4 py-4 text-sm sm:px-5 sm:py-5 lg:max-h-[calc(100vh-20rem)]">
            {tab === "ringkasan" ? (
              <>
                {/* Chunky Competition Meter */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-[#111111]">
                      Indeks Persaingan
                    </span>
                    <Badge tone={tierTone(item.tingkat_persaingan)}>
                      <span className="font-mono tabular-nums">
                        {item.skor_persaingan}/100
                      </span>
                      <span>· {item.tingkat_persaingan}</span>
                    </Badge>
                  </div>

                  <div className="mt-2.5 h-4 w-full overflow-hidden rounded-lg border-2 border-[#111111] bg-[#fffdf5]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.skor_persaingan}%` }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-full border-r-2 border-[#111111] ${scoreBarColor(
                        item.tingkat_persaingan
                      )}`}
                    />
                  </div>

                  {reasonTags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {reasonTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border-[1.5px] border-[#111111] bg-[#fffdf5] px-2 py-0.5 text-[11px] font-bold text-[#111111]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Passing Grade Resmi & Riwayat SKD 2024 */}
                <div className="space-y-3 border-t-2 border-dashed border-neutral-300 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wide text-[#111111]">
                        Ambang Batas SKD 2026
                      </span>
                      <p className="font-mono text-[10px] font-bold text-neutral-500">
                        {passingGrade.regulasi} · {SKD_2026_META.totalSoal} soal ·{" "}
                        {passingGrade.durasiMenit} mnt
                      </p>
                    </div>
                    <Badge tone="yellow">{passingGrade.label}</Badge>
                  </div>

                  <div className="grid grid-cols-4 divide-x-2 divide-[#111111] overflow-hidden rounded-xl border-2 border-[#111111] bg-[#fffdf5] text-center shadow-[3px_3px_0px_0px_#111111]">
                    <div className="px-2 py-2">
                      <p className="text-[10px] font-bold uppercase text-neutral-500">
                        TWK ({SKD_2026_META.twkSoal})
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-extrabold text-[#111111]">
                        {passingGrade.twk ?? "—"}
                      </p>
                      <p className="font-mono text-[9px] font-semibold text-neutral-500">
                        maks {SKD_2026_META.twkMaks}
                      </p>
                    </div>
                    <div className="px-2 py-2">
                      <p className="text-[10px] font-bold uppercase text-neutral-500">
                        TIU ({SKD_2026_META.tiuSoal})
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-extrabold text-[#111111]">
                        {passingGrade.tiu ?? "—"}
                      </p>
                      <p className="font-mono text-[9px] font-semibold text-neutral-500">
                        maks {SKD_2026_META.tiuMaks}
                      </p>
                    </div>
                    <div className="px-2 py-2">
                      <p className="text-[10px] font-bold uppercase text-neutral-500">
                        TKP ({SKD_2026_META.tkpSoal})
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-extrabold text-[#111111]">
                        {passingGrade.tkp ?? "—"}
                      </p>
                      <p className="font-mono text-[9px] font-semibold text-neutral-500">
                        maks {SKD_2026_META.tkpMaks}
                      </p>
                    </div>
                    <div className="bg-[#ffe500]/60 px-2 py-2">
                      <p className="text-[10px] font-bold uppercase text-neutral-700">
                        Min Total
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-extrabold text-[#111111]">
                        {passingGrade.kumulatif ?? "—"}
                      </p>
                      <p className="font-mono text-[9px] font-semibold text-neutral-700">
                        maks {SKD_2026_META.totalMaks}
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] font-medium leading-relaxed text-neutral-600">
                    {passingGrade.note}
                  </p>

                  {/* Riwayat SKD 2024 Instansi */}
                  <div className="rounded-xl border-2 border-[#111111] bg-white p-3">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#111111]">
                        Riwayat Batas Lolos SKD 2024
                      </span>
                      {skd2024.status === "VERIFIED_2024" && (
                        <Badge tone="sky">Data 2024</Badge>
                      )}
                      {skd2024.status === "EX_SPLIT_2024" && (
                        <Badge tone="lavender">Ref. Pra-Pemekaran</Badge>
                      )}
                      {skd2024.status === "NO_DATA_2024" && (
                        <Badge tone="neutral">Belum Tersedia</Badge>
                      )}
                    </div>

                    {skd2024.status !== "NO_DATA_2024" ? (
                      <>
                        <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                          <div className="rounded-lg border-[1.5px] border-[#111111] bg-[#86efac]/50 px-2 py-1.5">
                            <p className="text-[10px] font-bold uppercase text-neutral-700">
                              Terendah
                            </p>
                            <p className="font-mono text-sm font-extrabold text-[#111111]">
                              {skd2024.terendah_lolos ?? "—"}
                            </p>
                          </div>
                          <div className="rounded-lg border-[1.5px] border-[#111111] bg-[#7dd3fc]/50 px-2 py-1.5">
                            <p className="text-[10px] font-bold uppercase text-neutral-700">
                              Median
                            </p>
                            <p className="font-mono text-sm font-extrabold text-[#111111]">
                              {skd2024.median_lolos ?? "—"}
                            </p>
                          </div>
                          <div className="rounded-lg border-[1.5px] border-[#111111] bg-[#ff8fa3]/50 px-2 py-1.5">
                            <p className="text-[10px] font-bold uppercase text-neutral-700">
                              Tertinggi
                            </p>
                            <p className="font-mono text-sm font-extrabold text-[#111111]">
                              {skd2024.tertinggi_lolos ?? "—"}
                            </p>
                          </div>
                        </div>
                        <p className="mt-2 text-[11px] font-medium leading-relaxed text-neutral-600">
                          {skd2024.catatan}
                        </p>
                      </>
                    ) : (
                      <div className="mt-2 flex items-start gap-2 rounded-lg bg-[#fffdf5] p-2.5 text-[11px] font-medium leading-relaxed text-neutral-700">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#111111]" />
                        <span>{skd2024.catatan}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Skema SKB */}
                <div className="border-t-2 border-dashed border-neutral-300 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-[#111111]">
                      Skema SKB
                    </span>
                    <Badge tone={skbTone(item.skb_type)}>
                      {skbLabel(item.skb_type)}
                    </Badge>
                  </div>

                  {item.cat_weight_pct && (
                    <p className="mt-2 font-mono text-xs font-bold text-neutral-800">
                      Bobot CAT BKN {item.cat_weight_pct}%
                      {item.non_cat_weight_pct && item.non_cat_weight_pct !== "0"
                        ? ` · SKB Tambahan ${item.non_cat_weight_pct}%`
                        : " (100% murni CAT)"}
                    </p>
                  )}

                  {item.non_cat_components && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border-2 border-[#111111] bg-[#fdba74]/45 px-3.5 py-2.5 text-xs text-[#111111]">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.5]" />
                      <div>
                        <p className="font-extrabold">SKB Tambahan Non-CAT</p>
                        <p className="mt-0.5 font-medium leading-relaxed">
                          {item.non_cat_components}
                        </p>
                      </div>
                    </div>
                  )}

                  {item.eliminatory_tests && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-xl border-2 border-[#111111] bg-[#ff8fa3]/45 px-3.5 py-2.5 text-xs text-[#111111]">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.5]" />
                      <div>
                        <p className="font-extrabold">Sistem Gugur (Wajib MS)</p>
                        <p className="mt-0.5 font-medium leading-relaxed">
                          {item.eliminatory_tests}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Info Pokok */}
                <dl className="grid grid-cols-2 gap-3 border-t-2 border-dashed border-neutral-300 pt-4 text-xs">
                  <div className="rounded-xl border-2 border-[#111111] bg-[#fffdf5] p-3">
                    <dt className="font-bold uppercase tracking-wide text-neutral-500">
                      Kebutuhan
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-extrabold text-[#111111]">
                      {formatNumber(item.jumlah)} kursi
                    </dd>
                    <dd className="mt-0.5 text-[11px] font-bold text-neutral-600">
                      {item.jenis_formasi}
                    </dd>
                  </div>

                  <div className="rounded-xl border-2 border-[#111111] bg-[#fffdf5] p-3">
                    <dt className="font-bold uppercase tracking-wide text-neutral-500">
                      Batas Usia
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-extrabold text-[#111111]">
                      {item.usia_min} – {item.usia_max} thn
                    </dd>
                    <dd className="mt-0.5 font-mono text-[11px] font-bold text-neutral-600">
                      {item.jabatan_kode}
                    </dd>
                  </div>

                  <div className="col-span-2 rounded-xl border-2 border-[#111111] bg-[#86efac]/45 p-3">
                    <dt className="font-bold uppercase tracking-wide text-neutral-700">
                      Estimasi Penghasilan
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-extrabold text-[#111111]">
                      {item.penghasilan_min || item.penghasilan_max
                        ? `${formatRupiahFull(
                            item.penghasilan_min
                          )} – ${formatRupiahFull(item.penghasilan_max)}`
                        : "Tidak dicantumkan"}
                    </dd>
                  </div>
                </dl>

                {item.jobdesc && (
                  <div className="border-t-2 border-dashed border-neutral-300 pt-4">
                    <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#111111]">
                      Deskripsi Pekerjaan
                    </h4>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-neutral-700">
                      {item.jobdesc}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#111111]">
                    Kualifikasi Pendidikan ({prodiList.length} prodi)
                  </h4>
                  {prodiList.length > 0 ? (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {prodiList.map((prodi) => (
                        <span
                          key={prodi}
                          className="rounded-md border-[1.5px] border-[#111111] bg-[#fffdf5] px-2.5 py-1 text-[11px] font-bold text-[#111111]"
                        >
                          {prodi}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-1.5 text-xs text-neutral-600">
                      Tidak dicantumkan di portal SSCASN.
                    </p>
                  )}
                </div>

                <div className="border-t-2 border-dashed border-neutral-300 pt-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#111111]">
                    Persyaratan Administrasi ({syaratList.length} dokumen)
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {syaratList.map((syarat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-neutral-800"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.5] text-[#111111]" />
                        <span>
                          {syarat.nama}
                          {syarat.mandatory === 1 && (
                            <span className="ml-1.5 rounded border border-[#111111] bg-[#ff8fa3] px-1.5 py-0.5 text-[10px] font-extrabold text-[#111111]">
                              WAJIB
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>

          {/* CTA Footer (Safe area iOS/Android) */}
          <div className="border-t-2 border-[#111111] bg-[#fffdf5] px-4 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-4">
            <a
              href="https://sscasn.bkn.go.id/daftar-formasi/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#ffe500] px-4 text-xs font-extrabold uppercase tracking-wide text-[#111111] shadow-[4px_4px_0px_0px_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#111111]"
            >
              <span>Daftar di Portal Resmi SSCASN BKN</span>
              <ExternalLink className="h-4 w-4 stroke-[2.5]" />
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
