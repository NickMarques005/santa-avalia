import { useCallback } from "react";
import { ManageTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageTemplatesDropdown.options";
import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";
import { BaseTemplateItem } from "@/features/templates/types/template-base.types";

export function useTemplateActions(currentTab: TemplatesTabType) {
  const onCreateTemplate = useCallback(() => {
    console.log("Criar template em", currentTab);
  }, [currentTab]);

  const onManageAction = useCallback(
    (value: ManageTemplatesOption) => {
      console.log("Ação de gerenciar templates:", value, "na tab:", currentTab);
    },
    [currentTab],
  );

  const onOpenRecentTemplate = useCallback((item: BaseTemplateItem) => {
    console.log("Abrir template recente:", item);
  }, []);

  return {
    onCreateTemplate,
    onManageAction,
    onOpenRecentTemplate,
  } as const;
}
