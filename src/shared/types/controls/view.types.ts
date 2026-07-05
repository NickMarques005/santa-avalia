import { IconType } from "react-icons";

export const RENDER_VIEW_MAP = {
  grid: { label: "Grade", value: "grid" },
  list: { label: "Lista", value: "list" },
  calendar: { label: "Calendário", value: "calendar" },
} as const;

export type RenderViewType = keyof typeof RENDER_VIEW_MAP;

export interface ViewToggleOption<T extends string | number | boolean = string> {
  value: T;
  label?: string;
  icon?: IconType;
  ariaLabel?: string;
}