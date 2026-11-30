import Image from "next/image";
import { cn } from "@/lib/cn";
import { getInstansiLogo } from "@/lib/instansi-logos";

interface InstansiLogoProps {
  instansi: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { box: "h-9 w-9 p-1 rounded-lg", px: 28 },
  md: { box: "h-12 w-12 p-1.5 rounded-xl", px: 36 },
  lg: { box: "h-14 w-14 p-1.5 rounded-xl", px: 44 },
};

export function InstansiLogo({
  instansi,
  size = "sm",
  className,
}: InstansiLogoProps) {
  const cfg = sizeMap[size];
  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center border-2 border-[#111111] bg-white shadow-[2px_2px_0px_0px_#111111]",
        cfg.box,
        className
      )}
    >
      <Image
        src={getInstansiLogo(instansi)}
        alt={`Logo ${instansi}`}
        width={cfg.px}
        height={cfg.px}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
