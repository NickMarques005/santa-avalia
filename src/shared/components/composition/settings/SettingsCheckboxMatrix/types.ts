import type { ReactNode } from "react";

export interface SettingsCheckboxMatrixColumn<C extends string = string> {
  key: C;
  label: string;
}

export interface SettingsCheckboxMatrixCell {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export interface SettingsCheckboxMatrixRow<C extends string = string> {
  key: string;
  title: ReactNode;
  description?: ReactNode;
  // Coluna ausente = canal que não se aplica à linha ("—").
  cells?: Partial<Record<C, SettingsCheckboxMatrixCell>>;
  // Substitui as colunas por um controle único à direita (ex.: chave geral).
  control?: ReactNode;
}

export interface SettingsCheckboxMatrixProps<C extends string = string> {
  columns: SettingsCheckboxMatrixColumn<C>[];
  rows: SettingsCheckboxMatrixRow<C>[];
  // Padrão: só com mais de uma coluna (com uma, o título da linha já diz tudo).
  showHeader?: boolean;
  // Prefixo do aria-label de cada checkbox.
  ariaLabel?: string;
  // Carregando: cada célula vira um bloco do tamanho do checkbox, então a altura não muda quando o dado chega.
  loading?: boolean;
  className?: string;
}
