import { useEffect, useState } from "react";
import { useReducedMotion as usePrefersReducedMotion } from "motion/react";

/**
 * Whether the visitor prefers reduced motion, reported as false until after hydration.
 * Pages are prerendered without knowing the preference, so the first client render must match
 * that HTML; reading it straight away causes hydration errors for these visitors.
 */
export const useReducedMotion = () => {
  const prefers = usePrefersReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated && !!prefers;
};
