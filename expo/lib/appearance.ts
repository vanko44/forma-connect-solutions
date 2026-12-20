import AsyncStorage from "@react-native-async-storage/async-storage";
import { colorScheme } from "nativewind";
import { useSyncExternalStore } from "react";

// The reader's choice of a white or a black page; "system" follows the phone.
export type Appearance = "system" | "light" | "dark";

const KEY = "forma.appearance";
let current: Appearance = "system";
const listeners = new Set<() => void>();

function apply(next: Appearance) {
  current = next;
  colorScheme.set(next);
  listeners.forEach((listener) => listener());
}

/** Restores the saved choice once at startup; without one the app keeps following the phone. */
export async function restoreAppearance(): Promise<void> {
  try {
    const saved = await AsyncStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") apply(saved);
  } catch {
    // Storage unavailable: stay on the phone's appearance.
  }
}

export function setAppearance(next: Appearance) {
  apply(next);
  AsyncStorage.setItem(KEY, next).catch(() => {});
}

export function useAppearance(): Appearance {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => current,
    () => current,
  );
}
