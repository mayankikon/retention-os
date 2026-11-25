import { Suspense } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { CampaignDetailView } from "@/components/campaigns/detail/CampaignDetailView";
import { DetailPageSkeleton } from "@/components/states/Skeletons";

interface CampaignDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CampaignDetailPage({
  params,
}: CampaignDetailPageProps) {
  const { id } = await params;

  return (
    <AppShell>
      <Suspense fallback={<DetailPageSkeleton label="Loading campaign" />}>
        <CampaignDetailView campaignId={id} />
      </Suspense>
    </AppShell>
  );
}
