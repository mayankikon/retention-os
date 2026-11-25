"use client";

import {
  Button,
  buttonVariants,
} from "@ikontechnologies-arlington/nxtg-design-shiftpackage/primitives";
import { AlertTriangle, RotateCw, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface StateNoticeAction {
  label: string;
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
  variant?: "default" | "outline";
}

interface StateNoticeProps {
  tone: "empty" | "error";
  title: string;
  description: string;
  /** Defaults to a warning glyph for errors. */
  icon?: LucideIcon;
  action?: StateNoticeAction | null;
  className?: string;
}

/**
 * Inline empty / error message that takes the place of a screen's content
 * (UX-70). Empty uses the dashed card already used by list empty states.
 */
export function StateNotice({
  tone,
  title,
  description,
  icon,
  action,
  className,
}: StateNoticeProps) {
  const Icon = icon ?? AlertTriangle;
  const isError = tone === "error";

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg bg-card px-6 py-16 text-center",
        isError ? "border border-border" : "border border-dashed border-border",
        className,
      )}
      role={isError ? "alert" : "status"}
    >
      <div
        className={cn(
          "mb-4 flex h-12 w-12 items-center justify-center rounded-full",
          isError ? "bg-red-50 text-red-600" : "bg-muted text-muted-foreground",
        )}
      >
        <Icon className="h-6 w-6" aria-hidden />
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {description}
      </p>
      {action ? <StateActionButton action={action} className="mt-6" /> : null}
    </div>
  );
}

export function StateActionButton({
  action,
  className,
}: {
  action: StateNoticeAction;
  className?: string;
}) {
  const variant = action.variant ?? "outline";
  if (action.href) {
    return (
      <Link
        href={action.href}
        className={cn(buttonVariants({ variant }), "gap-2", className)}
      >
        {action.icon}
        {action.label}
      </Link>
    );
  }
  return (
    <Button
      variant={variant}
      className={className}
      leadingIcon={action.icon}
      onClick={action.onClick}
    >
      {action.label}
    </Button>
  );
}

/** "Try again" with the retry glyph, shared by inline and full-page errors. */
export function tryAgainAction(
  onRetry: () => void,
  variant: StateNoticeAction["variant"] = "outline",
): StateNoticeAction {
  return {
    label: "Try again",
    onClick: onRetry,
    icon: <RotateCw aria-hidden />,
    variant,
  };
}
