"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { Megaphone } from "lucide-react";
import {
  AppGroovedMainColumn,
  Sidebar,
  type SidebarNavSectionConfig,
  type SidebarProductConfig,
} from "@ikontechnologies-arlington/nxtg-design-shiftpackage";
import { PrototypeStateControls } from "@/components/layout/PrototypeStateControls";
import { ToolboxRetentionOsLogo } from "@/components/layout/ToolboxRetentionOsLogo";
import { ToolboxSidebar } from "@/components/layout/ToolboxSidebar";
import { ToolboxTopBar } from "@/components/layout/ToolboxTopBar";
import { UiStyleToggle } from "@/components/layout/UiStyleToggle";
import { VersionSwitcher } from "@/components/layout/VersionSwitcher";
import {
  SMART_MARKETING_NAV_ITEMS,
  SMART_MARKETING_OVERVIEW_NAV_ITEM,
  isSmartMarketingNavItemActive,
} from "@/components/layout/app-navigation";
import { useOptionalCampaignSetupLeaveGuard } from "@/contexts/campaign-setup-leave-guard";
import { useCurrentUser } from "@/contexts/session-context";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

const PRODUCTS: SidebarProductConfig[] = [
  { id: "smart-marketing", label: "Smart Marketing", icon: Megaphone },
];

export function AppShell({
  children,
  className,
  contentClassName,
}: AppShellProps) {
  const pathname = usePathname();
  const user = useCurrentUser();
  const leaveGuard = useOptionalCampaignSetupLeaveGuard();
  const isSetupActive = Boolean(leaveGuard?.isSetupActive);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const navItems = SMART_MARKETING_NAV_ITEMS;

  const mainSections = useMemo<SidebarNavSectionConfig[]>(
    () => [
      {
        items: navItems.map((item) => ({
          label: item.label,
          icon: item.icon,
          isActive: isSmartMarketingNavItemActive(item.href, pathname),
          // Omit href while setup leave-guard is active so Sidebar renders
          // buttons we can intercept (Links cannot be preventDefault'd via API).
          href: isSetupActive ? undefined : item.href,
        })),
      },
    ],
    [navItems, pathname, isSetupActive],
  );

  const toolboxNavItems = [SMART_MARKETING_OVERVIEW_NAV_ITEM, ...navItems];

  const handleNavItemClick = (label: string) => {
    const item = toolboxNavItems.find((navItem) => navItem.label === label);
    if (!item) return;
    if (leaveGuard?.isSetupActive) {
      leaveGuard.requestNavigation(item.href);
    }
  };

  return (
    <div className="flex h-svh min-h-0 overflow-hidden bg-shell font-sans dark:bg-background">
      {/*
        Both shells render; `data-ui-style` on <html> (set before paint) picks
        one via the `toolbox:` variant, so reloads never flash the other style.
      */}
      <Sidebar
        className="toolbox:hidden"
        homeHref="/campaigns"
        // Full Toolbox / Retention OS lockup only while expanded; the collapsed
        // rail falls back to Shift's condensed mark, which fits the icon column.
        logo={isSidebarCollapsed ? undefined : <ToolboxRetentionOsLogo />}
        showTopProductSwitcher={false}
        showFooterProductToggle={false}
        showRightDivider={false}
        collapsible
        collapsed={isSidebarCollapsed}
        onCollapsedChange={setIsSidebarCollapsed}
        products={PRODUCTS}
        activeProductId="smart-marketing"
        mainSections={mainSections}
        // Hide Shift's default Settings block (General / Alerts / Marketing /
        // Configurations) until those destinations exist in this app.
        settingsSections={[]}
        onNavItemClick={handleNavItemClick}
        user={{
          primaryText: user.name,
          secondaryText: user.role,
          initials: user.initials,
        }}
        userFooterPanel={
          <>
            <VersionSwitcher />
            <PrototypeStateControls />
            <UiStyleToggle />
          </>
        }
      />
      <ToolboxSidebar
        navItems={toolboxNavItems.map((item) => ({
          label: item.label,
          href: isSetupActive ? undefined : item.href,
          isActive: isSmartMarketingNavItemActive(item.href, pathname),
        }))}
        onNavItemClick={handleNavItemClick}
      />

      <AppGroovedMainColumn
        className="app-shell-main-column"
        panelClassName="min-h-0"
      >
        {/*
          Match new-toolbox workspace shell: main column is overflow-hidden;
          each page owns scroll (list pages pin the table; wizards/detail scroll).
          No max-width — content fills the grooved panel edge-to-edge.
        */}
        <ToolboxTopBar />
        <main
          className={cn(
            "relative flex min-h-0 flex-1 flex-col overflow-hidden",
            className,
          )}
        >
          <div
            className={cn(
              "relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden",
              contentClassName,
            )}
          >
            {children}
          </div>
        </main>
      </AppGroovedMainColumn>
    </div>
  );
}
