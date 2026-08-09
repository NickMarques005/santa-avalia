// form-builder-selection.types.ts
import { FormContentType } from "../../form/types/form-content.types";

export type BuilderItemType = FormContentType | "section";

export type BuilderQuestionOptionType = "choice" | "grid-row" | "grid-col";

// Informação completa de um item selecionado
export interface SelectedBuilderItem {
  id: string;
  type: BuilderItemType;
  sectionId: string | null;
}

/**
 * Representa uma opção selecionada dentro de uma questão
 * Pode ser:
 * - Uma opção de multiple choice/checkbox/dropdown
 * - Uma linha ou coluna de grid
 */
export interface SelectedQuestionOption {
  /** ID da questão que contém a opção */
  questionId: string;
  /** ID da opção selecionada */
  optionId: string;
  /** Tipo de opção */
  optionType: BuilderQuestionOptionType;
}
