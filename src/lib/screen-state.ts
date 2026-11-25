/**
 * Prototype-only override for how data screens render (UX-70). Production
 * screens derive these from real requests; the prototype reads mocks that
 * never fail, so this switch lets reviewers see every state.
 */
export const SCREEN_STATE_IDS = [
  "live",
  "loading",
  "empty",
  "error",
  "pageError",
] as const;
export type ScreenStateId = (typeof SCREEN_STATE_IDS)[number];

export const DEFAULT_SCREEN_STATE_ID: ScreenStateId = "live";

export const SCREEN_STATE_LABELS: Record<ScreenStateId, string> = {
  live: "Live data",
  loading: "Loading",
  empty: "Empty",
  error: "Error",
  pageError: "Page can't open",
};

export const SCREEN_STATE_STORAGE_KEY = "retention-os-screen-state";

export function isScreenStateId(value: unknown): value is ScreenStateId {
  return (SCREEN_STATE_IDS as readonly unknown[]).includes(value);
}

/** Session storage, so a forced error never outlives the browser tab. */
/** Used when storage is blocked, so the switch still works for this page. */
let memoryScreenState: ScreenStateId = DEFAULT_SCREEN_STATE_ID;

export function readStoredScreenState(): ScreenStateId {
  try {
    const stored = window.sessionStorage.getItem(SCREEN_STATE_STORAGE_KEY);
    return isScreenStateId(stored) ? stored : memoryScreenState;
  } catch {
    return memoryScreenState;
  }
}

export function writeStoredScreenState(state: ScreenStateId) {
  memoryScreenState = state;
  try {
    window.sessionStorage.setItem(SCREEN_STATE_STORAGE_KEY, state);
  } catch {
    // Storage can be blocked; the in-memory state still applies.
  }
}
