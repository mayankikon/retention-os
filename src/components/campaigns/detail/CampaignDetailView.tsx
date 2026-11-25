"use client";

import { Check, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CampaignChangelogTab } from "@/components/campaigns/detail/CampaignChangelogTab";
import { CampaignDetailHeader } from "@/components/campaigns/detail/CampaignDetailHeader";
import { CampaignDetailsTab } from "@/components/campaigns/detail/CampaignDetailsTab";
import { AppToast } from "@/components/layout/AppToast";
import { PageErrorState, PageState } from "@/components/states/PageState";
import { DetailPageSkeleton } from "@/components/states/Skeletons";
import {
  StateNotice,
  tryAgainAction,
} from "@/components/states/StateNotice";
import { useScreenState } from "@/contexts/screen-state-context";
import { getCampaignAnalytics } from "@/lib/campaign-analytics";
import { buildCampaignChangelog } from "@/lib/campaign-changelog";
import {
  consumeCampaignFlashMessage,
  type CampaignFlashMessage,
} from "@/lib/campaign-store";
import { useCampaigns } from "@/hooks/use-campaigns";
import type { CampaignDetailTab } from "@/types/campaign-detail";
import { cn } from "@/lib/utils";

interface CampaignDetailViewProps {
  campaignId: string;
}

const DETAIL_TABS: { id: CampaignDetailTab; label: string }[] = [
  { id: "details", label: "Details" },
  { id: "changelog", label: "Change Log" },
];

function flashCopy(message: CampaignFlashMessage): string {
  switch (message.kind) {
    case "draft":
      return `${message.campaignName} saved as a draft.`;
    case "copyUpdated":
      return `Changes to ${message.campaignName} saved. They apply to new and not-yet-sent recipients.`;
    case "activated":
      return `${message.campaignName} is now active.`;
    case "scheduled":
      return `${message.campaignName} will activate on the selected date${message.detail ? ` · ${message.detail}` : ""}.`;
    case "archived":
      return `${message.campaignName} was archived.`;
    default:
      return message.campaignName;
  }
}

export function CampaignDetailView({ campaignId }: CampaignDetailViewProps) {
  const campaigns = useCampaigns();
  const { screenState, retry } = useScreenState();
  const [activeTab, setActiveTab] = useState<CampaignDetailTab>("details");
  const [flash, setFlash] = useState<CampaignFlashMessage | null>(null);
  const dismissFlash = useCallback(() => setFlash(null), []);

  useEffect(() => {
    // Strict Mode runs mount effects twice; the second pass finds an empty
    // slot, so only a real message may replace current state.
    const message = consumeCampaignFlashMessage();
    if (message) setFlash(message);
  }, []);

  const copyUpdatedToast = flash?.kind === "copyUpdated" ? flash : null;
  const bannerFlash = flash && flash.kind !== "copyUpdated" ? flash : null;

  const campaign = useMemo(
    () => campaigns.find((item) => item.id === campaignId),
    [campaigns, campaignId],
  );

  const analytics = useMemo(
    () => (campaign ? getCampaignAnalytics(campaign) : null),
    [campaign],
  );

  const changelog = useMemo(
    () => (campaign ? buildCampaignChangelog(campaign) : []),
    [campaign],
  );

  if (screenState === "loading") {
    return <DetailPageSkeleton label="Loading campaign" />;
  }

  if (screenState === "pageError") {
    return (
      <PageErrorState
        title="This campaign couldn't open"
        onRetry={retry}
        back={{ label: "Back to Campaigns", href: "/campaigns" }}
      />
    );
  }

  if (!campaign) {
    return (
      <PageState
        kind="notFound"
        title="Campaign not found"
        description={
          <>
            We couldn&apos;t find a campaign with ID{" "}
            <span className="font-medium text-foreground">{campaignId}</span>.
            It may have been archived, or the link is wrong.
          </>
        }
        primaryAction={{ label: "Back to Campaigns", href: "/campaigns" }}
      />
    );
  }

  return (
    <div className="app-shell-scrollbar-dashed flex min-h-0 flex-1 flex-col overflow-y-auto">
      <CampaignDetailHeader campaign={campaign} />

      <div className="app-shell-content-px app-shell-content-pb space-y-6 pt-6">
        {bannerFlash ? (
          <div
            className="flex items-start justify-between gap-3 rounded-lg border border-border bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
            role="status"
          >
            <div className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <p>{flashCopy(bannerFlash)}</p>
            </div>
            <button
              type="button"
              onClick={dismissFlash}
              className="rounded-sm p-1 hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        {copyUpdatedToast ? (
          <AppToast
            message={flashCopy(copyUpdatedToast)}
            onDismiss={dismissFlash}
          />
        ) : null}

        <div
          className="flex gap-6 border-b border-border toolbox:gap-0"
          role="tablist"
          aria-label="Campaign detail sections"
        >
          {DETAIL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "-mb-px cursor-pointer border-b-[3px] px-1 py-2.5 text-sm font-medium transition-colors toolbox:p-4 toolbox:text-base",
                activeTab === tab.id
                  ? "border-brand-primary text-foreground toolbox:text-brand-primary"
                  : "border-transparent text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {screenState === "error" ? (
          <StateNotice
            tone="error"
            title={
              activeTab === "details"
                ? "Campaign details didn't load"
                : "Change log didn't load"
            }
            description="We couldn't get this campaign's latest numbers and history. Check your connection and try again."
            action={tryAgainAction(retry)}
          />
        ) : (
          <div className="surface-stroke-sharp rounded-[var(--radius-sm)] bg-card p-6">
            {activeTab === "details" && analytics ? (
              <CampaignDetailsTab campaign={campaign} analytics={analytics} />
            ) : null}
            {activeTab === "changelog" ? (
              <CampaignChangelogTab entries={changelog} />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
