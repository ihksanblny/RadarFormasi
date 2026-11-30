import { NextRequest, NextResponse } from "next/server";
import { getAvailableProdi } from "@/lib/formasi-store";

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const items = await getAvailableProdi({
      instansi: sp.get("instansi") ?? undefined,
      jenjang: sp.get("jenjang") ?? undefined,
    });
    return NextResponse.json(
      { total: items.length, items },
      {
        headers: {
          "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
        },
      }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memuat daftar jurusan";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
