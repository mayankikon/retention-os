"use client";

import { useEffect } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageErrorState } from "@/components/states/PageState";

/** Shared body for route `error.tsx` files (UX-70 full-page error). */
export function RouteErrorState({
  error,
  onRetry,
  logLabel,
  back,
}: {
  error: Error & { digest?: string };
  onRetry: () => void;
  logLabel: string;
  back?: { label: string; href: string };
}) {
  useEffect(() => {
    console.error(logLabel, error);
  }, [error, logLabel]);

  return (
    <AppShell>
      <PageErrorState onRetry={onRetry} back={back} />
    </AppShell>
  );
}
