"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { MOCK_CURRENT_USER } from "@/data/current-user.mock";
import {
  APP_ROLE_LABELS,
  DEFAULT_APP_ROLE_ID,
  hasPermission,
  ROLE_STORAGE_KEY,
  readStoredRole,
  writeStoredRole,
  type AppPermission,
  type AppRoleId,
} from "@/lib/permissions";
import type { AppUser } from "@/types/user";

interface SessionContextValue {
  user: AppUser;
  setRoleId: (roleId: AppRoleId) => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

const roleListeners = new Set<() => void>();

/** localStorage is the store; other tabs reach us through `storage` events. */
function subscribeToRole(listener: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === ROLE_STORAGE_KEY) listener();
  };
  roleListeners.add(listener);
  window.addEventListener("storage", handleStorage);
  return () => {
    roleListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerRole(): AppRoleId {
  return MOCK_CURRENT_USER.roleId;
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const roleId = useSyncExternalStore(
    subscribeToRole,
    readStoredRole,
    getServerRole,
  );

  /** Prototype role switch (sidebar footer / Toolbox user menu). */
  const setRoleId = useCallback((nextRoleId: AppRoleId) => {
    writeStoredRole(nextRoleId);
    roleListeners.forEach((listener) => listener());
  }, []);

  const value = useMemo(
    () => ({
      user: { ...MOCK_CURRENT_USER, roleId, role: APP_ROLE_LABELS[roleId] },
      setRoleId,
    }),
    [roleId, setRoleId],
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function useCurrentUser(): AppUser {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useCurrentUser must be used within SessionProvider");
  }
  return context.user;
}

export function useSetRole(): (roleId: AppRoleId) => void {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSetRole must be used within SessionProvider");
  }
  return context.setRoleId;
}

/**
 * Whether the signed-in role may take an action (SM2-190). Outside a
 * provider (isolated component tests) it uses the default Marketing role.
 */
export function usePermission(permission: AppPermission): boolean {
  const context = useContext(SessionContext);
  const roleId = context?.user.roleId ?? DEFAULT_APP_ROLE_ID;
  return hasPermission(roleId, permission);
}
