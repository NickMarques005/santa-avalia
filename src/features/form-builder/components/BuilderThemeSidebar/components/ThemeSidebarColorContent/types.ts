import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ThemeSidebarColorContentProps {
  // `null`/`undefined` = nenhum card selecionado (ex: sem preferência global).
  selectedColor: FormThemeColor | null | undefined;
  onColorSelect: (color: FormThemeColor) => void;
  // Cards menores e sem o heading interno "Cores do Tema" — para uso dentro
  // de um ContentSection que já fornece o próprio título (ex: floating panels).
  compact?: boolean;
  // Colunas da grid de cores. Default 2 (comportamento original da sidebar).
  // É um alvo, não um valor fixo: em telas estreitas a grid reduz o número
  // de colunas automaticamente para respeitar minItemGridWidth.
  itemsPerRow?: number;
  // Largura mínima (px) de cada item antes da grid reduzir o número de
  // colunas abaixo de itemsPerRow. Default: 80 (compact) / 140 (normal).
  minItemGridWidth?: number;
}