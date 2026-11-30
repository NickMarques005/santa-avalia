import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";
import { ReactNode } from "react";

export type SidebarIconWrapperVariant = "default" | "live";

export interface SidebarIconWrapperProps {
  item: SidebarMenuItem;
  isActive?: boolean;
  color?: string;         // cor normal do ícone
  activeColor?: string;   // cor quando ativo
  size?: number;          // tamanho do ícone (px)
  badge?: ReactNode;      // componente de badge
  className?: string;
  // "live": treatment animado (<NeuroNoiseShader />) no lugar do fundo ativo padrão —
  // usado quando o usuário está dentro da rota de evento em andamento.
  variant?: SidebarIconWrapperVariant;
}