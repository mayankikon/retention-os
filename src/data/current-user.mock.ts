import type { AppUser } from "@/types/user";

/** Mock signed-in user until auth is integrated. */
export const MOCK_CURRENT_USER: AppUser = {
  id: "u-current",
  name: "Sarah Chen",
  email: "sarah.chen@ikongps.com",
  initials: "SC",
  // Was "Campaign w/ reports" (SM2-109); SM2-190 maps it to Marketing.
  roleId: "marketing",
  role: "Marketing",
  dealership: "Ikon Motors North",
};
