import React, { useMemo } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "./useReducedMotion";
import { cn } from "../../utils/cn";

/** Deterministic pseudo-random so server and client render the same petals. */
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

/** Rose petals drifting down and tumbling across a section. Purely decorative. */
export const Petals: React.FC<{ count?: number; color?: string; className?: string }> = ({
  count = 10,
  color = "#F2B8B5",
  className,
}) => {
  const reduce = useReducedMotion();
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: rand(i + 1) * 100,
        size: 10 + rand(i + 7) * 14,
        duration: 9 + rand(i + 13) * 9,
        delay: -rand(i + 19) * 18,
        drift: (rand(i + 23) - 0.5) * 160,
        spin: 180 + rand(i + 29) * 360,
      })),
    [count]
  );

  if (reduce) return null;

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {petals.map((p, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 20 20"
          width={p.size}
          height={p.size}
          className="absolute -top-8"
          style={{ left: `${p.left}%` }}
          initial={{ opacity: 0 }}
          animate={{ y: ["0vh", "120vh"], x: [0, p.drift, p.drift * 0.3], rotate: [0, p.spin], opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        >
          <path d="M10 1 C 16 4, 19 11, 10 19 C 1 11, 4 4, 10 1 Z" fill={color} opacity="0.85" />
          <path d="M10 3 C 11 8, 11 12, 10 17" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.6" fill="none" />
        </motion.svg>
      ))}
    </div>
  );
};
