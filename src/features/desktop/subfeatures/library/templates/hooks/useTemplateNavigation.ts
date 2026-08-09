import { useMemo } from "react";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";

const templatesTabMapping: Record<TemplatesTabType, string> = {
  forms: `${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`,
  disciplines: `${CompleteDesktopPaths.LIBRARY_TEMPLATES}/disciplinas`,
  reports: `${CompleteDesktopPaths.LIBRARY_TEMPLATES}/relatorios`,
};

export function useTemplateNavigation() {
  const { activeTab, navigateTo, pathFor } =
    useTabRouteNavigation<TemplatesTabType>(templatesTabMapping);

  // Fallback para "forms" quando nenhuma tab bate no path atual —
  // mantém o comportamento do pathToTab original.
  const currentTab = useMemo<TemplatesTabType>(
    () => activeTab ?? "forms",
    [activeTab],
  );

  return {
    currentTab,
    navigateTo,
    pathFor,
  } as const;
}
