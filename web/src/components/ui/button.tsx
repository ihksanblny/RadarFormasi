import * as React from "react";
import { cn } from "@/lib/cn";

type Variant = "yellow" | "white" | "lavender" | "mint" | "black" | "ghost";
type Size = "sm" | "md";

const variantStyles: Record<Variant, string> = {
  yellow:
    "border-2 border-[#111111] bg-[#ffe500] text-[#111111] shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#111111]",
  white:
    "border-2 border-[#111111] bg-white text-[#111111] shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fff9cc] hover:shadow-[5px_5px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#111111]",
  lavender:
    "border-2 border-[#111111] bg-[#c4b5fd] text-[#111111] shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#111111]",
  mint:
    "border-2 border-[#111111] bg-[#86efac] text-[#111111] shadow-[3px_3px_0px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#111111]",
  black:
    "border-2 border-[#111111] bg-[#111111] text-[#ffe500] shadow-[3px_3px_0px_0px_#ffe500] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_#ffe500] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#ffe500]",
  ghost:
    "border-2 border-transparent text-[#111111] hover:border-[#111111] hover:bg-[#ffe500]",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-3 text-xs rounded-lg gap-1.5",
  md: "h-10 px-4 text-sm rounded-lg gap-2",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "white", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center font-bold transition-all disabled:pointer-events-none disabled:opacity-40",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = "Button";
