import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";
import { ReactNode } from "react";

export interface SidebarIconWrapperProps {
  item: SidebarMenuItem;
  isActive?: boolean;
  color?: string;         // cor normal do ícone
  activeColor?: string;   // cor quando ativo
  size?: number;          // tamanho do ícone (px)
  badge?: ReactNode;      // componente de badge
  className?: string;
}