import { AppShell } from "@/components/layout/AppShell";
import { BuilderGate } from "@/components/states/BuilderGate";
import { TemplateWizard } from "@/components/templates/TemplateWizard";

export default function CreateTemplatePage() {
  return (
    <AppShell>
      <BuilderGate kind="template">
        <TemplateWizard mode="create" />
      </BuilderGate>
    </AppShell>
  );
}
