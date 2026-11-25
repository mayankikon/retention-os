"use client";

import { useId } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ikontechnologies-arlington/nxtg-design-shiftpackage/primitives";
import { useCurrentUser, useSetRole } from "@/contexts/session-context";
import { useScreenState } from "@/contexts/screen-state-context";
import {
  APP_ROLE_IDS,
  APP_ROLE_LABELS,
  isAppRoleId,
} from "@/lib/permissions";
import {
  SCREEN_STATE_IDS,
  SCREEN_STATE_LABELS,
  isScreenStateId,
} from "@/lib/screen-state";

const LABEL_CLASS =
  "mb-2 block text-xs font-medium uppercase tracking-wide text-muted-foreground";

const ROLE_ITEMS = APP_ROLE_IDS.map((id) => ({
  value: id,
  label: APP_ROLE_LABELS[id],
}));

const SCREEN_STATE_ITEMS = SCREEN_STATE_IDS.map((id) => ({
  value: id,
  label: SCREEN_STATE_LABELS[id],
}));

/**
 * Prototype controls (UX-70): preview the screens as another SM2-190 role, or
 * force their loading / empty / error states. Not part of the production UI.
 */
export function PrototypeStateControls() {
  const user = useCurrentUser();
  const setRoleId = useSetRole();
  const { screenState, setScreenState } = useScreenState();
  const roleSelectId = useId();
  const stateSelectId = useId();

  return (
    <div className="mt-3 space-y-3">
      <div>
        <label htmlFor={roleSelectId} className={LABEL_CLASS}>
          Role
        </label>
        <Select
          value={user.roleId}
          onValueChange={(value) => {
            if (isAppRoleId(value)) setRoleId(value);
          }}
          items={ROLE_ITEMS}
        >
          <SelectTrigger
            id={roleSelectId}
            className="control-hover-stroke h-9 w-full"
            aria-label="Preview role"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent side="top">
            {ROLE_ITEMS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <label htmlFor={stateSelectId} className={LABEL_CLASS}>
          Screen state
        </label>
        <Select
          value={screenState}
          onValueChange={(value) => {
            if (isScreenStateId(value)) setScreenState(value);
          }}
          items={SCREEN_STATE_ITEMS}
        >
          <SelectTrigger
            id={stateSelectId}
            className="control-hover-stroke h-9 w-full"
            aria-label="Preview screen state"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent side="top">
            {SCREEN_STATE_ITEMS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
