"use client";

import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@ikontechnologies-arlington/nxtg-design-shiftpackage/primitives";
import { TitleBar } from "@/components/layout/TitleBar";
import { usePermission } from "@/contexts/session-context";

export function CampaignListHeader() {
  const router = useRouter();
  // SM2-190: Account Managers can't create campaigns, so the CTA is hidden.
  const canCreate = usePermission("campaign:create");

  return (
    <TitleBar
      title="Campaigns"
      right={
        canCreate ? (
          <Button
            size="header"
            leadingIcon={<Plus aria-hidden />}
            onClick={() => router.push("/campaigns/new")}
          >
            Create Campaign
          </Button>
        ) : undefined
      }
    />
  );
}
