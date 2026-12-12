"use client";

import { useSyncExternalStore } from "react";

/**
 * Returns `true` only when it is on the client DOM.
 */
export function useIsHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}
