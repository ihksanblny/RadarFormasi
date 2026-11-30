import { NextResponse } from "next/server";
import { getMeta } from "@/lib/formasi-store";

export async function GET() {
  try {
    const meta = await getMeta();
    return NextResponse.json(meta, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memuat metadata";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
