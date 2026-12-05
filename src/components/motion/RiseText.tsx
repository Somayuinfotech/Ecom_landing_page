import React from "react";
import { cn } from "../../utils/cn";

/** Stagger for `.animate-rise` words: each word waits a little longer than the one before. */
export const riseDelay = (i: number) => ({ animationDelay: `${(0.1 + i * 0.07).toFixed(2)}s` });

/**
 * Words that rise into place on load (pure CSS, so headings are in the prerendered HTML).
 * `start` offsets the stagger when several pieces make up one heading.
 */
export const RiseWords: React.FC<{ text: string; start?: number; className?: string }> = ({ text, start = 0, className }) => (
  <>
    {text.split(" ").map((word, i) => (
      <React.Fragment key={i}>
        <span className={cn("animate-rise", className)} style={riseDelay(start + i)}>
          {word}
        </span>{" "}
      </React.Fragment>
    ))}
  </>
);

/** Gold italic words with a hand-drawn underline. */
export const RiseAccent: React.FC<{ text: string; start?: number; className?: string }> = ({ text, start = 0, className }) => (
  <span className="relative inline-block">
    <span className={cn("animate-rise italic text-[#B8741A]", className)} style={riseDelay(start)}>
      {text}
    </span>
    <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute left-0 -bottom-[0.08em] w-full h-[0.14em] overflow-visible">
      <path d="M2 9 C 60 2, 120 13, 180 6 S 270 4, 298 8" pathLength={1} fill="none" stroke="#D9A95A" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="animate-draw" />
    </svg>
  </span>
);
