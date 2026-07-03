"use client";

import { useEffect, useState } from "react";

/**
 * Hook to detect when Lenis smooth scroll is active.
 * Lenis is initialized in SmoothScrollProvider; this hook reports readiness
 * and respects prefers-reduced-motion.
 */
export function useLenis() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!prefersReducedMotion);
  }, []);

  return { enabled };
}
