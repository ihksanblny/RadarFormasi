import { GraduationCap, MapPin, Users } from "lucide-react";
import { InstansiLogo } from "@/components/InstansiLogo";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import {
  formatNumber,
  formatRupiahShort,
  shortInstansi,
  skbLabel,
  skbTone,
  tierTone,
} from "@/lib/format";
import type { FormasiItem } from "@/types/formasi";

interface FormasiCardProps {
  item: FormasiItem;
  selected: boolean;
  onSelect: () => void;
}

export function FormasiCard({ item, selected, onSelect }: FormasiCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group w-full cursor-pointer rounded-xl border-2 border-[#111111] p-4 text-left transition-all",
        selected
          ? "bg-[#fff3a1] shadow-[6px_6px_0px_0px_#111111] -translate-x-0.5 -translate-y-0.5"
          : "bg-white shadow-[4px_4px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fffdf5] hover:shadow-[6px_6px_0px_0px_#111111]"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <InstansiLogo instansi={item.instansi} size="sm" className="mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold uppercase tracking-wide text-neutral-600">
              {shortInstansi(item.instansi)}
            </p>
            <h3 className="mt-0.5 font-display text-base font-bold leading-snug tracking-[-0.01em] text-[#111111]">
              {item.nama_jabatan}
            </h3>
          </div>
        </div>

        <Badge tone={tierTone(item.tingkat_persaingan)} className="shrink-0">
          <span className="font-mono tabular-nums">{item.skor_persaingan}</span>
          <span>· {item.tingkat_persaingan}</span>
        </Badge>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-neutral-700">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#111111]" />
          <span className="max-w-[230px] truncate">{item.lokasi_formasi}</span>
        </span>
        <span className="inline-flex items-center gap-1 font-mono font-extrabold tabular-nums text-[#111111]">
          <Users className="h-3.5 w-3.5 stroke-[2.5]" />
          {formatNumber(item.jumlah)} kursi
        </span>
        {item.group_pendidikan && (
          <span className="inline-flex items-center gap-1">
            <GraduationCap className="h-3.5 w-3.5 stroke-[2.5] text-[#111111]" />
            <span className="max-w-[170px] truncate">{item.group_pendidikan}</span>
          </span>
        )}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-neutral-300 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={skbTone(item.skb_type)}>{skbLabel(item.skb_type)}</Badge>
          <Badge tone="neutral">{item.jenis_formasi}</Badge>
        </div>

        <span className="rounded-md border-[1.5px] border-[#111111] bg-[#111111] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[#ffe500]">
          {formatRupiahShort(item.penghasilan_min, item.penghasilan_max)}
        </span>
      </div>
    </button>
  );
}
