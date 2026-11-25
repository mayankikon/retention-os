"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  DEFAULT_SCREEN_STATE_ID,
  readStoredScreenState,
  writeStoredScreenState,
  type ScreenStateId,
} from "@/lib/screen-state";

interface ScreenStateContextValue {
  screenState: ScreenStateId;
  setScreenState: (state: ScreenStateId) => void;
  /** "Try again" in a forced state: the retry succeeds and live data returns. */
  retry: () => void;
}

const ScreenStateContext = createContext<ScreenStateContextValue | null>(null);

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getServerSnapshot(): ScreenStateId {
  return DEFAULT_SCREEN_STATE_ID;
}

export function ScreenStateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const screenState = useSyncExternalStore(
    subscribe,
    readStoredScreenState,
    getServerSnapshot,
  );

  const setScreenState = useCallback((state: ScreenStateId) => {
    writeStoredScreenState(state);
    listeners.forEach((listener) => listener());
  }, []);

  const retry = useCallback(
    () => setScreenState(DEFAULT_SCREEN_STATE_ID),
    [setScreenState],
  );

  const value = useMemo(
    () => ({ screenState, setScreenState, retry }),
    [screenState, setScreenState, retry],
  );

  return (
    <ScreenStateContext.Provider value={value}>
      {children}
    </ScreenStateContext.Provider>
  );
}

const FALLBACK_VALUE: ScreenStateContextValue = {
  screenState: DEFAULT_SCREEN_STATE_ID,
  setScreenState: () => {},
  retry: () => {},
};

/** Outside a provider (isolated component tests) screens show live data. */
export function useScreenState(): ScreenStateContextValue {
  return useContext(ScreenStateContext) ?? FALLBACK_VALUE;
}
