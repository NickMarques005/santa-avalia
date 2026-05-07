import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";

export interface SidebarToggleMenuItemProps {
  item: SidebarMenuItem;
  collapsed?: boolean;
  isActive?: boolean;
  className?: string;
  iconSize?: number;
  onClick?: (key?: string) => void;
}