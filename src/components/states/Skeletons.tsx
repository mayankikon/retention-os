import { LoadingSkeleton } from "@/components/layout/LoadingSkeleton";
import { cn } from "@/lib/utils";

/*
 * Loading placeholders in the shape of each screen's content (UX-70).
 * Server-safe (no Shift barrel), so `loading.tsx` files can use them too.
 */

/** Cell widths cycle so rows read as text, not a solid block. */
const CELL_WIDTHS = ["w-3/4", "w-1/2", "w-2/3", "w-2/5", "w-3/5"];

export function PageHeaderSkeleton({
  breadcrumb = false,
  badge = false,
  actions = 1,
  label = false,
}: {
  breadcrumb?: boolean;
  badge?: boolean;
  actions?: number;
  /** Small eyebrow label above the title (Overview). */
  label?: boolean;
}) {
  return (
    <div
      className="mt-4 flex shrink-0 flex-col gap-2 pt-4 pb-2"
      data-testid="page-header-skeleton"
    >
      {breadcrumb || label ? (
        <div className="app-shell-content-px">
          <LoadingSkeleton className="h-3 w-40" />
        </div>
      ) : null}
      <div className="app-shell-content-px flex items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <LoadingSkeleton className="h-9 w-64" />
          {badge ? <LoadingSkeleton className="h-6 w-16 rounded-full" /> : null}
        </div>
        {actions > 0 ? (
          <div className="flex items-center gap-2">
            {Array.from({ length: actions }, (_, index) => (
              <LoadingSkeleton
                key={index}
                className={cn("h-10", index === actions - 1 ? "w-40" : "w-28")}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function TableSkeleton({
  columns = 5,
  rows = 8,
  className,
}: {
  columns?: number;
  rows?: number;
  className?: string;
}) {
  const gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-sm)] border border-border bg-card",
        className,
      )}
      data-testid="table-skeleton"
    >
      <div
        className="grid items-center gap-6 border-b border-border bg-muted/40 px-4 py-3"
        style={{ gridTemplateColumns }}
      >
        {Array.from({ length: columns }, (_, index) => (
          <LoadingSkeleton key={index} className="h-3 w-20" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <div
          key={rowIndex}
          className="grid h-[52px] items-center gap-6 border-b border-border px-4 last:border-b-0"
          style={{ gridTemplateColumns }}
        >
          {Array.from({ length: columns }, (_, columnIndex) => (
            <LoadingSkeleton
              key={columnIndex}
              className={cn(
                "h-3.5",
                CELL_WIDTHS[(rowIndex + columnIndex) % CELL_WIDTHS.length],
              )}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Filter row: search on the left, dropdowns on the right. */
export function FilterBarSkeleton({ dropdowns = 3 }: { dropdowns?: number }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <LoadingSkeleton className="h-10 w-[250px]" />
      <div className="flex items-center gap-3">
        {Array.from({ length: dropdowns }, (_, index) => (
          <LoadingSkeleton key={index} className="h-10 w-32" />
        ))}
      </div>
    </div>
  );
}

/** Campaigns / Templates list body below the title bar. */
export function ListBodySkeleton({
  scopeBar = false,
  filters = true,
  columns = 6,
  rows = 8,
}: {
  scopeBar?: boolean;
  filters?: boolean;
  columns?: number;
  rows?: number;
}) {
  return (
    <div
      className="flex min-h-0 flex-1 flex-col overflow-hidden"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">Loading</span>
      {scopeBar ? (
        <div className="app-shell-content-px flex shrink-0 gap-3 pt-2">
          <LoadingSkeleton className="h-10 w-[180px]" />
          <LoadingSkeleton className="h-10 w-[180px]" />
        </div>
      ) : null}
      <div className="app-shell-content-px app-shell-content-pb flex min-h-0 flex-1 flex-col gap-6 overflow-hidden pt-6">
        {filters ? <FilterBarSkeleton /> : null}
        <TableSkeleton columns={columns} rows={rows} />
      </div>
    </div>
  );
}

export function ListPageSkeleton(
  props: Parameters<typeof ListBodySkeleton>[0] & { label: string },
) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden" aria-label={props.label}>
      <PageHeaderSkeleton />
      <ListBodySkeleton {...props} />
    </div>
  );
}

/** Overview body: three summary stats, toolbar, then the rooftops table. */
export function OverviewBodySkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading rooftops</span>
      <div className="app-shell-content-px mt-6 flex gap-4">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="flex flex-1 flex-col gap-2 rounded-lg border border-border bg-card p-4"
          >
            <LoadingSkeleton className="h-3 w-16" />
            <LoadingSkeleton className="h-6 w-10" />
          </div>
        ))}
      </div>
      <div className="app-shell-content-px mt-6">
        <FilterBarSkeleton dropdowns={3} />
      </div>
      {/* The rooftops table runs edge to edge with row rules, not a card. */}
      <div className="mt-4 pl-4">
        <TableSkeleton
          columns={4}
          rows={10}
          className="rounded-none border-x-0 border-t-0 bg-white"
        />
      </div>
    </div>
  );
}

export function OverviewPageSkeleton() {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden" aria-label="Loading overview">
      <PageHeaderSkeleton label />
      <OverviewBodySkeleton />
    </div>
  );
}

/** Campaign / template detail: header, tabs, stat tiles, then field grid. */
export function DetailPageSkeleton({
  actions = 3,
  stats = 4,
  label = "Loading details",
}: {
  actions?: number;
  stats?: number;
  label?: string;
}) {
  return (
    <div
      className="flex min-h-0 flex-1 flex-col overflow-hidden"
      aria-busy="true"
      aria-label={label}
    >
      <PageHeaderSkeleton breadcrumb badge actions={actions} />
      <div className="app-shell-content-px app-shell-content-pb space-y-6 pt-6">
        <div className="flex gap-6 border-b border-border pb-3">
          <LoadingSkeleton className="h-4 w-16" />
          <LoadingSkeleton className="h-4 w-24" />
        </div>
        <DetailCardSkeleton stats={stats} />
      </div>
    </div>
  );
}

export function DetailCardSkeleton({ stats = 4 }: { stats?: number }) {
  return (
    <div className="surface-stroke-sharp space-y-8 rounded-[var(--radius-sm)] bg-card p-6">
      <div className="space-y-2">
        <LoadingSkeleton className="h-5 w-32" />
        <LoadingSkeleton className="h-3.5 w-72" />
      </div>
      {stats > 0 ? (
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: `repeat(${stats}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: stats }, (_, index) => (
            <div
              key={index}
              className="space-y-2 rounded-[var(--radius-sm)] border border-border p-4"
            >
              <LoadingSkeleton className="h-3 w-20" />
              <LoadingSkeleton className="h-7 w-16" />
              <LoadingSkeleton className="h-3 w-24" />
            </div>
          ))}
        </div>
      ) : null}
      <div className="grid grid-cols-3 gap-x-6 gap-y-5">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="space-y-2">
            <LoadingSkeleton className="h-3 w-24" />
            <LoadingSkeleton
              className={cn("h-4", CELL_WIDTHS[index % CELL_WIDTHS.length])}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Campaign / template builder: stepper, form card, message preview. */
export function BuilderPageSkeleton({
  steps = 5,
  preview = true,
  label = "Loading setup",
}: {
  steps?: number;
  preview?: boolean;
  label?: string;
}) {
  return (
    <div
      className="flex min-h-0 flex-1 flex-col overflow-hidden"
      aria-busy="true"
      aria-label={label}
    >
      <PageHeaderSkeleton breadcrumb actions={0} />
      <div className="app-shell-content-px app-shell-content-pb min-h-0 flex-1 space-y-8 overflow-hidden pt-6">
        {steps > 0 ? (
          <div
            className="grid gap-3"
            style={{ gridTemplateColumns: `repeat(${steps}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: steps }, (_, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-[var(--radius-sm)] border border-border bg-card p-3"
              >
                <LoadingSkeleton className="size-7 shrink-0 rounded-full" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <LoadingSkeleton className="h-3.5 w-20" />
                  <LoadingSkeleton className="h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : null}
        <div
          className={cn(
            "grid gap-8",
            preview && "lg:grid-cols-[minmax(0,1fr)_minmax(320px,360px)]",
          )}
        >
          <div className="surface-stroke-sharp flex flex-col rounded-[var(--radius-sm)] bg-card">
            <div className="space-y-6 p-6">
              <div className="space-y-2">
                <LoadingSkeleton className="h-5 w-40" />
                <LoadingSkeleton className="h-3.5 w-80" />
              </div>
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <LoadingSkeleton className="h-3.5 w-28" />
                  <LoadingSkeleton
                    className={cn("w-full", index === 2 ? "h-24" : "h-10")}
                  />
                </div>
              ))}
            </div>
            <div className="mt-auto flex justify-between border-t border-border px-6 py-6">
              <LoadingSkeleton className="h-10 w-20" />
              <LoadingSkeleton className="h-10 w-28" />
            </div>
          </div>
          {preview ? (
            <div className="space-y-3">
              <LoadingSkeleton className="h-4 w-32" />
              <div className="rounded-[36px] border border-border bg-card p-4">
                <div className="space-y-3 rounded-[24px] bg-muted/40 p-4">
                  <LoadingSkeleton className="mx-auto h-3 w-24" />
                  <LoadingSkeleton className="h-32 w-full rounded-xl" />
                  <LoadingSkeleton className="h-3.5 w-full" />
                  <LoadingSkeleton className="h-3.5 w-4/5" />
                  <LoadingSkeleton className="h-3.5 w-3/5" />
                  <div className="h-56" />
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/**
 * Reports body below the title bar (the title bar and date range stay live).
 * Monthly: filters, four KPI cards, ranking table. Weekly: filters and
 * stacked week cards. Activity: campaign picker, export, customer table.
 */
export function ReportBodySkeleton({
  view = "monthly",
}: {
  view?: "monthly" | "weekly" | "activity";
}) {
  return (
    <div
      className="flex flex-col gap-6 pb-2"
      aria-busy="true"
      aria-live="polite"
      aria-label={view === "activity" ? "Loading activity" : "Loading reports"}
    >
      {view === "activity" ? (
        <div className="flex items-end justify-between gap-3">
          <div className="space-y-2">
            <LoadingSkeleton className="h-3 w-20" />
            <LoadingSkeleton className="h-10 w-[18rem]" />
          </div>
          <LoadingSkeleton className="h-10 w-28" />
        </div>
      ) : (
        <div className="flex items-center gap-2.5">
          <LoadingSkeleton className="h-10 w-[13rem]" />
          <LoadingSkeleton className="h-10 w-[13rem]" />
          <div className="ml-auto flex items-center gap-2.5">
            {view === "monthly" ? (
              <LoadingSkeleton className="h-10 w-[15rem]" />
            ) : null}
            <LoadingSkeleton className="h-10 w-44" />
            <LoadingSkeleton className="h-10 w-28" />
          </div>
        </div>
      )}
      {view === "monthly" ? (
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="surface-stroke-sharp space-y-3 rounded-[var(--radius-sm)] bg-card px-4 py-4"
            >
              <LoadingSkeleton className="h-3 w-24" />
              <LoadingSkeleton className="h-7 w-20" />
            </div>
          ))}
        </div>
      ) : null}
      {view === "weekly" ? (
        Array.from({ length: 2 }, (_, index) => (
          <div
            key={index}
            className="surface-stroke-sharp overflow-hidden rounded-[var(--radius-sm)] bg-card"
          >
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <LoadingSkeleton className="h-3 w-32" />
              <LoadingSkeleton className="h-3 w-20" />
            </div>
            <TableSkeleton
              columns={6}
              rows={3}
              className="rounded-none border-0"
            />
          </div>
        ))
      ) : (
        <TableSkeleton
          columns={view === "activity" ? 9 : 8}
          rows={view === "activity" ? 9 : 7}
        />
      )}
    </div>
  );
}
