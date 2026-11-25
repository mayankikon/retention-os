import { describe, expect, it } from "vitest";
import {
  APP_PERMISSIONS,
  hasPermission,
  resolveAppRoleId,
} from "@/lib/permissions";

describe("hasPermission", () => {
  it("gives Marketing and Super Admin every listed action", () => {
    for (const permission of APP_PERMISSIONS) {
      expect(hasPermission("marketing", permission)).toBe(true);
      expect(hasPermission("super_admin", permission)).toBe(true);
    }
  });

  it("keeps Account Manager view-only", () => {
    for (const permission of APP_PERMISSIONS) {
      expect(hasPermission("account_manager", permission)).toBe(false);
    }
  });
});

describe("resolveAppRoleId", () => {
  it("maps legacy role strings onto the SM2-190 catalog", () => {
    expect(resolveAppRoleId("Campaign w/ reports")).toBe("marketing");
    expect(resolveAppRoleId("Non-Marketing")).toBe("account_manager");
  });

  it("falls back to Marketing for unknown values", () => {
    expect(resolveAppRoleId("dealer_admin")).toBe("marketing");
    expect(resolveAppRoleId(null)).toBe("marketing");
  });
});
