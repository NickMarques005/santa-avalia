import { FilterOption } from "@/shared/types/components/filter.types";

export type PillFilterVariant =
  | "default"
  | "outlined"
  | "red"
  | "filled-black"
  | "category"
  | "category-red"
  | "category-blue";

export interface PillFilterGroupProps<T = string> {
  options: FilterOption<T>[];
  selected: T;
  onChange: (value: T) => void;
  variant?: PillFilterVariant;
  className?: string;
  showIcons?: boolean;
  iconSize?: number;
  hasSlider?: boolean;
  size?: "xs" | "sm" | "md" | "lg"; // Tamanhos predefinidos para os pills, que podem afetar o padding, tamanho da fonte e outros estilos
  showCount?: boolean;  // Exibe a contagem de itens ao lado do rótulo da opção, se a propriedade `count` estiver presente no objeto da opção
  toggleValue?: T;      // Valor para o qual a opção será alternada quando clicada (usado para permitir desmarcar a opção selecionada)
}