import { AppShell } from "@/components/layout/AppShell";
import { BuilderPageSkeleton } from "@/components/states/Skeletons";

export default function EditCopyLoadingPage() {
  return (
    <AppShell>
      <BuilderPageSkeleton steps={0} />
    </AppShell>
  );
}
