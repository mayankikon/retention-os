import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EmptyState } from "@/components/campaigns/EmptyState";

vi.mock(
  "@ikontechnologies-arlington/nxtg-design-shiftpackage/primitives",
  async () => (await import("@/test/shift-primitives.mock")).shiftPrimitivesMock,
);

describe("EmptyState", () => {
  afterEach(cleanup);

  it("creates a campaign from the no-data state", async () => {
    const onCreate = vi.fn();
    const onReset = vi.fn();
    render(<EmptyState variant="noData" onReset={onReset} onCreate={onCreate} />);
    await userEvent.setup().click(
      screen.getByRole("button", { name: "Create Campaign" }),
    );
    expect(onCreate).toHaveBeenCalledOnce();
    expect(onReset).not.toHaveBeenCalled();
  });

  it("drops the action when the role can't create", () => {
    render(<EmptyState variant="noData" onReset={vi.fn()} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(
      screen.getByText("Campaigns will appear here once Marketing sets them up."),
    ).toBeInTheDocument();
  });

  it("clears filters from the filtered-zero state", async () => {
    const onReset = vi.fn();
    render(<EmptyState variant="filteredZero" onReset={onReset} />);
    await userEvent.setup().click(
      screen.getByRole("button", { name: "Clear All Filters" }),
    );
    expect(onReset).toHaveBeenCalledOnce();
  });
});
