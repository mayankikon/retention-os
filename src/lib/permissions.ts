/**
 * MVP roles and permissions (SM2-190). Marketing and Super Admin share the
 * same campaign / Toolbox action matrix; Account Manager is view-only.
 * Delete is not a permission for any role: archive only.
 */
export const APP_ROLE_IDS = [
  "marketing",
  "account_manager",
  "super_admin",
] as const;
export type AppRoleId = (typeof APP_ROLE_IDS)[number];

export const DEFAULT_APP_ROLE_ID: AppRoleId = "marketing";

export const APP_ROLE_LABELS: Record<AppRoleId, string> = {
  marketing: "Marketing",
  account_manager: "Account Manager",
  super_admin: "Super Admin",
};

/**
 * Older tickets used other role strings. Map them onto the SM2-190 catalog so
 * no role string is left without a mapping (SM2-190 AC 6).
 */
export const LEGACY_ROLE_MAP: Record<string, AppRoleId> = {
  "Campaign w/ reports": "marketing",
  "Campaign w/ Reports": "marketing",
  "Non-Marketing": "account_manager",
};

export const APP_PERMISSIONS = [
  "campaign:create",
  "campaign:edit-draft",
  "campaign:edit-live-copy",
  "campaign:change-status",
  "campaign:archive",
  "campaign:send-test",
  "rooftop:enable",
  "template:manage",
] as const;
export type AppPermission = (typeof APP_PERMISSIONS)[number];

const WRITE_PERMISSIONS: ReadonlySet<AppPermission> = new Set(APP_PERMISSIONS);

const ROLE_PERMISSIONS: Record<AppRoleId, ReadonlySet<AppPermission>> = {
  marketing: WRITE_PERMISSIONS,
  super_admin: WRITE_PERMISSIONS,
  account_manager: new Set(),
};

export function hasPermission(
  roleId: AppRoleId,
  permission: AppPermission,
): boolean {
  return ROLE_PERMISSIONS[roleId].has(permission);
}

export function isAppRoleId(value: unknown): value is AppRoleId {
  return (APP_ROLE_IDS as readonly unknown[]).includes(value);
}

export function resolveAppRoleId(value: unknown): AppRoleId {
  if (isAppRoleId(value)) return value;
  if (typeof value === "string" && value in LEGACY_ROLE_MAP) {
    return LEGACY_ROLE_MAP[value];
  }
  return DEFAULT_APP_ROLE_ID;
}

export const ROLE_STORAGE_KEY = "retention-os-role";

/** Used when storage is blocked, so the switch still works for this page. */
let memoryRole: AppRoleId = DEFAULT_APP_ROLE_ID;

export function readStoredRole(): AppRoleId {
  try {
    const stored = window.localStorage.getItem(ROLE_STORAGE_KEY);
    return stored == null ? memoryRole : resolveAppRoleId(stored);
  } catch {
    return memoryRole;
  }
}

export function writeStoredRole(roleId: AppRoleId) {
  memoryRole = roleId;
  try {
    window.localStorage.setItem(ROLE_STORAGE_KEY, roleId);
  } catch {
    // Storage can be blocked; the in-memory role still applies.
  }
}
