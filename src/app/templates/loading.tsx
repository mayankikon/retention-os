import { AppShell } from "@/components/layout/AppShell";
import { ListPageSkeleton } from "@/components/states/Skeletons";

export default function TemplatesLoadingPage() {
  return (
    <AppShell>
      <ListPageSkeleton label="Loading templates" filters={false} columns={5} />
    </AppShell>
  );
}
