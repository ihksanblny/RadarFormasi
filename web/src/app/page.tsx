import { FormasiExplorer } from "@/components/FormasiExplorer";
import { Header } from "@/components/Header";
import { getAvailableProdi, getMeta, queryFormasi } from "@/lib/formasi-store";

export const revalidate = 3600;

export default async function HomePage() {
  const [meta, initialData, initialProdi] = await Promise.all([
    getMeta(),
    queryFormasi({ sort: "skor_asc", page: 1, limit: 24 }),
    getAvailableProdi({}),
  ]);

  return (
    <div className="min-h-screen">
      <Header meta={meta} />

      <main className="mx-auto max-w-7xl px-3.5 py-5 sm:px-6 sm:py-8">
        <FormasiExplorer
          meta={meta}
          initialData={initialData}
          initialProdi={initialProdi}
        />

        <footer className="mt-10 rounded-xl border-2 border-[#111111] bg-white px-4 py-4 text-xs font-medium leading-relaxed text-neutral-700 shadow-[4px_4px_0px_0px_#111111] sm:mt-12 sm:px-5">
          <strong className="font-extrabold text-[#111111]">
            RadarFormasi
          </strong>{" "}
          adalah portal independen (bukan situs resmi BKN). Data formasi
          disinkronkan otomatis setiap hari pukul 03:30 WIB dari portal publik
          SSCASN BKN. Indeks persaingan bersifat estimasi heuristik awal —
          selalu verifikasi detail terbaru pada pengumuman resmi masing-masing
          instansi.
        </footer>
      </main>
    </div>
  );
}
