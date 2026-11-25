"use client";

import { FileSearch, FilterX, Store } from "lucide-react";
import { StateNotice } from "@/components/states/StateNotice";
import type { AccountEmptyStateVariant } from "@/lib/account-filters";

const EMPTY_STATE_CONFIG: Record<
  AccountEmptyStateVariant,
  {
    icon: typeof Store;
    title: string;
    description: string;
    /** No-data has nothing to reset; rooftops are onboarded in Toolbox. */
    actionLabel: string | null;
  }
> = {
  noData: {
    icon: Store,
    title: "No Rooftops Yet",
    description:
      "Dealership rooftops appear here once they're onboarded in Toolbox.",
    actionLabel: null,
  },
  noSearchResults: {
    icon: FileSearch,
    title: "No Accounts Match Your Search",
    description:
      "Try adjusting your search term or clearing filters to see more results.",
    actionLabel: "Clear Search",
  },
  filteredZero: {
    icon: FilterX,
    title: "No Accounts Match These Filters",
    description:
      "Broaden your eligibility or smart marketing filters to find matching accounts.",
    actionLabel: "Clear All Filters",
  },
};

interface AccountEmptyStateProps {
  variant: AccountEmptyStateVariant;
  onReset: () => void;
}

export function AccountEmptyState({ variant, onReset }: AccountEmptyStateProps) {
  const config = EMPTY_STATE_CONFIG[variant];

  return (
    <StateNotice
      tone="empty"
      icon={config.icon}
      title={config.title}
      description={config.description}
      action={
        config.actionLabel
          ? { label: config.actionLabel, onClick: onReset }
          : null
      }
    />
  );
}
