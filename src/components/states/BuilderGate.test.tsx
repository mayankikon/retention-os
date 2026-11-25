import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { BuilderGate } from "@/components/states/BuilderGate";
import { ScreenStateProvider } from "@/contexts/screen-state-context";
import { SessionProvider } from "@/contexts/session-context";
import { writeStoredRole } from "@/lib/permissions";
import { writeStoredScreenState } from "@/lib/screen-state";

vi.mock(
  "@ikontechnologies-arlington/nxtg-design-shiftpackage/primitives",
  async () => (await import("@/test/shift-primitives.mock")).shiftPrimitivesMock,
);

function renderGate() {
  return render(
    <SessionProvider>
      <ScreenStateProvider>
        <BuilderGate kind="campaign">
          <p>Wizard</p>
        </BuilderGate>
      </ScreenStateProvider>
    </SessionProvider>,
  );
}

describe("BuilderGate", () => {
  afterEach(() => {
    cleanup();
    writeStoredRole("marketing");
    writeStoredScreenState("live");
  });

  it("renders the builder for Marketing", () => {
    renderGate();
    expect(screen.getByText("Wizard")).toBeInTheDocument();
  });

  it("shows the access page to an Account Manager", () => {
    writeStoredRole("account_manager");
    renderGate();
    expect(screen.queryByText("Wizard")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "You don't have access to this page" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to Campaigns" })).toHaveAttribute(
      "href",
      "/campaigns",
    );
  });

  it("shows the builder skeleton while loading", () => {
    writeStoredScreenState("loading");
    renderGate();
    expect(screen.queryByText("Wizard")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Loading setup")).toHaveAttribute(
      "aria-busy",
      "true",
    );
  });

  it("shows the can't-open page on error", () => {
    writeStoredScreenState("error");
    renderGate();
    expect(
      screen.getByRole("heading", { name: "Campaign setup couldn't open" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
  });
});
