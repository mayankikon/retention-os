import { AppShell } from "@/components/layout/AppShell";
import { BuilderPageSkeleton } from "@/components/states/Skeletons";

export default function TemplateSetupLoadingPage() {
  return (
    <AppShell>
      <BuilderPageSkeleton steps={4} />
    </AppShell>
  );
}
