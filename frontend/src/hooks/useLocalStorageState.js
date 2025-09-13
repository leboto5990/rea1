import { useState, useEffect } from "react";

/**
 * Custom hook for localStorage with versioning support
 * key: localStorage key
 * defaultValue: default data if none exists
 * version: bump this to reset data on deploy
 */
export default function useLocalStorageState(key, defaultValue, version = "v1") {
  const storageKey = `${key}_${version}`;

  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) {
        localStorage.setItem(storageKey, JSON.stringify(defaultValue));
        return defaultValue;
      }
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {}
  }, [storageKey, state]);

  return [state, setState];
}
