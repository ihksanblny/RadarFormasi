import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { InfoHub } from "@/components/InfoHub";
import { getMeta } from "@/lib/formasi-store";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Info, Jadwal, Regulasi PDF & Kanal Resmi CPNS 2026 — RadarFormasi",
  description:
    "Jadwal resmi Surat BKN 7758/2026, PermenPAN-RB 18/2026, KepmenPAN-RB 674/2026, passing grade SKD, serta tautan portal pengumuman PDF dan sosmed resmi 23 instansi CPNS 2026.",
};

export default async function InfoPage() {
  const meta = await getMeta();

  return (
    <div className="min-h-screen">
      <Header meta={meta} />

      <main className="mx-auto max-w-7xl px-3.5 py-5 sm:px-6 sm:py-8">
        <InfoHub />

        <footer className="mt-10 rounded-xl border-2 border-[#111111] bg-white px-4 py-4 text-xs font-medium leading-relaxed text-neutral-700 shadow-[4px_4px_0px_0px_#111111] sm:mt-12 sm:px-5">
          <strong className="font-extrabold text-[#111111]">Catatan:</strong>{" "}
          Seluruh tautan mengarah langsung ke domain resmi pemerintah (`*.go.id`)
          dan akun media sosial terverifikasi. Seluruh tahapan CPNS 2026 tidak
          dipungut biaya apa pun.
        </footer>
      </main>
    </div>
  );
}
