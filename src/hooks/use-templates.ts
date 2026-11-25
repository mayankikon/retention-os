"use client";

import { useCallback, useEffect, useState } from "react";
import {
  TEMPLATES_UPDATED_EVENT,
  getTemplates,
} from "@/lib/template-store";
import type { MessageTemplate } from "@/types/template";

/**
 * Templates live in localStorage, so the first render has none. `isLoaded`
 * lets screens show their loading state instead of a false empty / not found.
 */
export function useTemplatesState(): {
  templates: MessageTemplate[];
  isLoaded: boolean;
} {
  const [templates, setTemplates] = useState<MessageTemplate[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const refresh = useCallback(() => {
    setTemplates(getTemplates());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener(TEMPLATES_UPDATED_EVENT, refresh);
    return () => window.removeEventListener(TEMPLATES_UPDATED_EVENT, refresh);
  }, [refresh]);

  return { templates, isLoaded };
}

export function useTemplates(): MessageTemplate[] {
  return useTemplatesState().templates;
}

export function useTemplate(templateId: string): MessageTemplate | null {
  const templates = useTemplates();
  return templates.find((template) => template.id === templateId) ?? null;
}
