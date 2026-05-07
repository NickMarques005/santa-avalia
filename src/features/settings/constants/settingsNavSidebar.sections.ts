import { BaseNavSidebarSection } from "@/shared/components/navigation/nav-bar/BaseNavSidebar/types";
import { settingsSidebarOptions } from "@/shared/constants/options/sidebar/SettingsSidebar.options";

export const settingsNavSidebarSections: BaseNavSidebarSection[] = settingsSidebarOptions.map((group) => ({
  title: group.title,
  items: group.items.map((item) => ({
    label: item.label,
    path: item.path ?? "",
    icon: item.icon,
  })),
}));