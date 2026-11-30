"use client";

import { useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { TitleBar } from "@/components/layout/TitleBar";
import { ReportDateRangeFilter } from "@/components/reports/ReportDateRangeFilter";
import { PageErrorState } from "@/components/states/PageState";
import { useScreenState } from "@/contexts/screen-state-context";
import { REPORTING_ROOFTOPS } from "@/data/reporting.mock";
import {
  DEFAULT_REPORT_DATE_PRESET,
  normalizeReportDateRange,
  resolveReportDatePreset,
  toIsoDate,
} from "@/lib/report-date-range";
import { findDealershipById } from "@/lib/reports";
import { REPORT_PERFORMANCE_MODES } from "@/types/reports";
import type { ReportDateRange } from "@/types/reports";

interface ReportShellProps {
  children: React.ReactNode;
}

const reportDateParsers = {
  mode: parseAsStringLiteral(REPORT_PERFORMANCE_MODES).withDefault("monthly"),
  from: parseAsString.withDefault(""),
  to: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
};

export function ReportShell({ children }: ReportShellProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isActivity = pathname.startsWith("/reports/activity");
  const dealership = findDealershipById(
    REPORTING_ROOFTOPS,
    searchParams.get("dealership") ?? "",
  );
  const activityTitle = dealership?.rooftop ?? "Activity";
  const { screenState, retry } = useScreenState();

  if (screenState === "pageError") {
    return (
      <PageErrorState
        onRetry={retry}
        back={
          isActivity ? { label: "Back to Reports", href: "/reports" } : undefined
        }
      />
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <TitleBar
        // Activity drills in from Reports; the "Reports" crumb is the way back.
        breadcrumbs={
          isActivity
            ? [{ label: "Reports", href: "/reports" }, { label: activityTitle }]
            : undefined
        }
        title={isActivity ? activityTitle : "Reports"}
        right={isActivity ? undefined : <ReportDateRangeControl />}
      />

      <div className="app-shell-content-px app-shell-content-pb app-shell-scrollbar-dashed flex min-h-0 flex-1 flex-col overflow-y-auto pt-6">
        {children}
      </div>
    </div>
  );
}

function ReportDateRangeControl() {
  const [filters, setFilters] = useQueryStates(reportDateParsers);
  const today = useMemo(() => toIsoDate(new Date()), []);
  const defaultDateRange = useMemo(
    () => resolveReportDatePreset(DEFAULT_REPORT_DATE_PRESET, today),
    [today],
  );
  const dateRange = useMemo(
    () =>
      normalizeReportDateRange(
        { startDate: filters.from, endDate: filters.to },
        defaultDateRange,
      ),
    [defaultDateRange, filters.from, filters.to],
  );

  const handleDateRangeChange = (range: ReportDateRange) => {
    void setFilters({
      from: range.startDate,
      to: range.endDate,
      page: 1,
    });
  };

  if (filters.mode === "weekly") return null;

  return (
    <ReportDateRangeFilter
      value={dateRange}
      today={today}
      onValueChange={handleDateRangeChange}
    />
  );
}
