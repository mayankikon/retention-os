import { AppShell } from "@/components/layout/AppShell";
import { DetailPageSkeleton } from "@/components/states/Skeletons";

export default function CampaignDetailLoadingPage() {
  return (
    <AppShell>
      <DetailPageSkeleton label="Loading campaign" />
    </AppShell>
  );
}
