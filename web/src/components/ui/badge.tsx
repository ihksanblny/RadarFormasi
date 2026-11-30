import * as React from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "emerald" | "sky" | "amber" | "rose" | "yellow" | "lavender";
}

const toneStyles: Record<NonNullable<BadgeProps["tone"]>, string> = {
  neutral: "bg-white text-[#111111]",
  emerald: "bg-[#86efac] text-[#111111]",
  sky: "bg-[#7dd3fc] text-[#111111]",
  amber: "bg-[#fdba74] text-[#111111]",
  rose: "bg-[#ff8fa3] text-[#111111]",
  yellow: "bg-[#ffe500] text-[#111111]",
  lavender: "bg-[#c4b5fd] text-[#111111]",
};

export function Badge({
  className,
  tone = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border-[1.5px] border-[#111111] px-2 py-0.5 text-[11px] font-bold leading-tight shadow-[2px_2px_0px_0px_#111111]",
        toneStyles[tone],
        className
      )}
      {...props}
    />
  );
}
