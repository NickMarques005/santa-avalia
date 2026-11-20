import { FormBuilderHistoryAction } from "@/features/form-builder/types/form-builder-history.types";
import { FormBuilderStore } from "../types";
import { triggerFormBuilderAutoSave } from "../actions/persistence.actions";

// Ações estruturais (seções/conteúdo) — pra forms `type:"event"` não
// disparam o autosave REST em `triggerFormBuilderAutoSave`, já sincronizam
// via Y.Doc (RDN Completo §4/§7).
const STRUCTURAL_TYPE_PREFIXES = ["section.", "content."];
const STRUCTURAL_TYPES = new Set([
  "batch",
  "duplicate",
  "deleteSelected",
  "paste.sections",
  "paste.contents",
  "importFormQuestions",
]);

function isStructuralActionType(type: string): boolean {
  return (
    STRUCTURAL_TYPES.has(type) ||
    STRUCTURAL_TYPE_PREFIXES.some((prefix) => type.startsWith(prefix))
  );
}

type FormBuilderHistoryActionWithOperations = Omit<
  FormBuilderHistoryAction,
  "timestamp"
> & {
  operations?: FormBuilderHistoryAction[];
};

type HistoryActionMapper = (
  args: unknown[],
  result: unknown,
) => FormBuilderHistoryActionWithOperations | null;

export const HISTORY_ACTION_MAP: Record<string, HistoryActionMapper> = {
  addSection: (args, result) => {
    const [title] = args as [string];
    const sectionId = result as string;
    return {
      type: "section.add",
      payload: { sectionId: sectionId || "" },
      description: `Adicionar seção "${title || "Nova seção"}"`,
    };
  },

  addSectionAfter: (args, result) => {
    const [, title] = args as [string, string];
    const sectionId = result as string;
    return {
      type: "section.add",
      payload: { sectionId: sectionId || "" },
      description: `Adicionar seção "${title || "Nova seção"}" após outra`,
    };
  },

  removeSection: (args) => {
    const [sectionId] = args as [string];
    return {
      type: "section.remove",
      payload: { sectionId },
      description: "Remover seção",
    };
  },

  removeMultipleSections: (args) => {
    const [sectionIds] = args as [string[]];
    return {
      type: "batch",
      operations: sectionIds.map((id) => ({
        type: "section.remove" as const,
        payload: { sectionId: id },
        description: "Remover seção",
        timestamp: Date.now(),
      })),
      description: `Remover ${sectionIds.length} seção(ões)`,
    };
  },

  updateSection: (args) => {
    const [sectionId] = args as [string];
    return {
      type: "section.update",
      payload: { sectionId },
      description: "Atualizar seção",
    };
  },

  moveSection: (args) => {
    const [sectionId, newIndex] = args as [string, number];
    return {
      type: "section.reorder",
      payload: { sectionId, newIndex },
      description: "Mover seção",
    };
  },

  duplicateSection: (args, result) => {
    const duplicatedId = result as string;
    return {
      type: "section.duplicate",
      payload: { sectionId: duplicatedId || "" },
      description: "Duplicar seção",
    };
  },

  reorderSections: (args) => {
    const [sectionIds] = args as [string[]];
    return {
      type: "section.reorder",
      payload: { itemIds: sectionIds },
      description: "Reordenar seções",
    };
  },

  updateSectionFlow: (args) => {
    const [sectionId] = args as [string];
    return {
      type: "section.update",
      payload: { sectionId },
      description: "Alterar o fluxo após a seção",
    };
  },

  updateSectionEndAction: (args) => {
    const [sectionId, endAction] = args as [string, string];
    const actionLabel =
      endAction === "submit"
        ? "Enviar formulário"
        : "Continuar para próxima seção";
    return {
      type: "section.update",
      payload: { sectionId, endAction },
      description: `Definir ação após seção: "${actionLabel}"`,
    };
  },

  addQuestion: (args, result) => {
    const [sectionId, questionType] = args as [string, string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: `Adicionar questão (${questionType})`,
    };
  },

  addQuestionAfter: (args, result) => {
    const [sectionId, , questionType] = args as [string, string, string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: `Adicionar questão (${questionType}) após item`,
    };
  },

  addQuestionToSectionEnd: (args, result) => {
    const [sectionId, questionType] = args as [string, string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: `Adicionar questão (${questionType}) ao final`,
    };
  },

  updateQuestion: (args) => {
    const [sectionId, questionId] = args as [string, string];
    return {
      type: "content.update",
      payload: { sectionId, contentId: questionId },
      description: "Atualizar questão",
    };
  },

  changeQuestionType: (args) => {
    const [sectionId, questionId, newType] = args as [string, string, string];
    return {
      type: "content.update",
      payload: { sectionId, contentId: questionId },
      description: `Mudar tipo de questão para ${newType}`,
    };
  },

  toggleQuestionRequired: (args) => {
    const [sectionId, questionId] = args as [string, string];
    return {
      type: "content.update",
      payload: { sectionId, contentId: questionId },
      description: "Alternar campo obrigatório",
    };
  },

  addTitleDescription: (args, result) => {
    const [sectionId] = args as [string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: "Adicionar título e descrição",
    };
  },

  addTitleDescriptionAfter: (args, result) => {
    const [sectionId] = args as [string, string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: "Adicionar título e descrição após item",
    };
  },

  updateTitleDescription: (args) => {
    const [sectionId, itemId] = args as [string, string];
    return {
      type: "content.update",
      payload: { sectionId, contentId: itemId },
      description: "Atualizar título e descrição",
    };
  },

  addImage: (args, result) => {
    const [sectionId] = args as [string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: "Adicionar imagem",
    };
  },

  addImageAfter: (args, result) => {
    const [sectionId] = args as [string, string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: "Adicionar imagem após item",
    };
  },

  updateImage: (args) => {
    const [sectionId, itemId] = args as [string, string];
    return {
      type: "content.update",
      payload: { sectionId, contentId: itemId },
      description: "Atualizar imagem",
    };
  },

  addVideo: (args, result) => {
    const [sectionId] = args as [string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: "Adicionar vídeo",
    };
  },

  addVideoAfter: (args, result) => {
    const [sectionId] = args as [string, string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: "Adicionar vídeo após item",
    };
  },

  updateVideo: (args) => {
    const [sectionId, itemId] = args as [string, string];
    return {
      type: "content.update",
      payload: { sectionId, contentId: itemId },
      description: "Atualizar vídeo",
    };
  },

  removeContent: (args) => {
    const [sectionId, itemId] = args as [string, string];
    return {
      type: "content.remove",
      payload: { sectionId, contentId: itemId },
      description: "Remover conteúdo",
    };
  },

  removeMultipleContents: (args) => {
    const [sectionId, itemIds] = args as [string, string[]];
    return {
      type: "batch",
      operations: itemIds.map((id) => ({
        type: "content.remove" as const,
        payload: { sectionId, contentId: id },
        description: "Remover item",
        timestamp: Date.now(),
      })),
      description: `Remover ${itemIds.length} item(s)`,
    };
  },

  addContent: (args, result) => {
    const [sectionId, content] = args as [string, { type: string }];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: `Adicionar conteúdo (${content.type})`,
    };
  },

  addMultipleContent: (args, result) => {
    const [sectionId, contents] = args as [string, Array<{ type: string }>];
    const contentIds = result as string[];
    return {
      type: "batch",
      operations: contentIds.map((id, index) => ({
        type: "content.add" as const,
        payload: { sectionId, contentId: id },
        description: `Adicionar conteúdo (${contents[index].type})`,
        timestamp: Date.now(),
      })),
      description: `Adicionar ${contents.length} itens`,
    };
  },

  duplicate: (args, result) => {
    //const [selectedItems] = args as [Array<{ type: string; id: string }>];
    const { sectionIds = [], contentIds = [] } = (result || {}) as {
      sectionIds?: string[];
      contentIds?: string[];
    };

    //const totalCount = sectionIds.length + contentIds.length;
    const sectionCount = sectionIds.length;
    const contentCount = contentIds.length;

    let description = "Duplicar ";
    if (sectionCount > 0 && contentCount > 0) {
      description += `${sectionCount} seção(ões) e ${contentCount} item(s)`;
    } else if (sectionCount > 0) {
      description += `${sectionCount} seção(ões)`;
    } else {
      description += `${contentCount} item(s)`;
    }

    return {
      type: "batch",
      operations: [
        ...sectionIds.map((id) => ({
          type: "section.duplicate" as const,
          payload: { sectionId: id },
          description: "Duplicar seção",
          timestamp: Date.now(),
        })),
        ...contentIds.map((id) => ({
          type: "content.duplicate" as const,
          payload: { contentId: id },
          description: "Duplicar item",
          timestamp: Date.now(),
        })),
      ],
      description,
    };
  },

  duplicateContent: (args, result) => {
    const [sectionId] = args as [string, string];
    const contentId = result as string;
    return {
      type: "content.add",
      payload: { sectionId, contentId: contentId || "" },
      description: "Duplicar conteúdo",
    };
  },

  duplicateMultipleSections: (args, result) => {
    const [sectionIds] = args as [string[]];
    const duplicatedIds = result as string[];
    return {
      type: "batch",
      operations: duplicatedIds.map((id) => ({
        type: "section.duplicate" as const,
        payload: { sectionId: id },
        description: "Duplicar seção",
        timestamp: Date.now(),
      })),
      description: `Duplicar ${sectionIds.length} seção(ões)`,
    };
  },

  duplicateMultipleContents: (args, result) => {
    const [sectionId, itemIds] = args as [string, string[]];
    const duplicatedIds = result as string[];
    return {
      type: "batch",
      operations: duplicatedIds.map((id) => ({
        type: "content.duplicate" as const,
        payload: { sectionId, contentId: id },
        description: "Duplicar item",
        timestamp: Date.now(),
      })),
      description: `Duplicar ${itemIds.length} item(s)`,
    };
  },

  deleteSelected: (args, result) => {
    const { sectionIds = [], contentIds = [] } = (result || {}) as {
      sectionIds?: string[];
      contentIds?: string[];
    };

    const sectionCount = sectionIds.length;
    const contentCount = contentIds.length;

    let description = "Deletar ";
    if (sectionCount > 0 && contentCount > 0) {
      description += `${sectionCount} seção(ões) e ${contentCount} item(s)`;
    } else if (sectionCount > 0) {
      description += `${sectionCount} seção(ões)`;
    } else {
      description += `${contentCount} item(s)`;
    }

    return {
      type: "batch",
      operations: [
        ...sectionIds.map((id) => ({
          type: "section.remove" as const,
          payload: { sectionId: id },
          description: "Remover seção",
          timestamp: Date.now(),
        })),
        ...contentIds.map((id) => ({
          type: "content.remove" as const,
          payload: { contentId: id },
          description: "Remover item",
          timestamp: Date.now(),
        })),
      ],
      description,
    };
  },

  reorderContent: (args) => {
    const [sectionId] = args as [string, string[]];
    return {
      type: "content.reorder",
      payload: { sectionId },
      description: "Reordenar conteúdo",
    };
  },

  moveContent: (args) => {
    const [sectionId, itemId] = args as [string, string, number];
    return {
      type: "content.reorder",
      payload: { sectionId, contentId: itemId },
      description: "Mover conteúdo",
    };
  },

  moveContentToSection: (args) => {
    const [itemId, targetSectionId] = args as [string, string, number?];
    return {
      type: "content.reorder",
      payload: { sectionId: targetSectionId, contentId: itemId },
      description: "Mover conteúdo para outra seção",
    };
  },

  moveMultipleContentsToSection: (args) => {
    const [itemIds, targetSectionId] = args as [string[], string];
    return {
      type: "batch",
      operations: itemIds.map((id) => ({
        type: "content.reorder" as const,
        payload: { sectionId: targetSectionId, contentId: id },
        description: "Mover conteúdo",
        timestamp: Date.now(),
      })),
      description: `Mover ${itemIds.length} itens para outra seção`,
    };
  },

  // THEME
  setThemeColor: (args) => {
    const [color] = args as [string];
    return {
      type: "theme.update",
      payload: { color },
      description: `Alterar tema para ${color}`,
    };
  },

  // FORM DATA
  updateTitle: (args) => {
    const [title] = args as [string];
    return {
      type: "form.updateTitle",
      payload: { title },
      description: `Atualizar título: "${title.substring(0, 30)}${
        title.length > 30 ? "..." : ""
      }"`,
    };
  },

  updateDescription: (args) => {
    const [description] = args as [string];
    return {
      type: "form.updateDescription",
      payload: { description },
      description: "Atualizar descrição do formulário",
    };
  },

  updateHeaderTitle: (args) => {
    const [title] = args as [string];
    return {
      type: "form.updateHeader",
      payload: { field: "title", title },
      description: `Atualizar título do cabeçalho: "${title.substring(0, 30)}${
        title.length > 30 ? "..." : ""
      }"`,
    };
  },

  updateHeaderDescription: (args) => {
    const [description] = args as [string | undefined];
    return {
      type: "form.updateHeader",
      payload: { field: "description", description },
      description: "Atualizar descrição do cabeçalho",
    };
  },

  updateHeaderBanner: (args) => {
    const [bannerUrl, bannerImageId] = args as [string | undefined, string | null | undefined];
    return {
      type: "form.updateHeader",
      payload: { field: "banner", bannerUrl, bannerImageId },
      description: bannerUrl ? "Adicionar banner" : "Remover banner",
    };
  },

  updateHeaderImageReference: (args) => {
    const [imageReferenceUrl, imageReferenceImageId] = args as [
      string | undefined,
      string | null | undefined
    ];
    return {
      type: "form.updateHeader",
      payload: { field: "imageReference", imageReferenceUrl, imageReferenceImageId },
      description: imageReferenceUrl
        ? "Adicionar imagem de referência"
        : "Remover imagem de referência",
    };
  },

  updateHeader: (args) => {
    return {
      type: "form.updateHeader",
      payload: {},
      description: "Atualizar cabeçalho",
    };
  },

  updateMetadata: (args) => {
    return {
      type: "form.updateMetadata",
      payload: {},
      description: "Atualizar metadados do formulário",
    };
  },

  applyFormSource: (_args, result) => {
    const { mode, totalSections = 0, totalContents = 0 } = (result || {}) as {
      mode?: "append" | "replace";
      totalSections?: number;
      totalContents?: number;
    };
    return {
      type: "batch",
      payload: {},
      description: `${mode === "replace" ? "Substituir conteúdo por" : "Adicionar"} ${totalSections} seção(ões) e ${totalContents} item(s)`,
    };
  },

  importFormQuestions: (args, result) => {
    const {
      sectionIds = [],
      contentIds = [],
      totalSections = 0,
      totalContents = 0,
    } = (result || {}) as {
      sectionIds?: string[];
      contentIds?: string[];
      totalSections?: number;
      totalContents?: number;
    };

    let description = "Importar ";
    if (totalSections > 0 && totalContents > 0) {
      description += `${totalSections} seção(ões) e ${totalContents} item(s)`;
    } else if (totalSections > 0) {
      description += `${totalSections} seção(ões)`;
    } else {
      description += `${totalContents} item(s)`;
    }

    return {
      type: "batch",
      operations: [
        ...sectionIds.map((id) => ({
          type: "section.add" as const,
          payload: { sectionId: id },
          description: "Importar seção",
          timestamp: Date.now(),
        })),
        ...contentIds.map((id) => ({
          type: "content.add" as const,
          payload: { contentId: id },
          description: "Importar item",
          timestamp: Date.now(),
        })),
      ],
      description,
    };
  },

  enableScoring: (args) => {
    const [maxScore] = args as [number];
    return {
      type: "enable_scoring",
      payload: { maxScore },
      description: `Ativar sistema de pontuação (nota máxima: ${maxScore})`,
    };
  },

  disableScoring: () => {
    return {
      type: "disable_scoring",
      payload: {},
      description: "Desativar sistema de pontuação",
    };
  },

  updateScoringConfig: (args) => {
    const [updates] = args as [Record<string, any>];
    return {
      type: "update_scoring_config",
      payload: { updates },
      description: "Atualizar configuração de pontuação",
    };
  },

  setScoringMaxScore: (args) => {
    const [maxScore] = args as [number];
    return {
      type: "set_scoring_max_score",
      payload: { maxScore },
      description: `Alterar nota máxima para ${maxScore}`,
    };
  },

  toggleAutoDistribute: () => {
    return {
      type: "toggle_auto_distribute",
      payload: {},
      description: "Alternar distribuição automática de pesos",
    };
  },

  // Seções
  setSectionWeight: (args) => {
    const [sectionId, percentage] = args as [string, number];
    return {
      type: "set_section_weight",
      payload: { sectionId, percentage },
      description: `Definir peso da seção: ${percentage.toFixed(1)}%`,
    };
  },

  enableSectionWeight: (args) => {
    const [sectionId] = args as [string];
    return {
      type: "enable_section_weight",
      payload: { sectionId },
      description: "Ativar peso da seção",
    };
  },

  disableSectionWeight: (args) => {
    const [sectionId] = args as [string];
    return {
      type: "disable_section_weight",
      payload: { sectionId },
      description: "Desativar peso da seção",
    };
  },

  distributeWeightsEquallyBetweenSections: () => {
    return {
      type: "distribute_section_weights_equally",
      payload: {},
      description: "Distribuir pesos igualmente entre seções",
    };
  },

  normalizeSectionWeights: () => {
    return {
      type: "normalize_section_weights",
      payload: {},
      description: "Normalizar pesos das seções",
    };
  },

  // Questões
  setQuestionWeight: (args) => {
    const [sectionId, questionId, percentage] = args as [
      string,
      string,
      number,
    ];
    return {
      type: "set_question_weight",
      payload: { sectionId, questionId, percentage },
      description: `Definir peso da questão: ${percentage.toFixed(1)}%`,
    };
  },

  enableQuestionWeight: (args) => {
    const [sectionId, questionId] = args as [string, string];
    return {
      type: "enable_question_weight",
      payload: { sectionId, questionId },
      description: "Ativar peso da questão",
    };
  },

  disableQuestionWeight: (args) => {
    const [sectionId, questionId] = args as [string, string];
    return {
      type: "disable_question_weight",
      payload: { sectionId, questionId },
      description: "Desativar peso da questão",
    };
  },

  distributeSectionQuestionWeightsEqually: (args) => {
    const [sectionId] = args as [string];
    return {
      type: "distribute_question_weights_equally",
      payload: { sectionId },
      description: "Distribuir pesos igualmente entre questões",
    };
  },

  // Aplicação em lote pelo painel de gerenciamento centralizado de pesos
  bulkUpdateWeights: (args) => {
    const [sectionIds] = args as [string[]];
    return {
      type: "bulk_update_weights",
      payload: { itemIds: sectionIds },
      description: "Atualizar pesos do formulário",
    };
  },

  // Rubricas
  enableQuestionRubric: (args) => {
    const [sectionId, questionId] = args as [string, string];
    return {
      type: "enable_question_rubric",
      payload: { sectionId, questionId },
      description: "Ativar rubrica da questão",
    };
  },

  disableQuestionRubric: (args) => {
    const [sectionId, questionId] = args as [string, string];
    return {
      type: "disable_question_rubric",
      payload: { sectionId, questionId },
      description: "Desativar rubrica da questão",
    };
  },

  updateQuestionRubric: (args) => {
    const [sectionId, questionId] = args as [
      string,
      string,
      Record<string, any>,
    ];
    return {
      type: "update_question_rubric",
      payload: { sectionId, questionId },
      description: "Atualizar rubrica da questão",
    };
  },

  addRubricLevel: (args) => {
    const [sectionId, questionId] = args as [
      string,
      string,
      Record<string, any>,
    ];
    return {
      type: "add_rubric_level",
      payload: { sectionId, questionId },
      description: "Adicionar nível à rubrica",
    };
  },

  updateRubricLevel: (args) => {
    const [sectionId, questionId, levelId] = args as [
      string,
      string,
      string,
      Record<string, any>,
    ];
    return {
      type: "update_rubric_level",
      payload: { sectionId, questionId, levelId },
      description: "Atualizar nível da rubrica",
    };
  },

  removeRubricLevel: (args) => {
    const [sectionId, questionId, levelId] = args as [string, string, string];
    return {
      type: "remove_rubric_level",
      payload: { sectionId, questionId, levelId },
      description: "Remover nível da rubrica",
    };
  },

  reorderRubricLevels: (args) => {
    const [sectionId, questionId] = args as [string, string, string[]];
    return {
      type: "reorder_rubric_levels",
      payload: { sectionId, questionId },
      description: "Reordenar níveis da rubrica",
    };
  },
};

export const HISTORY_IGNORE_ACTIONS = new Set([
  "setLoading",
  "setSaving",
  "setLoadingRelated",
  "setFormNotFound",
  "setDirty",
  "setError",
  "selectItem",
  "selectSection",
  "selectQuestion",
  "selectTitleDescription",
  "selectImage",
  "selectVideo",
  "clearSelection",
  "setEditSelectionMode",
  "selectEditItem",
  "addToEditSelection",
  "removeFromEditSelection",
  "toggleEditSelection",
  "selectAllForEdit",
  "selectEditRange",
  "clearEditSelection",
  "setClipboard",
  "clearClipboard",
  "copyItemsToClipboard",
  "cutItemsToClipboard",
  "getSectionById",
  "getContentById",
  "getContentBySectionId",
  "isEditSelected",
  "getEditSelectedCount",
  "getEditSelectedItems",
  "canSelectMultipleForEdit",
  "getEditSelectionMode",
  "hasClipboardContent",
  "getClipboardOperation",
  "getClipboardItems",
  "getClipboardItemCount",
  "canPaste",
  "canPasteIntoSection",
  "canPasteAsNewSection",
  "isItemBeingCut",
  "getCutItemIds",
  "getTotalItemsCount",
  "getSectionsCount",
  "getSectionContentCount",
  "getTotalContentCount",
  "isFormEmpty",
  "isSectionEmpty",
  "validateForm",
  "validateSection",
  "validateQuestion",
  "getValidationErrors",
  "recordState",
  "undo",
  "redo",
  "canUndo",
  "canRedo",
  "getHistorySize",
  "clearHistory",
  "clearFuture",
  "startRecording",
  "stopRecording",
  "pauseRecording",
  "resumeRecording",
  "createCheckpoint",
  "restoreCheckpoint",
  "updateConfig",
  "initialize",
  "reset",
  "loadForm",
  "refetchForm",
  "saveChanges",
  "discardChanges",
  "enableAutoSave",
  "disableAutoSave",
  "getLastSavedAt",
  "setFormData",
  "setSections",
  "setSectionsFromRemote",
  "setRelatedEvent",
  "setRelatedProject",
  "loadRelatedData",
  "copy",
  "cut",
  "paste",
  "duplicate",
  "deleteSelected",
  "pasteSections",
  "pasteContents",
  "pasteSectionsAfter",
  "pasteSectionsBefore",
  "pasteAfterItem",
  "pasteBeforeItem",
  "removeClipboardSourceItems",
  "selectAll",
  "selectAllInSection",
  "deselectAll",
  "getSectionEndAction",
]);

/**
 * DEFINITIVO: Registra snapshot APÓS execução da ação
 * O snapshot representa o estado RESULTANTE da ação
 */
export function recordHistory(
  store: FormBuilderStore,
  actionName: string,
  args: unknown[],
  result: unknown,
): void {
  const historyConfig = HISTORY_ACTION_MAP[actionName];
  if (!historyConfig) {
    return;
  }

  if (!store.history || !store.history.isRecording || store.history.isPaused) {
    return;
  }

  if (typeof store.recordState !== "function") {
    console.warn(`[recordHistory:${actionName}] recordState não disponível`);
    return;
  }

  try {
    const historyAction = historyConfig(args, result);

    if (!historyAction) {
      return;
    }

    const toRecord = {
      ...historyAction,
      timestamp: Date.now(),
    } as FormBuilderHistoryAction;

    // Grava snapshot do estado APÓS a ação
    store.recordState(toRecord);

    triggerFormBuilderAutoSave(store, isStructuralActionType(toRecord.type));

  } catch (err) {
    console.error(`[recordHistory:${actionName}] erro:`, err);
  }
}

export function getTrackedActions(): string[] {
  return Object.keys(HISTORY_ACTION_MAP);
}

export function getIgnoredActions(): string[] {
  return Array.from(HISTORY_IGNORE_ACTIONS);
}

export function isActionTracked(actionName: string): boolean {
  return (
    actionName in HISTORY_ACTION_MAP && !HISTORY_IGNORE_ACTIONS.has(actionName)
  );
}
