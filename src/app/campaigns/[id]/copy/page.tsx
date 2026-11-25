import { Suspense } from "react";
import { CampaignLiveCopyEditor } from "@/components/campaigns/detail/CampaignLiveCopyEditor";
import { AppShell } from "@/components/layout/AppShell";
import { BuilderGate } from "@/components/states/BuilderGate";
import { BuilderPageSkeleton } from "@/components/states/Skeletons";

interface EditCampaignCopyPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditCampaignCopyPage({
  params,
}: EditCampaignCopyPageProps) {
  const { id } = await params;

  return (
    <AppShell>
      <BuilderGate kind="liveCopy">
        <Suspense fallback={<BuilderPageSkeleton steps={0} />}>
          <CampaignLiveCopyEditor campaignId={id} />
        </Suspense>
      </BuilderGate>
    </AppShell>
  );
}
