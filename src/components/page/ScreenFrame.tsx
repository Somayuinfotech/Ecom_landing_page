import React from "react";
import { cn } from "../../utils/cn";

/** Soft lavender stage that shows a product mockup enlarged (mockups are designed at 300px wide). */
export const ScreenFrame: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div
    className={cn(
      "relative rounded-[1.5rem] bg-gradient-to-br from-[#F4F2FB] to-[#EDE9F8] flex items-center justify-center p-5 sm:p-8 min-h-[260px] sm:min-h-[400px] overflow-hidden",
      className
    )}
  >
    <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/60 rounded-full blur-3xl pointer-events-none" />
    <div className="relative w-full max-w-[300px] sm:w-[300px] sm:[zoom:1.25] lg:[zoom:1.5]">{children}</div>
  </div>
);
