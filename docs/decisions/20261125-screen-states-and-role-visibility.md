# Loading, empty, error and role visibility states (UX-70)

## Status

Accepted, 2026-11-25

## Context

UX-70 asked for consistent loading, empty, error and role visibility states on Overview, Campaigns list, Campaign detail, Templates library, Rooftops, and the campaign and template builders. Reports (monthly, weekly and dealership Activity) were added on 2026-11-30 for the same consistency. Roles come from SM2-190 (Marketing, Account Manager, Super Admin).

## Decisions

1. **One set of state components** in `src/components/states/`: `Skeletons` (server-safe, also used by `loading.tsx`), `StateNotice` (inline empty and error), `PageState` (full-page error, access denied, not found) and `BuilderGate`.
2. **Loading:** each screen shows a skeleton in the shape of its content (list, overview, detail, builder). Static chrome such as the title bar and its primary action renders immediately.
3. **Empty:** a message and at most one action. Campaigns: Create Campaign. Templates: Create Template. Rooftops: no action (rooftops are onboarded in Toolbox). Roles that can't create get no action and copy that points to Marketing. Campaign detail and the builders have no empty state.
4. **Error:** an inline message with **Try again** where part of a screen fails (list table, rooftops, detail tab), and a full-page "This page couldn't open" for when a screen can't render. Route `error.tsx` files use the full-page version. Builders only use the full-page version because nothing on them works without setup data.
5. **Rooftops is the Overview rooftops table.** There is no separate Rooftops route in the MVP.
6. **Role visibility (SM2-190):** Marketing and Super Admin see every action. Account Manager is view-only: Create Campaign, Create Template, all campaign detail actions (Send test, Edit copy, Pause, Resume, Archive, Continue setup, Edit, Review & activate) and template detail actions are hidden. The Overview Active Status toggle becomes read-only Enabled/Disabled text, because hiding it would leave the column blank. Builder URLs show a full-page "You don't have access to this page" with a Back link.
7. **Reports:** title bar and date range stay live; the body shows a skeleton per view (monthly, weekly, activity). Empty and inline error keep the filter row and replace the KPIs and table, with Export CSV disabled. Empty actions are navigation (Go to Campaigns, Back to Reports), so every role gets them. The forced page error replaces the title bar too; the new reports `error.tsx` renders inside the Reports layout, so its title bar stays. Every SM2-190 role can view and export reports, so Reports has no role-visibility changes.
8. **Role string mapping:** "Campaign w/ reports" (SM2-109) maps to Marketing. `LEGACY_ROLE_MAP` in `src/lib/permissions.ts` holds the mapping.

## Consequences

- `usePermission(permission)` in `session-context` is the one check screens use; `src/lib/permissions.ts` is the matrix.
- Prototype controls in the user menu (and Shift sidebar footer) switch **Role** and **Screen state** (Live data, Loading, Empty, Error, Page can't open). The screen state lives in session storage, so a forced error never outlives the tab. Try again in a forced state returns to live data.
- Templates now report `isLoaded`, so the library and detail show the skeleton on first render instead of a false empty table or "Template not found".
- Figma: UX-70 sections on the Overview (O3 to O7), Campaigns (E1 to E14), Templates (E15 to E22) and Reports (R4 to R12) pages of SM2.0 MVP 1.0.
