"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Hydration-safe reduced motion hook.
 * Always returns `false` on SSR and first client render, then switches to
 * the user's OS preference after mount to eliminate React #418 mismatches.
 */
export function useSafeReducedMotion(): boolean {
  const raw = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted && raw;
}

