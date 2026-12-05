import React, { useId } from "react";
import { Gem } from "lucide-react";
import { cn } from "../../utils/cn";

/** Circular text that turns slowly around a gem. Decorative. */
export const SpinBadge: React.FC<{ text?: string; dark?: boolean; className?: string }> = ({
  text = "Digitizing Jewellery Business · ",
  dark = false,
  className,
}) => {
  const id = useId().replace(/:/g, "");
  return (
    <div aria-hidden="true" className={cn("relative w-32 h-32 sm:w-36 sm:h-36 rounded-full", dark ? "bg-[#16130F]/80" : "bg-[#FBF7F1]/90 backdrop-blur-sm", className)}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_22s_linear_infinite] motion-reduce:animate-none">
        <defs>
          <path id={id} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text className={cn("text-[8px] uppercase tracking-[0.26em] font-semibold", dark ? "fill-white/70" : "fill-[#8A6A3E]")}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <span
        className={cn(
          "absolute inset-[30%] rounded-full flex items-center justify-center",
          dark ? "bg-[#F0C878] text-[#16130F]" : "bg-[#16130F] text-[#F0C878]"
        )}
      >
        <Gem className="w-1/2 h-1/2" strokeWidth={1.5} />
      </span>
    </div>
  );
};
