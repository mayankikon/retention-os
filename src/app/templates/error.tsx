"use client";

import { RouteErrorState } from "@/components/states/RouteErrorState";

export default function TemplatesErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <RouteErrorState
      error={error}
      onRetry={unstable_retry}
      logLabel="Templates error"
    />
  );
}
