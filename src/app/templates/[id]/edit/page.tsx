"use client";

import { use } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { BuilderGate } from "@/components/states/BuilderGate";
import { PageState } from "@/components/states/PageState";
import { BuilderPageSkeleton } from "@/components/states/Skeletons";
import { TemplateWizard } from "@/components/templates/TemplateWizard";
import { useTemplatesState } from "@/hooks/use-templates";

interface EditTemplatePageProps {
  params: Promise<{ id: string }>;
}

function EditTemplate({ templateId }: { templateId: string }) {
  const { templates, isLoaded } = useTemplatesState();
  const template = templates.find((item) => item.id === templateId);

  if (!isLoaded) return <BuilderPageSkeleton steps={4} />;

  if (!template) {
    return (
      <PageState
        kind="notFound"
        title="Template not found"
        description="This template may have been deleted, or the link is wrong."
        primaryAction={{ label: "Back to Templates", href: "/templates" }}
      />
    );
  }

  return <TemplateWizard mode="edit" initialTemplate={template} />;
}

export default function EditTemplatePage({ params }: EditTemplatePageProps) {
  const { id } = use(params);

  return (
    <AppShell>
      <BuilderGate kind="template">
        <EditTemplate templateId={id} />
      </BuilderGate>
    </AppShell>
  );
}
