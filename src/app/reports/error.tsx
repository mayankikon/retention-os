"use client";

import { useEffect } from "react";
import { PageErrorState } from "@/components/states/PageState";

/** Renders inside the Reports layout (app shell stays). */
export default function ReportsErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Reports error", error);
  }, [error]);

  return <PageErrorState onRetry={unstable_retry} />;
}
