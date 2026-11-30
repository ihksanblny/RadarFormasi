import { NextRequest, NextResponse } from "next/server";
import { queryFormasi } from "@/lib/formasi-store";
import type { FormasiQuery } from "@/types/formasi";

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const sortParam = sp.get("sort");
    const validSorts = new Set(["skor_asc", "skor_desc", "kuota_desc", "gaji_desc"]);

    const query: FormasiQuery = {
      q: sp.get("q") ?? undefined,
      instansi: sp.get("instansi") ?? undefined,
      prodi: sp.get("prodi") ?? undefined,
      skb_type: sp.get("skb_type") ?? undefined,
      tingkat_persaingan: sp.get("tingkat_persaingan") ?? undefined,
      jenis_formasi: sp.get("jenis_formasi") ?? undefined,
      jenjang: sp.get("jenjang") ?? undefined,
      sort: validSorts.has(sortParam ?? "")
        ? (sortParam as FormasiQuery["sort"])
        : "skor_asc",
      page: Number(sp.get("page") ?? 1),
      limit: Number(sp.get("limit") ?? 24),
    };

    const result = await queryFormasi(query);
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Terjadi kesalahan server";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
