import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { settingsSidebarOptions } from "@/shared/constants/options/sidebar/SettingsSidebar.options";

export interface ActiveSettingsNavItem {
  groupTitle?: string;
  label: string;
  path: string;
}

export function useActiveSettingsNavItem(): ActiveSettingsNavItem | undefined {
  const location = useLocation();

  return useMemo(() => {
    for (const group of settingsSidebarOptions) {
      const item = group.items.find((i) => i.path === location.pathname);
      // label/path vêm de SidebarStructure como opcionais — um item sem
      // ambos não é navegável, então não qualifica como ativo aqui.
      if (item?.label && item?.path) {
        return { groupTitle: group.title, label: item.label, path: item.path };
      }
    }
    return undefined;
  }, [location.pathname]);
}