"use client";

import { AlertTriangle, FileSearch, Lock, type LucideIcon } from "lucide-react";
import {
  StateActionButton,
  tryAgainAction,
  type StateNoticeAction,
} from "@/components/states/StateNotice";
import { cn } from "@/lib/utils";

type PageStateKind = "error" | "denied" | "notFound";

const KIND_ICON: Record<PageStateKind, LucideIcon> = {
  error: AlertTriangle,
  denied: Lock,
  notFound: FileSearch,
};

interface PageStateProps {
  kind: PageStateKind;
  title: string;
  description: React.ReactNode;
  primaryAction?: StateNoticeAction | null;
  secondaryAction?: StateNoticeAction | null;
  className?: string;
}

/**
 * Full-page state for when a screen can't open at all, the role can't use
 * it, or the record doesn't exist (UX-70). Replaces the whole content area.
 */
export function PageState({
  kind,
  title,
  description,
  primaryAction,
  secondaryAction,
  className,
}: PageStateProps) {
  const Icon = KIND_ICON[kind];

  return (
    <div
      className={cn(
        "app-shell-content-px flex min-h-0 flex-1 items-center justify-center py-16",
        className,
      )}
      role={kind === "error" ? "alert" : "status"}
      data-page-state={kind}
    >
      <div className="flex max-w-md flex-col items-center text-center">
        <div
          className={cn(
            "mb-5 flex h-14 w-14 items-center justify-center rounded-full",
            kind === "error"
              ? "bg-red-50 text-red-600"
              : "bg-muted text-muted-foreground",
          )}
        >
          <Icon className="h-7 w-7" aria-hidden />
        </div>
        <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        {primaryAction || secondaryAction ? (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {primaryAction ? (
              <StateActionButton
                action={{ variant: "default", ...primaryAction }}
              />
            ) : null}
            {secondaryAction ? (
              <StateActionButton action={secondaryAction} />
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface BackLink {
  label: string;
  href: string;
}

/** A screen that can't open at all; "Try again" re-requests the page. */
export function PageErrorState({
  onRetry,
  back,
  title = "This page couldn't open",
}: {
  onRetry: () => void;
  back?: BackLink;
  title?: string;
}) {
  return (
    <PageState
      kind="error"
      title={title}
      description="Something went wrong on our side. Try again, or come back in a few minutes."
      primaryAction={tryAgainAction(onRetry, "default")}
      secondaryAction={back ? { label: back.label, href: back.href } : null}
    />
  );
}

/** A role opened a screen it can't use (SM2-190), e.g. a builder URL. */
export function AccessDeniedState({
  roleLabel,
  description,
  back,
}: {
  roleLabel: string;
  description: string;
  back: BackLink;
}) {
  return (
    <PageState
      kind="denied"
      title="You don't have access to this page"
      description={
        <>
          You&apos;re signed in as{" "}
          <span className="font-medium text-foreground">{roleLabel}</span>.{" "}
          {description}
        </>
      }
      primaryAction={{ label: back.label, href: back.href }}
    />
  );
}
