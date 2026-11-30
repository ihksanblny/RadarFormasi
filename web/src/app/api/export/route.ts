import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { RELEASE_BASE_URL } from "@/lib/formasi-store";

export async function GET() {
  // Lokal: stream langsung dari ../public/data/formasi_cpns_2026.csv
  try {
    const localCsv = path.resolve(
      process.cwd(),
      "..",
      "public",
      "data",
      "formasi_cpns_2026.csv"
    );
    const bytes = await readFile(localCsv);
    return new NextResponse(bytes, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="formasi_cpns_2026.csv"',
      },
    });
  } catch {
    // Production (Vercel/Netlify): redirect langsung ke GitHub Release (0 bandwidth serverless)
    return NextResponse.redirect(`${RELEASE_BASE_URL}/formasi_cpns_2026.csv`, 302);
  }
}
