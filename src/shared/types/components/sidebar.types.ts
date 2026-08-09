import { IconType } from "react-icons";
import { UserRole } from "../auth/userRole.types";

export type DesktopSidebarMenuKey =
  | "logout"
  | "notifications"
  | "account"
  | "app";

export type AppSidebarMenuKey =
  | "notifications"
  | "account"
  | "public"
  | "system";

export type UserMainSidebarMenuKey = "profile" | "logout";

export type AdminSidebarMenuKey = "notifications" | "account" | "app";

export interface SidebarStructure {
  title?: string;
  items: SidebarMenuItem[];
}

export interface SidebarSettingsStructure {
  items: SidebarMenuItem[];
}

export interface SidebarAccountItem {
  isAccount: boolean;
}

export type SidebarMenuKeys =
  | DesktopSidebarMenuKey
  | AppSidebarMenuKey
  | UserMainSidebarMenuKey;

export interface SidebarMenuItem {
  label?: string;
  path?: string;
  icon?: IconType;
  iconActive?: IconType;
  isPressable?: boolean;
  isAccount?: boolean;
  allowedRoles?: UserRole[];
  key?: SidebarMenuKeys;
  iconSize?: number;
}
