import { AppShell } from "@/components/layout/AppShell";
import { BuilderPageSkeleton } from "@/components/states/Skeletons";

export default function EditTemplateLoadingPage() {
  return (
    <AppShell>
      <BuilderPageSkeleton steps={4} />
    </AppShell>
  );
}
