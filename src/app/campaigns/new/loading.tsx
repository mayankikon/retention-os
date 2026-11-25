import { AppShell } from "@/components/layout/AppShell";
import { BuilderPageSkeleton } from "@/components/states/Skeletons";

export default function CampaignSetupLoadingPage() {
  return (
    <AppShell>
      <BuilderPageSkeleton steps={5} />
    </AppShell>
  );
}
