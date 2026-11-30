import type { IconType } from "react-icons";
export type AppMenuOptionKey = "home" | "events" | "form-builder" | "evaluations" | "settings" | "public-events" | "contributors" | "projects" | "about" | string;
export interface AppMenuOption {
  key: AppMenuOptionKey;
  label: string;
  icon?: IconType; // nome do react-icon
  path?: string; // rota absoluta ou relativa
  external?: boolean; // se é link externo
  target?: "_self" | "_blank";
  allowedRoles?: string[];
  adminAreaOnly?: boolean; // só aparece no menu aberto dentro do admin
  description?: string; // subtítulo / tooltip
  meta?: Record<string, unknown>; // espaço para dados extras
}
export interface AppMenuSection {
  id: string; // identificador para programática
  title?: string; // título exibido acima dos itens
  items: AppMenuOption[];
}