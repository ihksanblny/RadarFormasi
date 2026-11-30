import type { BadgeProps } from "@/components/ui/badge";
import type { PersainganTier, SKBType } from "@/types/formasi";

const idNumber = new Intl.NumberFormat("id-ID");

export function formatNumber(n: number): string {
  return idNumber.format(n);
}

export function formatRupiahShort(min?: number, max?: number): string {
  if (!min && !max) return "—";
  const fmt = (val: number) => `${(val / 1_000_000).toFixed(1).replace(/\.0$/, "")} jt`;
  if (min && max && min !== max) return `Rp ${fmt(min)} – ${fmt(max)}`;
  return `Rp ${fmt(max || min || 0)}`;
}

export function formatRupiahFull(val?: number): string {
  if (!val) return "—";
  return `Rp ${idNumber.format(val)}`;
}

export function formatUpdatedWIB(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return (
    new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    }).format(d) + " WIB"
  );
}

export function skbLabel(type: SKBType): string {
  switch (type) {
    case "CAT_ONLY":
      return "Hanya CAT";
    case "CAT_PLUS_NON_CAT":
      return "CAT + Non-CAT";
    case "HYBRID_PER_JABATAN":
      return "Hybrid";
    case "PENDING_VERIFICATION":
      return "Menunggu Rilis";
    default:
      return "Belum Diketahui";
  }
}

export function skbTone(type: SKBType): NonNullable<BadgeProps["tone"]> {
  switch (type) {
    case "CAT_ONLY":
      return "emerald";
    case "CAT_PLUS_NON_CAT":
      return "amber";
    default:
      return "neutral";
  }
}

export function tierTone(tier: PersainganTier): NonNullable<BadgeProps["tone"]> {
  switch (tier) {
    case "Rendah":
      return "emerald";
    case "Sedang":
      return "sky";
    case "Tinggi":
      return "amber";
    case "Sangat Ketat":
      return "rose";
  }
}

export function scoreBarColor(tier: PersainganTier): string {
  switch (tier) {
    case "Rendah":
      return "bg-[#86efac]";
    case "Sedang":
      return "bg-[#7dd3fc]";
    case "Tinggi":
      return "bg-[#fdba74]";
    case "Sangat Ketat":
      return "bg-[#ff8fa3]";
  }
}

export function shortInstansi(name: string): string {
  if (name.includes("BKKBN") || name.includes("Kependudukan Dan Pembangunan Keluarga")) {
    return "Kemendukbangga / BKKBN";
  }
  return name;
}
