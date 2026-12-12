"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Building2, Download, Radar, Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatUpdatedWIB } from "@/lib/format";
import type { MetaData } from "@/types/formasi";

interface HeaderProps {
  meta: MetaData;
}

export function Header({ meta }: HeaderProps) {
  const pathname = usePathname();
  const isInstansi = pathname.startsWith("/instansi");
  const isInfo = pathname.startsWith("/info");

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#111111] bg-[#fffdf5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#ffe500] text-[#111111] shadow-[3px_3px_0px_0px_#111111]">
            <Radar className="h-5 w-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-[-0.03em] text-[#111111]">
                RADARFORMASI
              </span>
              <span className="hidden rounded-md border-[1.5px] border-[#111111] bg-[#c4b5fd] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#111111] shadow-[2px_2px_0px_0px_#111111] sm:inline-block">
                CPNS 2026
              </span>
            </div>
            <p className="hidden text-[11px] font-semibold text-neutral-600 md:block">
              Update terakhir{" "}
              <span className="font-mono text-[#111111]">
                {formatUpdatedWIB(meta.updated_at_wib)}
              </span>
            </p>
          </div>
        </Link>

        {/* Menu Navigasi */}
        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-2"
        >
          <Link
            href="/"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-lg border-2 border-[#111111] px-2.5 text-xs font-extrabold transition-all sm:px-3",
              !isInstansi && !isInfo
                ? "bg-[#ffe500] text-[#111111] shadow-[2px_2px_0px_0px_#111111]"
                : "bg-white text-[#111111] shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fff9cc] hover:shadow-[4px_4px_0px_0px_#111111]"
            )}
          >
            <Search className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Formasi</span>
          </Link>

          <Link
            href="/instansi"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-lg border-2 border-[#111111] px-2.5 text-xs font-extrabold transition-all sm:px-3",
              isInstansi
                ? "bg-[#c4b5fd] text-[#111111] shadow-[2px_2px_0px_0px_#111111]"
                : "bg-white text-[#111111] shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fff9cc] hover:shadow-[4px_4px_0px_0px_#111111]"
            )}
          >
            <Building2 className="h-3.5 w-3.5 stroke-[2.5]" />
            <span className="hidden sm:inline">Instansi</span>
            <span className="rounded bg-[#111111] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
              {meta.instansi.length}
            </span>
          </Link>

          <Link
            href="/info"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-lg border-2 border-[#111111] px-2.5 text-xs font-extrabold transition-all sm:px-3",
              isInfo
                ? "bg-[#7dd3fc] text-[#111111] shadow-[2px_2px_0px_0px_#111111]"
                : "bg-white text-[#111111] shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fff9cc] hover:shadow-[4px_4px_0px_0px_#111111]"
            )}
          >
            <BookOpen className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Info &amp; PDF</span>
          </Link>

          <a
            href="/api/export"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border-2 border-[#111111] bg-[#86efac] px-3 text-xs font-extrabold uppercase tracking-wide text-[#111111] shadow-[3px_3px_0px_0px_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#111111]"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.5]" />
            <span className="hidden sm:inline">CSV</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
