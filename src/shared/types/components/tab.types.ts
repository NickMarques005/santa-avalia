import { IconType } from "react-icons";

export type TabOption<T extends string> = {
  label: string;
  value: T;
  icon?: IconType;
  illustration?: string;
  // Número ao lado do rótulo (ex: itens pendentes). Fica oculto quando ausente.
  count?: number;
};

export type TabVariant = "default" | "light" | "dark" | "subtle";
