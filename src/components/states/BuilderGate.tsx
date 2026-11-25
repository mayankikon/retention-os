"use client";

import { useCurrentUser, usePermission } from "@/contexts/session-context";
import { useScreenState } from "@/contexts/screen-state-context";
import { BuilderPageSkeleton } from "@/components/states/Skeletons";
import {
  AccessDeniedState,
  PageErrorState,
} from "@/components/states/PageState";
import type { AppPermission } from "@/lib/permissions";

export type BuilderKind = "campaign" | "liveCopy" | "template";

const BUILDER_CONFIG: Record<
  BuilderKind,
  {
    permission: AppPermission;
    steps: number;
    preview: boolean;
    errorTitle: string;
    deniedDescription: string;
    back: { label: string; href: string };
  }
> = {
  campaign: {
    permission: "campaign:edit-draft",
    steps: 5,
    preview: true,
    errorTitle: "Campaign setup couldn't open",
    deniedDescription:
      "Account Managers can view campaigns and reports but can't create or edit them. Ask Marketing to make this change.",
    back: { label: "Back to Campaigns", href: "/campaigns" },
  },
  liveCopy: {
    permission: "campaign:edit-live-copy",
    steps: 0,
    preview: true,
    errorTitle: "Edit copy couldn't open",
    deniedDescription:
      "Account Managers can view live campaigns but can't edit their copy. Ask Marketing to make this change.",
    back: { label: "Back to Campaigns", href: "/campaigns" },
  },
  template: {
    permission: "template:manage",
    steps: 4,
    preview: true,
    errorTitle: "Template builder couldn't open",
    deniedDescription:
      "Account Managers can view templates but can't create or edit them. Ask Marketing to make this change.",
    back: { label: "Back to Templates", href: "/templates" },
  },
};

/**
 * Wraps the campaign and template builders (UX-70): roles without write
 * access get a full-page access state, and forced states show the builder
 * skeleton or the can't-open page.
 */
export function BuilderGate({
  kind,
  children,
}: {
  kind: BuilderKind;
  children: React.ReactNode;
}) {
  const config = BUILDER_CONFIG[kind];
  const user = useCurrentUser();
  const canUse = usePermission(config.permission);
  const { screenState, retry } = useScreenState();

  if (!canUse) {
    return (
      <AccessDeniedState
        roleLabel={user.role}
        description={config.deniedDescription}
        back={config.back}
      />
    );
  }

  if (screenState === "loading") {
    return (
      <BuilderPageSkeleton steps={config.steps} preview={config.preview} />
    );
  }

  // Builders have no inline error: if setup data can't load, nothing on the
  // page is usable, so both forced error states show the full-page version.
  if (screenState === "error" || screenState === "pageError") {
    return (
      <PageErrorState
        title={config.errorTitle}
        onRetry={retry}
        back={config.back}
      />
    );
  }

  return <>{children}</>;
}
