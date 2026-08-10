import { ToggleHandlers } from "@/shared/hooks/toggle/useToggleManager";
import { AdminSidebarMenuKey, SidebarMenuItem } from "@/shared/types/components/sidebar.types";

export interface AdminSidebarToolsProps {
  settingsItems: SidebarMenuItem[];
  accountImageUri?: string;
  accountName?: string;
  accountEmail?: string;
  handleOptionClick: (key: AdminSidebarMenuKey) => void;
  toggles: Record<string, ToggleHandlers>;
}