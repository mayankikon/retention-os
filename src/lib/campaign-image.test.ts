import { describe, expect, it } from "vitest";
import {
  CAMPAIGN_IMAGE_ACCEPT,
  CAMPAIGN_IMAGE_MAX_BYTES,
  CAMPAIGN_IMAGE_TYPES_LABEL,
  validateCampaignImageFile,
} from "@/lib/campaign-image";

describe("validateCampaignImageFile", () => {
  it("accepts PNG, JPG and GIF", () => {
    for (const type of ["image/png", "image/jpeg", "image/gif"]) {
      expect(validateCampaignImageFile({ type, size: 1024 })).toBeNull();
    }
  });

  it("rejects WebP, which Twilio can't send as MMS", () => {
    expect(validateCampaignImageFile({ type: "image/webp", size: 1024 })).toBe(
      "Unsupported file type. Upload a PNG, JPG or GIF image.",
    );
  });

  it("rejects other file types", () => {
    expect(validateCampaignImageFile({ type: "image/svg+xml", size: 1024 })).toMatch(/Unsupported file type/);
    expect(validateCampaignImageFile({ type: "application/pdf", size: 1024 })).toMatch(/Unsupported file type/);
  });

  it("rejects files over 5 MB", () => {
    expect(validateCampaignImageFile({ type: "image/gif", size: CAMPAIGN_IMAGE_MAX_BYTES + 1 })).toMatch(/too large/);
    expect(validateCampaignImageFile({ type: "image/gif", size: CAMPAIGN_IMAGE_MAX_BYTES })).toBeNull();
  });
});

describe("accepted type copy", () => {
  it("doesn't offer WebP in the picker or the label", () => {
    expect(CAMPAIGN_IMAGE_ACCEPT).not.toContain("webp");
    expect(CAMPAIGN_IMAGE_TYPES_LABEL).toBe("PNG, JPG, or GIF");
  });
});
