import type { IconType } from "react-icons";
export type PublicMenuOptionKey = "public-events" | "contributors" | "projects" | "about" | string;
export interface PublicMenuOption {
  key: PublicMenuOptionKey;
  label: string;
  icon?: IconType; // nome do react-icon
  path?: string; // rota absoluta ou relativa
  external?: boolean; // se é link externo
  target?: "_self" | "_blank";
  allowedRoles?: string[];
  description?: string; // subtítulo / tooltip
  meta?: Record<string, unknown>; // espaço para dados extras
}