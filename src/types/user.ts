import type { AppRoleId } from "@/lib/permissions";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  /** SM2-190 role; drives which actions are shown. */
  roleId: AppRoleId;
  /** Display label for `roleId`. */
  role: string;
  dealership: string;
}
