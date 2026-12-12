"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileText,
  Instagram,
  Scale,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { InstansiLogo } from "@/components/InstansiLogo";
import { Badge } from "@/components/ui/badge";
import {
  JADWAL_CPNS_2026,
  KANAL_NASIONAL,
  PORTAL_INSTANSI_2026,
  REGULASI_2026,
} from "@/lib/cpns-info-2026";
import { shortInstansi } from "@/lib/format";
import { SKD_2026_META } from "@/lib/skd-benchmark";
import type { PersyaratanRef } from "@/types/formasi";

interface InfoHubProps {
  persyaratanByInstansi: Record<string, PersyaratanRef[]>;
}

function getStageStatus(start: string, end: string, todayISO: string) {
  if (todayISO > end) return "done" as const;
  if (todayISO >= start && todayISO <= end) return "active" as const;
  return "upcoming" as const;
}

export function InfoHub({ persyaratanByInstansi }: InfoHubProps) {
  const [search, setSearch] = useState("");
  const [expandedInstansi, setExpandedInstansi] = useState<string | null>(null);
  const todayISO = new Date().toISOString().slice(0, 10);

  const filteredPortals = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return PORTAL_INSTANSI_2026;
    return PORTAL_INSTANSI_2026.filter((p) => {
      const hay = `${p.instansi} ${shortInstansi(p.instansi)} ${p.portalLabel} ${p.nomorPengumuman ?? ""} ${p.instagram ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [search]);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-2xl border-2 border-[#111111] bg-[#ffe500] p-5 shadow-[6px_6px_0px_0px_#111111] sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">PERMENPAN-RB 18/2026</Badge>
          <Badge tone="lavender">KEPMENPAN-RB 674/2026</Badge>
          <Badge tone="emerald">SURAT BKN 7758/2026</Badge>
        </div>

        <h1 className="mt-3 font-display text-2xl font-bold uppercase leading-tight tracking-[-0.03em] text-[#111111] sm:text-4xl">
          Pusat Info, Regulasi PDF &amp; Kanal Resmi CPNS 2026
        </h1>
        <p className="mt-2 max-w-3xl text-sm font-semibold leading-relaxed text-[#111111]/85">
          Rangkuman lengkap jadwal nasional, aturan ambang batas SKD, tautan
          dokumen PDF regulasi resmi, serta direktori portal pengumuman dan
          media sosial terverifikasi seluruh 23 instansi CPNS 2026.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { href: "#jadwal", label: "Jadwal Resmi" },
            { href: "#aturan-skd", label: "Passing Grade SKD" },
            { href: "#regulasi-pdf", label: "Dokumen & PDF" },
            { href: "#portal-instansi", label: "Portal & Sosmed 23 Instansi" },
          ].map((a) => (
            <a
              key={a.href}
              href={a.href}
              className="inline-flex h-9 items-center rounded-lg border-2 border-[#111111] bg-white px-3.5 text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_0px_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#c4b5fd] hover:shadow-[4px_4px_0px_0px_#111111]"
            >
              {a.label}
            </a>
          ))}
        </div>
      </section>

      {/* 1. Dokumen Regulasi & PDF */}
      <section id="regulasi-pdf" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 stroke-[2.5] text-[#111111]" />
          <h2 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-[#111111]">
            Dokumen Regulasi &amp; Sumber PDF Resmi
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {REGULASI_2026.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col justify-between rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-[5px_5px_0px_0px_#111111]"
            >
              <div>
                <Badge tone="lavender">{doc.badge}</Badge>
                <h3 className="mt-3 font-display text-base font-bold leading-snug text-[#111111]">
                  {doc.nomor}
                </h3>
                <p className="mt-0.5 text-xs font-bold text-neutral-600">
                  {doc.judul}
                </p>
                <p className="mt-1 font-mono text-[11px] font-semibold text-neutral-500">
                  {doc.tanggal}
                </p>
                <p className="mt-3 text-xs font-medium leading-relaxed text-neutral-700">
                  {doc.ringkasan}
                </p>
              </div>

              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#86efac] px-3 text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_0px_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_#111111]"
              >
                <span>{doc.portalLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 stroke-[2.5]" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Aturan & Passing Grade SKD 2026 */}
      <section id="aturan-skd" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 stroke-[2.5] text-[#111111]" />
          <h2 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-[#111111]">
            Aturan Seleksi &amp; Nilai Ambang Batas SKD 2026
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="overflow-x-auto rounded-2xl border-2 border-[#111111] bg-white shadow-[5px_5px_0px_0px_#111111] lg:col-span-8">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b-2 border-[#111111] bg-[#c4b5fd] font-extrabold uppercase text-[#111111]">
                  <th className="px-4 py-3">Jalur / Kebutuhan</th>
                  <th className="px-3 py-3 text-center">TWK ({SKD_2026_META.twkSoal})</th>
                  <th className="px-3 py-3 text-center">TIU ({SKD_2026_META.tiuSoal})</th>
                  <th className="px-3 py-3 text-center">TKP ({SKD_2026_META.tkpSoal})</th>
                  <th className="px-3 py-3 text-center">Min. Total</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#111111]/15 font-semibold text-[#111111]">
                <tr>
                  <td className="px-4 py-3 font-extrabold">Umum</td>
                  <td className="px-3 py-3 text-center font-mono font-extrabold">65</td>
                  <td className="px-3 py-3 text-center font-mono font-extrabold">80</td>
                  <td className="px-3 py-3 text-center font-mono font-extrabold">166</td>
                  <td className="px-3 py-3 text-center font-mono font-extrabold bg-[#ffe500]/50">311</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-extrabold">Lulusan Terbaik (Cumlaude) &amp; Diaspora</td>
                  <td className="px-3 py-3 text-center font-mono text-neutral-500">—</td>
                  <td className="px-3 py-3 text-center font-mono font-extrabold">85</td>
                  <td className="px-3 py-3 text-center font-mono text-neutral-500">—</td>
                  <td className="px-3 py-3 text-center font-mono font-extrabold bg-[#ffe500]/50">311</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-extrabold">Penyandang Disabilitas &amp; Putra/Putri Papua</td>
                  <td className="px-3 py-3 text-center font-mono text-neutral-500">—</td>
                  <td className="px-3 py-3 text-center font-mono font-extrabold">60</td>
                  <td className="px-3 py-3 text-center font-mono text-neutral-500">—</td>
                  <td className="px-3 py-3 text-center font-mono font-extrabold bg-[#ffe500]/50">286</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-extrabold">Olahragawan Berprestasi</td>
                  <td colSpan={4} className="px-3 py-3 text-center text-neutral-700">
                    Mengikuti nilai terendah pelamar kebutuhan khusus tersebut
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-3 rounded-2xl border-2 border-[#111111] bg-[#fffdf5] p-5 text-xs font-semibold text-[#111111] shadow-[5px_5px_0px_0px_#111111] lg:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase">
              Poin Kunci PermenPAN-RB 18/2026
            </h3>
            <ul className="space-y-2 leading-relaxed text-neutral-800">
              <li>• <strong>110 soal</strong> (100 menit; 130 mnt disabilitas netra), skor maks. <strong>550</strong>.</li>
              <li>• Bobot kelulusan akhir: <strong>SKD 40% + SKB 60%</strong>.</li>
              <li>• Lolos ke SKB: lulus passing grade + peringkat maks. <strong>3× kuota</strong>.</li>
              <li>• Jika nilai SKD sama di batas 3×: prioritas <strong>TKP → TIU → TWK</strong>.</li>
              <li>• Pelamar dapat memilih menggunakan <strong>nilai SKD 2024</strong> yang memenuhi syarat.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Jadwal Resmi CPNS 2026 */}
      <section id="jadwal" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 stroke-[2.5] text-[#111111]" />
          <h2 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-[#111111]">
            Jadwal Resmi Seleksi CPNS 2026
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {JADWAL_CPNS_2026.map((item) => {
            const st = getStageStatus(item.start, item.end, todayISO);
            return (
              <div
                key={item.tahap}
                className={`rounded-xl border-2 border-[#111111] p-4 shadow-[4px_4px_0px_0px_#111111] ${
                  st === "active"
                    ? "bg-[#ffe500]"
                    : st === "done"
                      ? "bg-neutral-100 opacity-80"
                      : item.highlight
                        ? "bg-[#fffdf5]"
                        : "bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-extrabold text-[#111111]">
                    {item.tanggalLabel}
                  </span>
                  {st === "active" && <Badge tone="emerald">AKTIF</Badge>}
                  {st === "done" && <Badge tone="neutral">SELESAI</Badge>}
                </div>
                <p className="mt-2 font-display text-sm font-bold leading-snug text-[#111111]">
                  {item.tahap}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Kanal Nasional + Direktori Portal & Sosmed 23 Instansi */}
      <section id="portal-instansi" className="scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 stroke-[2.5] text-[#111111]" />
            <h2 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-[#111111]">
              Portal Pengumuman PDF &amp; Sosmed Resmi (23 Instansi)
            </h2>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[2.5] text-[#111111]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari instansi, nomor pengumuman, IG..."
              className="h-10 w-full rounded-xl border-2 border-[#111111] bg-white pl-9 pr-9 text-base font-semibold text-[#111111] placeholder:text-neutral-500 shadow-[3px_3px_0px_0px_#111111] focus:bg-[#fff9cc] focus:outline-none sm:text-xs"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Hapus pencarian portal"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-[#111111] bg-[#ff8fa3] p-0.5"
              >
                <X className="h-3.5 w-3.5 stroke-[2.5]" />
              </button>
            )}
          </div>
        </div>

        {/* Kanal Nasional */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {KANAL_NASIONAL.map((k) => (
            <div
              key={k.nama}
              className="flex flex-col justify-between rounded-xl border-2 border-[#111111] bg-[#7dd3fc]/40 p-4 shadow-[4px_4px_0px_0px_#111111]"
            >
              <div>
                <h3 className="font-display text-sm font-bold text-[#111111]">
                  {k.nama}
                </h3>
                <p className="mt-1 text-xs font-medium text-neutral-800">
                  {k.desc}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href={k.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-[#111111] bg-white px-2.5 py-1 text-[11px] font-extrabold text-[#111111] shadow-[2px_2px_0px_0px_#111111] hover:bg-[#ffe500]"
                >
                  <span>Buka Portal</span>
                  <ExternalLink className="h-3 w-3 stroke-[2.5]" />
                </a>
                <a
                  href={`https://www.instagram.com/${k.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-[#111111] bg-[#ff8fa3] px-2.5 py-1 text-[11px] font-extrabold text-[#111111] shadow-[2px_2px_0px_0px_#111111]"
                >
                  <Instagram className="h-3 w-3 stroke-[2.5]" />
                  <span>@{k.instagram}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Grid 23 Instansi */}
        <div className="grid grid-cols-1 items-start gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPortals.map((item) => {
            const syaratList = persyaratanByInstansi[item.instansi] ?? [];
            const isOpen = expandedInstansi === item.instansi;

            return (
              <div
                key={item.instansi}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#111111] bg-white p-4 shadow-[4px_4px_0px_0px_#111111]"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <InstansiLogo instansi={item.instansi} size="md" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-sm font-bold leading-snug text-[#111111]">
                        {shortInstansi(item.instansi)}
                      </h3>
                      {item.nomorPengumuman && (
                        <p className="mt-1 inline-block rounded border border-[#111111] bg-[#fff3a1] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#111111]">
                          No. {item.nomorPengumuman}
                        </p>
                      )}
                      {item.catatan && (
                        <p className="mt-1 text-[11px] font-medium text-neutral-600">
                          {item.catatan}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 space-y-2.5 border-t-2 border-dashed border-neutral-300 pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.pdfUrl && (
                      <a
                        href={item.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-[#111111] bg-[#86efac] px-2.5 py-1.5 text-[11px] font-extrabold text-[#111111] shadow-[2px_2px_0px_0px_#111111] transition hover:-translate-x-0.5 hover:-translate-y-0.5"
                      >
                        <Download className="h-3 w-3 stroke-[2.5]" />
                        <span>Unduh PDF</span>
                      </a>
                    )}

                    <a
                      href={item.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-[#111111] bg-[#ffe500] px-2.5 py-1.5 text-[11px] font-extrabold text-[#111111] shadow-[2px_2px_0px_0px_#111111] transition hover:-translate-x-0.5 hover:-translate-y-0.5"
                    >
                      <FileText className="h-3 w-3 stroke-[2.5]" />
                      <span className="max-w-[140px] truncate">
                        {item.portalLabel}
                      </span>
                      <ExternalLink className="h-3 w-3 stroke-[2.5]" />
                    </a>

                    {item.instagram && (
                      <a
                        href={`https://www.instagram.com/${item.instagram}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-[#111111] bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-[#111111] shadow-[2px_2px_0px_0px_#111111] hover:bg-[#ff8fa3]"
                      >
                        <Instagram className="h-3 w-3 stroke-[2.5]" />
                        <span>@{item.instagram}</span>
                      </a>
                    )}
                  </div>

                  {/* Toggle Daftar Persyaratan Resmi dari BKN */}
                  {syaratList.length > 0 && (
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedInstansi(isOpen ? null : item.instansi)
                        }
                        className="flex w-full cursor-pointer items-center justify-between rounded-lg border-[1.5px] border-[#111111] bg-[#fffdf5] px-3 py-1.5 text-[11px] font-extrabold text-[#111111] transition hover:bg-[#c4b5fd]/40"
                      >
                        <span>
                          Persyaratan Administrasi ({syaratList.length} dokumen)
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5 stroke-[2.5]" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 stroke-[2.5]" />
                        )}
                      </button>

                      {isOpen && (
                        <ul className="mt-2 max-h-64 space-y-2 overflow-y-auto rounded-lg border-[1.5px] border-[#111111] bg-[#fffdf5] p-3">
                          {syaratList.map((s, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-[11px] font-medium leading-relaxed text-neutral-800"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#111111]" />
                              <span>
                                {s.nama}
                                {s.mandatory === 1 && (
                                  <span className="ml-1 rounded border border-[#111111] bg-[#ff8fa3] px-1 py-0.5 text-[9px] font-extrabold text-[#111111]">
                                    WAJIB
                                  </span>
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
