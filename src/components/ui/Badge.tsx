import React from "react";
import { cn } from "../../utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "hero" | "pink" | "dark" | "blue" | "lavender";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "hero",
  className,
}) => {
  const variantStyles = {
    hero: "bg-[#EAEFFB] text-slate-700 border border-[#DCE4F5] text-[11px] font-medium px-3 py-1 rounded-full",
    pink: "bg-[#FCEBEE] text-[#C2415B] border border-[#F7D6DD] text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full",
    dark: "bg-white/10 text-slate-200 border border-white/10 text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full backdrop-blur-xs",
    blue: "bg-[#E8EEFB] text-[#4C63A6] border border-[#D8E1F6] text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full",
    lavender: "bg-[#ECE8FB] text-[#5B4BB7] border border-[#DED7F7] text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 transition-all select-none shadow-2xs",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
