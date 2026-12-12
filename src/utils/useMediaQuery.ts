"use client";

import { useSyncExternalStore } from "react";

/**
 * Returns the current viewport size,
 * default value returned on SSR or first client hydration render.
 */
export function useMediaQuery(query: string, defaultValue = false) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => defaultValue
  );
}
