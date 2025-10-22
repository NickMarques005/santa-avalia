import { ToggleHandlers } from "@/shared/hooks/toggle/useToggleManager";
import { AppSidebarMenuKey, SidebarMenuItem } from "@/shared/types/components/sidebar.types";

export interface AppSidebarToolsProps {
  settingsItems: SidebarMenuItem[];
  accountImageUri?: string;
  accountName?: string;
  accountEmail?: string;
  handleOptionClick: (key: AppSidebarMenuKey) => void;
  toggles: Record<string, ToggleHandlers>;
}