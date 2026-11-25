import { Suspense } from "react";
import { CampaignSetupWizard } from "@/components/campaigns/setup/CampaignSetupWizard";
import { AppShell } from "@/components/layout/AppShell";
import { BuilderGate } from "@/components/states/BuilderGate";
import { BuilderPageSkeleton } from "@/components/states/Skeletons";

export default function CampaignSetupPage() {
  return (
    <AppShell>
      <BuilderGate kind="campaign">
        <Suspense fallback={<BuilderPageSkeleton steps={5} />}>
          <CampaignSetupWizard />
        </Suspense>
      </BuilderGate>
    </AppShell>
  );
}
