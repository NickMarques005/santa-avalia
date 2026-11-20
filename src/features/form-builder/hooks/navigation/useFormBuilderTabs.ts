import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";

export const useFormBuilderTabs = () => {
  const mapping = {
    form: CompleteBuildFormPaths.FORM,
    templates: CompleteBuildFormPaths.TEMPLATES,
    recent: CompleteBuildFormPaths.RECENT,
    settings: CompleteBuildFormPaths.SETTINGS,
  } as const;

  const { activeTab, onTabChange } = useTabRouteNavigation(mapping, {
    preserveSearch: false,
  });

  return {
    activeTab,
    onTabChange,
  };
};