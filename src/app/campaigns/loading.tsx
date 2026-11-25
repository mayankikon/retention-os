import { AppShell } from "@/components/layout/AppShell";
import { ListPageSkeleton } from "@/components/states/Skeletons";

export default function CampaignsLoadingPage() {
  return (
    <AppShell>
      <ListPageSkeleton label="Loading campaigns" scopeBar columns={6} rows={9} />
    </AppShell>
  );
}
