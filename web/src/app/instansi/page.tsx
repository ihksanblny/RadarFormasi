import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { InstansiDirectory } from "@/components/InstansiDirectory";
import { getMeta } from "@/lib/formasi-store";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Daftar Instansi CPNS 2026 — RadarFormasi",
  description:
    "Jelajahi 18 kementerian dan lembaga pusat CPNS 2026 lengkap dengan logo resmi, kuota, dan skema SKB CAT vs Non-CAT.",
};

export default async function InstansiPage() {
  const meta = await getMeta();

  return (
    <div className="min-h-screen">
      <Header meta={meta} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 rounded-2xl border-2 border-[#111111] bg-[#c4b5fd] p-6 shadow-[6px_6px_0px_0px_#111111]">
          <h1 className="font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[#111111] sm:text-4xl">
            Daftar Instansi CPNS 2026
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-semibold text-[#111111]/85">
            Pilih kementerian atau lembaga di bawah ini untuk langsung melihat
            seluruh formasi, kualifikasi jurusan, dan prediksi persaingannya.
          </p>
        </div>

        <InstansiDirectory instansiList={meta.instansi} />
      </main>
    </div>
  );
}
