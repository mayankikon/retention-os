"use client";

import { FileSearch, FilterX, Inbox, Plus } from "lucide-react";
import { StateNotice } from "@/components/states/StateNotice";
import type { EmptyStateVariant } from "@/lib/filters";

const EMPTY_STATE_CONFIG: Record<
  EmptyStateVariant,
  {
    icon: typeof Inbox;
    title: string;
    description: string;
    actionLabel: string;
  }
> = {
  noData: {
    icon: Inbox,
    title: "No Campaigns Yet",
    description:
      "Create your first campaign to start reaching customers. Campaigns will appear here once they are set up.",
    actionLabel: "Create Campaign",
  },
  noSearchResults: {
    icon: FileSearch,
    title: "No Campaigns Match Your Search",
    description:
      "Try adjusting your search term or clearing filters to see more results.",
    actionLabel: "Clear Search",
  },
  filteredZero: {
    icon: FilterX,
    title: "No Campaigns Match These Filters",
    description:
      "Broaden your time zone or status filters to see more results, or reset the dealership scope above.",
    actionLabel: "Clear All Filters",
  },
};

/** Account Managers can't create, so the no-data copy points to Marketing. */
const VIEW_ONLY_NO_DATA_DESCRIPTION =
  "Campaigns will appear here once Marketing sets them up.";

interface EmptyStateProps {
  variant: EmptyStateVariant;
  onReset: () => void;
  /** Omit when the role can't create campaigns (SM2-190). */
  onCreate?: () => void;
}

export function EmptyState({ variant, onReset, onCreate }: EmptyStateProps) {
  const config = EMPTY_STATE_CONFIG[variant];
  const isNoData = variant === "noData";
  const isViewOnlyNoData = isNoData && !onCreate;

  return (
    <StateNotice
      tone="empty"
      icon={config.icon}
      title={config.title}
      description={
        isViewOnlyNoData ? VIEW_ONLY_NO_DATA_DESCRIPTION : config.description
      }
      action={
        isViewOnlyNoData
          ? null
          : {
              label: config.actionLabel,
              onClick: isNoData ? onCreate : onReset,
              icon: isNoData ? <Plus aria-hidden /> : undefined,
              variant: isNoData ? "default" : "outline",
            }
      }
    />
  );
}
