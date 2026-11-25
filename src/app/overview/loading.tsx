import { AppShell } from "@/components/layout/AppShell";
import { OverviewPageSkeleton } from "@/components/states/Skeletons";

export default function OverviewLoadingPage() {
  return (
    <AppShell>
      <OverviewPageSkeleton />
    </AppShell>
  );
}
