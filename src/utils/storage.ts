const STORAGE_KEYS = [
  'agrorent_user',
  'agrorent_equipment',
  'agrorent_bookings',
] as const;

/**
 * Safely reads and parses JSON state from localStorage.
 */
export function loadState<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * Safely serializes and saves state to localStorage.
 */
export function saveState<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or serialization errors in restricted environments
  }
}

/**
 * Clears all AgroRent persisted keys from localStorage.
 */
export function clearAllAgroRentStorage(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    for (const key of STORAGE_KEYS) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}
