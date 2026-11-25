"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { DesignSystemTableShellNoTabs } from "@ikontechnologies-arlington/nxtg-design-shiftpackage";
import { CampaignFilters } from "@/components/campaigns/CampaignFilters";
import { CampaignListHeader } from "@/components/campaigns/CampaignListHeader";
import { CampaignTable } from "@/components/campaigns/CampaignTable";
import { DealershipScopeBar } from "@/components/campaigns/DealershipScopeBar";
import { EmptyState } from "@/components/campaigns/EmptyState";
import { PaginationBar } from "@/components/campaigns/PaginationBar";
import { AppToast } from "@/components/layout/AppToast";
import { PageErrorState } from "@/components/states/PageState";
import { ListBodySkeleton } from "@/components/states/Skeletons";
import {
  StateNotice,
  tryAgainAction,
} from "@/components/states/StateNotice";
import { usePermission } from "@/contexts/session-context";
import { useScreenState } from "@/contexts/screen-state-context";
import { FILTER_ALL } from "@/data/lookups";
import { DATA_TABLE_SHELL_BORDER_CLASS } from "@/lib/data-table-chrome";
import {
  resolveEmptyStateVariant,
  selectCampaigns,
} from "@/lib/filters";
import {
  consumeCampaignFlashMessage,
  type CampaignFlashMessage,
} from "@/lib/campaign-store";
import { useCampaigns } from "@/hooks/use-campaigns";

const listParsers = {
  q: parseAsString.withDefault(""),
  group: parseAsString.withDefault(FILTER_ALL),
  dealer: parseAsString.withDefault(FILTER_ALL),
  timeZone: parseAsString.withDefault(FILTER_ALL),
  status: parseAsString.withDefault(FILTER_ALL),
  page: parseAsInteger.withDefault(1),
};

function flashCopy(message: CampaignFlashMessage): string {
  switch (message.kind) {
    case "activated":
      return `${message.campaignName} is now active.`;
    case "scheduled":
      return `${message.campaignName} will activate on the selected date${message.detail ? ` · ${message.detail}` : ""}.`;
    case "draft":
      return `${message.campaignName} saved as a draft.`;
    case "archived":
      return `${message.campaignName} was archived.`;
    default:
      return message.campaignName;
  }
}

export function CampaignListView() {
  const router = useRouter();
  const { screenState, retry } = useScreenState();
  const canCreate = usePermission("campaign:create");
  const loadedCampaigns = useCampaigns();
  const campaigns = screenState === "empty" ? [] : loadedCampaigns;
  const [filters, setFilters] = useQueryStates(listParsers);
  const [flash, setFlash] = useState<CampaignFlashMessage | null>(null);
  const dismissFlash = useCallback(() => setFlash(null), []);

  useEffect(() => {
    // Strict Mode runs mount effects twice; the second pass finds an empty
    // slot, so only a real message may replace current state.
    const message = consumeCampaignFlashMessage();
    if (message) setFlash(message);
  }, []);

  const result = selectCampaigns(campaigns, {
    q: filters.q,
    group: filters.group,
    dealer: filters.dealer,
    timeZone: filters.timeZone,
    status: filters.status,
    page: filters.page,
  });

  const emptyVariant = resolveEmptyStateVariant(
    campaigns.length,
    result.total,
    {
      q: filters.q,
      group: filters.group,
      dealer: filters.dealer,
      timeZone: filters.timeZone,
      status: filters.status,
      page: filters.page,
    },
  );

  const handleResetFilters = () => {
    void setFilters({
      q: "",
      group: FILTER_ALL,
      dealer: FILTER_ALL,
      timeZone: FILTER_ALL,
      status: FILTER_ALL,
      page: 1,
    });
  };

  const handlePageChange = (page: number) => {
    void setFilters({ page });
  };

  if (screenState === "pageError") {
    return <PageErrorState onRetry={retry} />;
  }

  if (screenState === "loading") {
    return (
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <CampaignListHeader />
        <ListBodySkeleton scopeBar columns={6} rows={9} />
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      {flash ? (
        <AppToast message={flashCopy(flash)} onDismiss={dismissFlash} />
      ) : null}

      <CampaignListHeader />

      <div className="app-shell-content-px shrink-0">
        <DealershipScopeBar />
      </div>

      <div className="app-shell-content-px app-shell-content-pb flex min-h-0 min-w-0 flex-1 flex-col gap-6 overflow-hidden pt-6">
        <div className="shrink-0">
          <CampaignFilters />
        </div>

        {screenState === "error" ? (
          <StateNotice
            tone="error"
            title="Campaigns didn't load"
            description="We couldn't get the campaign list. Check your connection and try again."
            action={tryAgainAction(retry)}
          />
        ) : emptyVariant ? (
          <EmptyState
            variant={emptyVariant}
            onReset={handleResetFilters}
            onCreate={
              canCreate ? () => router.push("/campaigns/new") : undefined
            }
          />
        ) : (
          <DesignSystemTableShellNoTabs
            className="flex min-h-0 min-w-0 flex-1 flex-col"
            cardBorderClassName={DATA_TABLE_SHELL_BORDER_CLASS}
            pagination={
              result.totalPages > 1 ? (
                <PaginationBar
                  currentPage={result.page}
                  totalPages={result.totalPages}
                  totalItems={result.total}
                  pageSize={result.pageSize}
                  onPageChange={handlePageChange}
                />
              ) : null
            }
          >
            <CampaignTable campaigns={result.rows} />
          </DesignSystemTableShellNoTabs>
        )}
      </div>
    </div>
  );
}
