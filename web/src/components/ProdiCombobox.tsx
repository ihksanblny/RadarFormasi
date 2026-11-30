"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, GraduationCap, Loader2, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import type { ProdiOption } from "@/types/formasi";

interface ProdiComboboxProps {
  value: string;
  options: ProdiOption[];
  loading: boolean;
  instansiLabel?: string;
  onChange: (value: string) => void;
}

export function ProdiCombobox({
  value,
  options,
  loading,
  instansiLabel,
  onChange,
}: ProdiComboboxProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setSearch("");
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? options.filter((o) => o.name.toLowerCase().includes(q))
      : options;
    return list.slice(0, 120);
  }, [options, search]);

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={cn(
          "inline-flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border-2 border-[#111111] px-3 text-left text-xs font-bold text-[#111111] shadow-[3px_3px_0px_0px_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#111111]",
          value ? "bg-[#86efac]" : "bg-white hover:bg-[#fff9cc]"
        )}
      >
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <GraduationCap className="h-3.5 w-3.5 shrink-0 stroke-[2.5]" />
          <span className="truncate">
            {value ||
              (loading
                ? "Memuat jurusan..."
                : `Semua Jurusan (${formatNumber(options.length)})`)}
          </span>
        </span>
        {value ? (
          <span
            role="button"
            tabIndex={0}
            aria-label="Hapus filter jurusan"
            onClick={(e) => {
              e.stopPropagation();
              onChange("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.stopPropagation();
                onChange("");
              }
            }}
            className="rounded border border-[#111111] bg-white p-0.5 hover:bg-[#ff8fa3]"
          >
            <X className="h-3 w-3 stroke-[2.5]" />
          </span>
        ) : loading ? (
          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 stroke-[2.5]" />
        )}
      </button>

      {open && (
        <>
          {/* Mobile backdrop */}
          <div
            className="fixed inset-0 z-40 bg-[#111111]/45 sm:hidden"
            onClick={() => setOpen(false)}
          />

          <div className="fixed inset-x-3 bottom-3 z-50 flex max-h-[75dvh] flex-col overflow-hidden rounded-2xl border-2 border-[#111111] bg-white shadow-[6px_6px_0px_0px_#111111] sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:top-12 sm:max-h-80 sm:w-80 sm:rounded-xl">
            <div className="border-b-2 border-[#111111] bg-[#fffdf5] p-2.5">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="truncate text-[11px] font-extrabold uppercase tracking-wide text-neutral-600">
                  {instansiLabel
                    ? `Jurusan di ${instansiLabel}`
                    : "Semua Jurusan Tersedia"}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup daftar jurusan"
                  className="rounded border border-[#111111] bg-white p-1 text-[#111111] sm:hidden"
                >
                  <X className="h-3.5 w-3.5 stroke-[2.5]" />
                </button>
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 stroke-[2.5] text-[#111111]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Ketik nama jurusan (mis. informatika)..."
                  className="h-10 w-full rounded-lg border-2 border-[#111111] bg-white pl-8 pr-3 text-base font-semibold text-[#111111] placeholder:text-neutral-500 focus:bg-[#fff9cc] focus:outline-none sm:h-9 sm:text-xs"
                />
              </div>
            </div>

            <div
              role="listbox"
              className="flex-1 overflow-y-auto p-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            >
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2.5 text-left text-xs font-bold transition-colors sm:py-2",
                  !value ? "bg-[#ffe500]" : "hover:bg-[#fff9cc]"
                )}
              >
                <span>Semua Jurusan ({formatNumber(options.length)})</span>
                {!value && <Check className="h-4 w-4 stroke-[3]" />}
              </button>

              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs font-medium text-neutral-500">
                  Jurusan tidak ditemukan di instansi ini.
                </p>
              ) : (
                filtered.map((opt) => {
                  const active = value === opt.name;
                  return (
                    <button
                      key={opt.name}
                      type="button"
                      onClick={() => {
                        onChange(opt.name);
                        setOpen(false);
                      }}
                      className={cn(
                        "mt-0.5 flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2.5 text-left text-xs font-bold transition-colors sm:py-2",
                        active ? "bg-[#86efac]" : "hover:bg-[#ffe500]"
                      )}
                    >
                      <span className="min-w-0 flex-1 leading-snug">
                        {opt.name}
                      </span>
                      <span className="shrink-0 rounded bg-[#111111] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        {opt.count}
                      </span>
                    </button>
                  );
                })
              )}
              {options.length > 120 && !search && (
                <p className="px-2 py-2 text-center text-[11px] font-medium text-neutral-500">
                  Menampilkan 120 jurusan terbanyak. Ketik untuk mencari lainnya.
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
