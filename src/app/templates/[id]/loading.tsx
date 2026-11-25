import { AppShell } from "@/components/layout/AppShell";
import { DetailPageSkeleton } from "@/components/states/Skeletons";

export default function TemplateDetailLoadingPage() {
  return (
    <AppShell>
      <DetailPageSkeleton actions={3} stats={0} label="Loading template" />
    </AppShell>
  );
}
