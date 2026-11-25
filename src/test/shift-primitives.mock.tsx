import type { ReactNode } from "react";

/**
 * Minimal stand-ins for the Shift primitives (the package imports `next/link`
 * without an extension, which Vitest can't resolve).
 */
export const shiftPrimitivesMock = {
  Button: ({
    children,
    onClick,
    leadingIcon,
  }: {
    children?: ReactNode;
    onClick?: () => void;
    leadingIcon?: ReactNode;
  }) => (
    <button type="button" onClick={onClick}>
      {leadingIcon}
      {children}
    </button>
  ),
  buttonVariants: () => "btn",
};
