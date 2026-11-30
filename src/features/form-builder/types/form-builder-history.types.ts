import type {
  Form,
  FormSection,
} from "@/shared/types/form/form.types";
import type { SelectedBuilderItem } from "@/shared/types/form-builder/form-builder-selection.types";
import { HistoryAction } from "../../../shared/types/common/history/history.types";
import { FormThemeConfig } from "../../../shared/types/form/form-theme.types";

/// Snapshot completo do Form Builder
/// Contém todos os dados que podem ser revertidos
export interface FormBuilderSnapshot {
  formData: Form | null;
  sections: FormSection[];
  theme?: FormThemeConfig;
}

/// Snapshot de seleção do Form Builder
/// Preserva estado de seleção UI e Edit
export interface FormBuilderSelectionSnapshot {
  // UI Selection (foco)
  uiSelectedItem: SelectedBuilderItem | null;

  // Edit Selection (múltipla seleção)
  editSelectedItems: SelectedBuilderItem[];
  editSelectionMode: "single" | "multiple";
}

/**
 * Tipos de ações específicas do Form Builder
 */
export type FormBuilderActionType =
  // Seções
  | "section.add"
  | "section.remove"
  | "section.update"
  | "section.duplicate"
  | "section.reorder"

  // Conteúdo
  | "content.add"
  | "content.remove"
  | "content.update"
  | "content.duplicate"
  | "content.reorder"
  | "content.move"
  | "content.paste"

  // Formulário
  | "form.load"
  | "form.updateTitle"
  | "form.updateDescription"
  | "form.updateHeader"
  | "form.updateMetadata"

  // Tema
  | "theme.update"

  // Pontuação - Configuração Global
  | "enable_scoring"
  | "disable_scoring"
  | "update_scoring_config"
  | "set_scoring_max_score"
  | "toggle_auto_distribute"

  // Pontuação - Seções
  | "set_section_weight"
  | "enable_section_weight"
  | "disable_section_weight"
  | "distribute_section_weights_equally"
  | "normalize_section_weights"

  // Pontuação - Questões
  | "set_question_weight"
  | "enable_question_weight"
  | "disable_question_weight"
  | "distribute_question_weights_equally"

  // Pontuação - Painel de gerenciamento centralizado (aplicação em lote)
  | "bulk_update_weights"

  // Pontuação - Rubricas
  | "enable_question_rubric"
  | "disable_question_rubric"
  | "update_question_rubric"
  | "add_rubric_level"
  | "update_rubric_level"
  | "remove_rubric_level"
  | "reorder_rubric_levels"

  // Operações em lote
  | "batch"
  | "duplicate"
  | "deleteSelected"
  | "paste.sections"
  | "paste.contents"
  | "importFormQuestions";

// Payload específico por tipo de ação
export interface FormBuilderActionPayload {
  // Section/Content IDs
  sectionId?: string;
  contentId?: string;
  itemIds?: string[];

  newIndex?: number; // Novo índice ao mover section ou content
  newOrder?: number; // Nova ordem ao reordenar

  // Form fields
  field?: string;
  title?: string;
  description?: string;
  bannerUrl?: string;
  imageReferenceUrl?: string;

  // Theme
  color?: string;

  // Permite outras propriedades
  [key: string]: unknown;
}

// Ação de histórico do Form Builder
export interface FormBuilderHistoryAction
  extends HistoryAction<FormBuilderActionType, FormBuilderActionPayload> {
  type: FormBuilderActionType;
  timestamp: number;
  payload?: FormBuilderActionPayload;
  description?: string; // Descrição legível da ação
  operations?: FormBuilderHistoryAction[]; // Para ações batch
}

// Helper para criar ações de histórico do Form Builder
export const createFormBuilderAction = (
  type: FormBuilderActionType,
  payload?: FormBuilderActionPayload,
  description?: string
): FormBuilderHistoryAction => ({
  type,
  timestamp: Date.now(),
  payload,
  description,
});

// Mapeamento de ações para descrições
export const FORM_BUILDER_ACTION_DESCRIPTIONS: Record<
  FormBuilderActionType,
  string
> = {
  "section.add": "Adicionar seção",
  "section.remove": "Remover seção",
  "section.update": "Atualizar seção",
  "section.duplicate": "Duplicar seção",
  "section.reorder": "Reordenar seções",

  "content.add": "Adicionar item",
  "content.remove": "Remover item",
  "content.update": "Atualizar item",
  "content.duplicate": "Duplicar item",
  "content.reorder": "Reordenar itens",
  "content.move": "Mover item",
  "content.paste": "Colar item",

  "form.load": "Carregar formulário",
  "form.updateTitle": "Atualizar título",
  "form.updateDescription": "Atualizar descrição",
  "form.updateHeader": "Atualizar cabeçalho",
  "form.updateMetadata": "Atualizar metadados",

  "theme.update": "Alterar tema",

  // Scoring - Global
  enable_scoring: "Ativar pontuação",
  disable_scoring: "Desativar pontuação",
  update_scoring_config: "Atualizar configuração de pontuação",
  set_scoring_max_score: "Alterar nota máxima",
  toggle_auto_distribute: "Alternar distribuição automática",

  // Scoring - Seções
  set_section_weight: "Definir peso da seção",
  enable_section_weight: "Ativar peso da seção",
  disable_section_weight: "Desativar peso da seção",
  distribute_section_weights_equally: "Distribuir pesos igualmente",
  normalize_section_weights: "Normalizar pesos",

  // Scoring - Questões
  set_question_weight: "Definir peso da questão",
  enable_question_weight: "Ativar peso da questão",
  disable_question_weight: "Desativar peso da questão",
  distribute_question_weights_equally: "Distribuir pesos das questões",

  // Scoring - Painel de gerenciamento centralizado
  bulk_update_weights: "Atualizar pesos do formulário",

  // Scoring - Rubricas
  enable_question_rubric: "Ativar rubrica",
  disable_question_rubric: "Desativar rubrica",
  update_question_rubric: "Atualizar rubrica",
  add_rubric_level: "Adicionar nível",
  update_rubric_level: "Atualizar nível",
  remove_rubric_level: "Remover nível",
  reorder_rubric_levels: "Reordenar níveis",

  batch: "Múltiplas ações",
  "duplicate": "Duplicar itens",
  "deleteSelected": "Deletar itens",
  "paste.sections": "Colar seções",
  "paste.contents": "Colar itens",
  "importFormQuestions": "Importar questões",
};

// Helper para obter descrição de uma ação
export const getActionDescription = (
  action: FormBuilderHistoryAction
): string => {
  return (
    action.description ||
    FORM_BUILDER_ACTION_DESCRIPTIONS[action.type] ||
    "Ação desconhecida"
  );
};
