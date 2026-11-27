"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const serverSnapshot = () => false;
const getSnapshot = () => window.matchMedia(QUERY).matches;
function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// Keep the first hydration render identical to the server, then subscribe to
// the real preference. Reading matchMedia during render causes style mismatches.
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, serverSnapshot);
}
