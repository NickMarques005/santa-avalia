import { nanoid } from "nanoid";
import type { StateCreator } from "zustand";
import type { FormBuilderStore, ContentActions } from "../types";
import type { FormSection } from "@/features/form/types/form.types";
import type {
  FormContent,
  FormQuestion,
  FormTitleDescription,
  FormImage,
  FormVideo,
} from "@/features/form/types/form-content.types";
import {
  LinearScaleConfig,
  RatingScaleConfig,
  QuestionFileConfig,
  ChoiceOptionItem,
  FormQuestionType,
} from "@/features/form/types/form-question-config.types";
import { recordHistory } from "../middlewares/history.middleware";
import { pruneDanglingLogicInStore } from "../helpers/logic-prune.helpers";
import { syncFormToYDoc } from "../middlewares/yjsSync.middleware";
import { syncFormDataWithSections, updateStateWithSections, structuralDirtyFlags } from "../helpers/form-sync.helpers";
import { insertAfterItem, insertAtOrder, reorderContent } from "../helpers/form-content-order.helpers";
import { getDefaultQuestionsRequiredCache } from "../helpers/formGlobalSettingsCache.helpers";
import { reconcileScoringInStore } from "../helpers/scoring-reconcile.helpers";
import { getQuestionScoringType } from "@/shared/lib/scoring/compability";

// Templates de criação por tipo
const createQuestionTemplate = (
  questionType: FormQuestionType,
  order: number
): FormQuestion => {
  const baseQuestion: FormQuestion = {
    id: nanoid(),
    type: "question",
    questionType,
    question: "Pergunta sem título",
    isRequired: getDefaultQuestionsRequiredCache(),
    order,
    activeFeatures: [],
  };

  switch (questionType) {
    case "multiple_choice":
    case "checkboxes":
    case "dropdown":
      return {
        ...baseQuestion,
        options: [
          { id: nanoid(), label: "Opção 1" },
          { id: nanoid(), label: "Opção 2" },
          { id: nanoid(), label: "Opção 3" },
        ] as ChoiceOptionItem[],
      };

    case "linear_scale": {
      const scaleConfig: LinearScaleConfig = {
        min: 0,
        max: 10,
        step: 1,
        minLabel: "Mínimo",
        maxLabel: "Máximo",
      };
      return {
        ...baseQuestion,
        scale: scaleConfig,
      };
    }

    case "rating": {
      const ratingConfig: RatingScaleConfig = {
        max: 5,
        icon: "star",
      };
      return {
        ...baseQuestion,
        scale: ratingConfig,
      };
    }

    case "multiple_choice_grid":
    case "checkbox_grid":
      return {
        ...baseQuestion,
        grid: {
          rows: ["Linha 1", "Linha 2"],
          cols: ["Coluna 1", "Coluna 2", "Coluna 3"],
        },
      };

    case "file_upload": {
      const fileConfig: QuestionFileConfig = {
        maxFiles: 1,
        allowedTypes: ["image/*", "application/pdf"],
        maxSizeMB: 5,
      };
      return {
        ...baseQuestion,
        fileConfig,
      };
    }

    default:
      return baseQuestion;
  }
};

const createTitleDescriptionTemplate = (
  order: number
): FormTitleDescription => ({
  id: nanoid(),
  type: "title-description",
  title: "Título",
  description: "",
  order,
  activeFeatures: [],
});

const createImageTemplate = (order: number): FormImage => ({
  id: nanoid(),
  type: "image",
  title: "",
  description: "",
  order,
  activeFeatures: [],
});

const createVideoTemplate = (order: number): FormVideo => ({
  id: nanoid(),
  type: "video",
  title: "",
  description: "",
  order,
  activeFeatures: [],
});

// Transformação de tipos de questão
const transformQuestionToType = (
  currentQuestion: FormQuestion,
  newType: FormQuestionType
): FormQuestion => {
  const template = createQuestionTemplate(newType, currentQuestion.order);

  const persistentFeatures = (currentQuestion.activeFeatures || []).filter(
    (feature) => feature === "description"
  );

  const baseTransformed: FormQuestion = {
    ...template,
    id: currentQuestion.id,
    question: currentQuestion.question,
    isRequired: currentQuestion.isRequired,
    order: currentQuestion.order,
    hasInlineImage: currentQuestion.hasInlineImage,
    inlineImage: currentQuestion.inlineImage,
    activeFeatures: [...persistentFeatures, ...(template.activeFeatures || [])],
    description: currentQuestion.description,
    // Mesma família de pontuação (auto↔auto, manual↔manual): segue pontuada com o mesmo peso. Fora disso o peso sai e o
    // reequilíbrio (reconcileScoringInStore) devolve a parte dela às outras perguntas da seção.
    ...(currentQuestion.weight?.enabled &&
    getQuestionScoringType(newType) !== "none" &&
    getQuestionScoringType(newType) === getQuestionScoringType(currentQuestion.questionType)
      ? {
          weight: { ...currentQuestion.weight, scoringType: getQuestionScoringType(newType) },
          rubric: currentQuestion.rubric,
        }
      : {}),
  };

  const optionBasedTypes: FormQuestionType[] = [
    "multiple_choice",
    "checkboxes",
    "dropdown",
  ];
  const scaleBasedTypes: FormQuestionType[] = ["linear_scale", "rating"];
  const gridBasedTypes: FormQuestionType[] = [
    "multiple_choice_grid",
    "checkbox_grid",
  ];

  const currentIsOptionBased = optionBasedTypes.includes(
    currentQuestion.questionType
  );
  const newIsOptionBased = optionBasedTypes.includes(newType);
  const currentIsScaleBased = scaleBasedTypes.includes(
    currentQuestion.questionType
  );
  const newIsScaleBased = scaleBasedTypes.includes(newType);
  const currentIsGridBased = gridBasedTypes.includes(
    currentQuestion.questionType
  );
  const newIsGridBased = gridBasedTypes.includes(newType);

  if (
    currentIsOptionBased &&
    newIsOptionBased &&
    "options" in currentQuestion
  ) {
    return { ...baseTransformed, options: currentQuestion.options };
  }

  if (currentIsScaleBased && newIsScaleBased && "scale" in currentQuestion) {
    return { ...baseTransformed, scale: currentQuestion.scale };
  }

  if (currentIsGridBased && newIsGridBased && "grid" in currentQuestion) {
    return { ...baseTransformed, grid: currentQuestion.grid, gridWeights: baseTransformed.weight ? currentQuestion.gridWeights : undefined };
  }

  if (currentIsOptionBased && newIsGridBased && "options" in currentQuestion) {
    const labels = currentQuestion.options?.map((opt) => opt.label);
    if (labels) {
      return {
        ...baseTransformed,
        grid: {
          rows: labels.slice(0, Math.ceil(labels.length / 2)),
          cols: labels.slice(Math.ceil(labels.length / 2)),
        },
      };
    }
  }

  if (currentIsGridBased && newIsOptionBased && "grid" in currentQuestion) {
    if (currentQuestion.grid) {
      return {
        ...baseTransformed,
        options: currentQuestion.grid.rows.map((row: string) => ({
          id: nanoid(),
          label: row,
        })),
      };
    }
  }

  return baseTransformed;
};

export const createContentSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  ContentActions
> = (set, get) => ({
  // Operações - Content Questions

  addQuestion: function (sectionId, questionType, order) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return "";


    // Define a ordem: se order fornecido, usa ele; senão, adiciona no final
    const newOrder = order ?? section.content.length;
    
    const newQuestion = createQuestionTemplate(questionType, newOrder);

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? { ...s, content: insertAtOrder(s.content, newQuestion) }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem: {
            id: newQuestion.id,
            type: "question",
            sectionId,
          },
        },
      };
    });

    syncFormToYDoc(get(), "addQuestion", [sectionId, questionType, order], newQuestion.id);
    // Registra no histórico DEPOIS da execução
    recordHistory(
      get(),
      "addQuestion",
      [sectionId, questionType, order],
      newQuestion.id
    );

    return newQuestion.id;
  },

  addQuestionAfter: function (sectionId, afterItemId, questionType) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return "";

    const afterItem = section.content.find((c) => c.id === afterItemId);
    if (!afterItem) {
      return get().addQuestion(sectionId, questionType);
    }

    const newQuestion = createQuestionTemplate(
      questionType,
      afterItem.order + 1
    );
    const updatedContent = insertAfterItem(
      section.content,
      afterItemId,
      newQuestion
    );

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId ? { ...s, content: updatedContent } : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem: {
            id: newQuestion.id,
            type: "question",
            sectionId,
          },
        },
      };
    });

    syncFormToYDoc(
      get(),
      "addQuestionAfter",
      [sectionId, afterItemId, questionType],
      newQuestion.id
    );
    // Registra no histórico
    recordHistory(
      get(),
      "addQuestionAfter",
      [sectionId, afterItemId, questionType],
      newQuestion.id
    );

    return newQuestion.id;
  },

  addQuestionToSectionEnd: function (sectionId, questionType) {
    const result = get().addQuestion(sectionId, questionType);

    // addQuestion() já sincronizou o Y.Doc — nenhuma chamada extra aqui.
    // Registra no histórico
    recordHistory(
      get(),
      "addQuestionToSectionEnd",
      [sectionId, questionType],
      result
    );

    return result;
  },

  updateQuestion: function (sectionId, questionId, updates) {
    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              content: s.content.map((c) =>
                c.id === questionId && c.type === "question"
                  ? { ...c, ...updates }
                  : c
              ),
            }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    syncFormToYDoc(get(), "updateQuestion", [sectionId, questionId, updates], undefined);
    // Apagar uma opção deixa solta a condição que a usava
    if (updates.options || updates.optionsConfig || updates.questionType) pruneDanglingLogicInStore(set, get);
    // Registra no histórico
    recordHistory(
      get(),
      "updateQuestion",
      [sectionId, questionId, updates],
      undefined
    );
  },

  changeQuestionType: function (sectionId, questionId, newType) {
    const scoringBefore = get().sections.sections;
    const section = get().sections.sections.find((s) => s.id === sectionId);
    const currentContent = section?.content.find((c) => c.id === questionId);

    if (!section || !currentContent || currentContent.type !== "question")
      return;

    const currentQuestion = currentContent as FormQuestion;
    if (currentQuestion.questionType === newType) return;

    const transformedQuestion = transformQuestionToType(
      currentQuestion,
      newType
    );

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              content: s.content.map((c) =>
                c.id === questionId ? transformedQuestion : c
              ),
            }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    // Trocar o tipo da origem pode deixar o operador/valor de uma condição sem sentido
    pruneDanglingLogicInStore(set, get);
    syncFormToYDoc(get(), "changeQuestionType", [sectionId, questionId, newType], undefined);
    reconcileScoringInStore(set, get, scoringBefore);
    // Registra no histórico
    recordHistory(
      get(),
      "changeQuestionType",
      [sectionId, questionId, newType],
      undefined
    );
  },

  toggleQuestionRequired: function (sectionId, questionId) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    const content = section?.content.find((c) => c.id === questionId);

    if (!section || !content || content.type !== "question") return;

    const question = content as FormQuestion;

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              content: s.content.map((c) =>
                c.id === questionId && c.type === "question"
                  ? { ...c, isRequired: !question.isRequired }
                  : c
              ),
            }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    syncFormToYDoc(get(), "toggleQuestionRequired", [sectionId, questionId], undefined);
    // Registra no histórico
    recordHistory(
      get(),
      "toggleQuestionRequired",
      [sectionId, questionId],
      undefined
    );
  },

  // Operações de Title/Description

  addTitleDescription: function (sectionId, order) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return "";

    const newOrder = order ?? section.content.length;
    const newItem = createTitleDescriptionTemplate(newOrder);

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? { ...s, content: insertAtOrder(s.content, newItem) }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem: {
            id: newItem.id,
            type: "title-description",
            sectionId,
          },
        },
      };
    });

    syncFormToYDoc(get(), "addTitleDescription", [sectionId, order], newItem.id);
    // Registra no histórico
    recordHistory(get(), "addTitleDescription", [sectionId, order], newItem.id);

    return newItem.id;
  },

  addTitleDescriptionAfter: function (sectionId, afterItemId) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return "";

    const afterItem = section.content.find((c) => c.id === afterItemId);
    if (!afterItem) {
      return get().addTitleDescription(sectionId);
    }

    const newItem = createTitleDescriptionTemplate(afterItem.order + 1);
    const updatedContent = insertAfterItem(
      section.content,
      afterItemId,
      newItem
    );

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId ? { ...s, content: updatedContent } : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem: {
            id: newItem.id,
            type: "title-description",
            sectionId,
          },
        },
      };
    });

    syncFormToYDoc(get(), "addTitleDescriptionAfter", [sectionId, afterItemId], newItem.id);
    // Registra no histórico
    recordHistory(
      get(),
      "addTitleDescriptionAfter",
      [sectionId, afterItemId],
      newItem.id
    );

    return newItem.id;
  },

  updateTitleDescription: function (sectionId, itemId, updates) {
    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              content: s.content.map((c) =>
                c.id === itemId && c.type === "title-description"
                  ? { ...c, ...updates }
                  : c
              ),
            }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    syncFormToYDoc(get(), "updateTitleDescription", [sectionId, itemId, updates], undefined);
    // Registra no histórico
    recordHistory(
      get(),
      "updateTitleDescription",
      [sectionId, itemId, updates],
      undefined
    );
  },

  // Operações de Content Image

  addImage: function (sectionId, order) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return "";

    const newOrder = order ?? section.content.length;
    const newItem = createImageTemplate(newOrder);

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? { ...s, content: insertAtOrder(s.content, newItem) }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem: {
            id: newItem.id,
            type: "image",
            sectionId,
          },
        },
      };
    });

    syncFormToYDoc(get(), "addImage", [sectionId, order], newItem.id);
    // Registra no histórico
    recordHistory(get(), "addImage", [sectionId, order], newItem.id);

    return newItem.id;
  },

  addImageAfter: function (sectionId, afterItemId) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return "";

    const afterItem = section.content.find((c) => c.id === afterItemId);
    if (!afterItem) {
      return get().addImage(sectionId);
    }

    const newItem = createImageTemplate(afterItem.order + 1);
    const updatedContent = insertAfterItem(
      section.content,
      afterItemId,
      newItem
    );

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId ? { ...s, content: updatedContent } : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem: {
            id: newItem.id,
            type: "image",
            sectionId,
          },
        },
      };
    });

    syncFormToYDoc(get(), "addImageAfter", [sectionId, afterItemId], newItem.id);
    // Registra no histórico
    recordHistory(get(), "addImageAfter", [sectionId, afterItemId], newItem.id);

    return newItem.id;
  },

  updateImage: function (sectionId, itemId, updates) {
    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              content: s.content.map((c) =>
                c.id === itemId && c.type === "image" ? { ...c, ...updates } : c
              ),
            }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    syncFormToYDoc(get(), "updateImage", [sectionId, itemId, updates], undefined);
    // Registra no histórico
    recordHistory(
      get(),
      "updateImage",
      [sectionId, itemId, updates],
      undefined
    );
  },

  // Operações de Content Video

  addVideo: function (sectionId, order) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return "";

    const newOrder = order ?? section.content.length;
    const newItem = createVideoTemplate(newOrder);

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? { ...s, content: insertAtOrder(s.content, newItem) }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem: {
            id: newItem.id,
            type: "video",
            sectionId,
          },
        },
      };
    });

    syncFormToYDoc(get(), "addVideo", [sectionId, order], newItem.id);
    recordHistory(get(), "addVideo", [sectionId, order], newItem.id);

    return newItem.id;
  },

  addVideoAfter: function (sectionId, afterItemId) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return "";

    const afterItem = section.content.find((c) => c.id === afterItemId);
    if (!afterItem) {
      return get().addVideo(sectionId);
    }

    const newItem = createVideoTemplate(afterItem.order + 1);
    const updatedContent = insertAfterItem(
      section.content,
      afterItemId,
      newItem
    );

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId ? { ...s, content: updatedContent } : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem: {
            id: newItem.id,
            type: "video",
            sectionId,
          },
        },
      };
    });

    syncFormToYDoc(get(), "addVideoAfter", [sectionId, afterItemId], newItem.id);
    recordHistory(get(), "addVideoAfter", [sectionId, afterItemId], newItem.id);

    return newItem.id;
  },

  updateVideo: function (sectionId, itemId, updates) {
    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              content: s.content.map((c) =>
                c.id === itemId && c.type === "video" ? { ...c, ...updates } : c
              ),
            }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    syncFormToYDoc(get(), "updateVideo", [sectionId, itemId, updates], undefined);
    recordHistory(get(), "updateVideo", [sectionId, itemId, updates], undefined);
  },

  // Operações Genéricas

  removeContent: function (sectionId, itemId) {
    const scoringBefore = get().sections.sections;
    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              content: reorderContent(s.content.filter((c) => c.id !== itemId)),
            }
          : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem:
            state.ui.selectedItem?.id === itemId ? null : state.ui.selectedItem,
        },
      };
    });

    pruneDanglingLogicInStore(set, get);
    syncFormToYDoc(get(), "removeContent", [sectionId, itemId], undefined);
    reconcileScoringInStore(set, get, scoringBefore);
    // Registra no histórico
    recordHistory(get(), "removeContent", [sectionId, itemId], undefined);
  },

  removeMultipleContents: function (
    sectionId,
    itemIds,
    recordToHistory = true
  ) {
    const scoringBefore = get().sections.sections;
    if (itemIds.length === 0) return;

    const state = get();
    const section = state.sections.sections.find((s) => s.id === sectionId);
    if (!section) return;

    const updatedContent = section.content.filter(
      (c) => !itemIds.includes(c.id)
    );

    // Reordena após remoção
    const reorderedContent = updatedContent.map((item, index) => ({
      ...item,
      order: index,
    }));

    // Verifica se algum item removido estava selecionado
    const selectedId = state.ui.selectedItem?.id;
    const shouldClearSelection = selectedId && itemIds.includes(selectedId);

    set((s) => {
      const updatedSections = s.sections.sections.map((sec) =>
        sec.id === sectionId ? { ...sec, content: reorderedContent } : sec
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(s.formData, updatedSections),
        ui: {
          ...s.ui,
          ...structuralDirtyFlags(s),
          selectedItem: shouldClearSelection ? null : s.ui.selectedItem,
        },
      };
    });

    pruneDanglingLogicInStore(set, get);
    syncFormToYDoc(get(), "removeMultipleContents", [sectionId, itemIds], undefined);
    reconcileScoringInStore(set, get, scoringBefore);
    if (recordToHistory) {
      recordHistory(
        get(),
        "removeMultipleContents",
        [sectionId, itemIds],
        undefined
      );
    }
  },

  addContent: function (
    sectionId,
    content,
    afterItemId,
    recordToHistory = true
  ) {
    const scoringBefore = get().sections.sections;
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) {
      console.warn(`Seção não encontrada: ${sectionId}`);
      return null;
    }

    const newContent: FormContent = {
      ...content,
      id: nanoid(),
    };

    let updatedContent: FormContent[];

    if (afterItemId) {
      const afterItem = section.content.find((c) => c.id === afterItemId);
      if (afterItem) {
        newContent.order = afterItem.order + 1;
        updatedContent = insertAfterItem(
          section.content,
          afterItemId,
          newContent
        );
      } else {
        newContent.order = section.content.length;
        updatedContent = reorderContent([...section.content, newContent]);
      }
    } else {
      newContent.order = section.content.length;
      updatedContent = reorderContent([...section.content, newContent]);
    }

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId ? { ...s, content: updatedContent } : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    syncFormToYDoc(get(), "addContent", [sectionId, content, afterItemId], newContent.id);
    reconcileScoringInStore(set, get, scoringBefore);
    // Registra no histórico
    if (recordToHistory) {
      recordHistory(
        get(),
        "addContent",
        [sectionId, content, afterItemId],
        newContent.id
      );
    }

    return newContent.id;
  },

  addMultipleContent: function (
    sectionId,
    contents,
    afterItemId,
    recordToHistory = true
  ) {
    const scoringBefore = get().sections.sections;
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) {
      console.warn(`Seção não encontrada: ${sectionId}`);
      return [];
    }

    if (contents.length === 0) {
      return [];
    }

    const newContents: FormContent[] = contents.map((content) => ({
      ...content,
      id: nanoid(),
    }));

    let updatedContent: FormContent[];

    if (afterItemId) {
      const afterIndex = section.content.findIndex((c) => c.id === afterItemId);
      if (afterIndex !== -1) {
        updatedContent = [
          ...section.content.slice(0, afterIndex + 1),
          ...newContents,
          ...section.content.slice(afterIndex + 1),
        ];
      } else {
        updatedContent = [...section.content, ...newContents];
      }
    } else {
      updatedContent = [...section.content, ...newContents];
    }

    updatedContent = reorderContent(updatedContent);

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId ? { ...s, content: updatedContent } : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    const contentIds = newContents.map((c) => c.id);

    syncFormToYDoc(get(), "addMultipleContent", [sectionId, contents, afterItemId], contentIds);
    reconcileScoringInStore(set, get, scoringBefore);
    // Registra no histórico
    if (recordToHistory) {
      recordHistory(
        get(),
        "addMultipleContent",
        [sectionId, contents, afterItemId],
        contentIds
      );
    }

    return contentIds;
  },

  duplicateContent: function (sectionId, itemId) {
    const scoringBefore = get().sections.sections;
    const section = get().sections.sections.find((s) => s.id === sectionId);
    const item = section?.content.find((c) => c.id === itemId);
    if (!section || !item) return "";

    const duplicated: FormContent = {
      ...item,
      id: nanoid(),
      order: item.order + 1,
    } as FormContent;

    if (duplicated.type === "question") {
      (duplicated as FormQuestion).question = `${
        (item as FormQuestion).question
      } (cópia)`;
    } else if (duplicated.type === "title-description") {
      (duplicated as FormTitleDescription).title = `${
        (item as FormTitleDescription).title
      } (cópia)`;
    }

    const updatedContent = insertAfterItem(section.content, itemId, duplicated);

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId ? { ...s, content: updatedContent } : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
          selectedItem: {
            id: duplicated.id,
            type: duplicated.type,
            sectionId,
          },
        },
      };
    });

    syncFormToYDoc(get(), "duplicateContent", [sectionId, itemId], duplicated.id);
    reconcileScoringInStore(set, get, scoringBefore);
    // Registra no histórico
    recordHistory(
      get(),
      "duplicateContent",
      [sectionId, itemId],
      duplicated.id
    );

    return duplicated.id;
  },

  duplicateMultipleContents: function (
    sectionId,
    itemIds,
    recordToHistory = true
  ) {
    const scoringBefore = get().sections.sections;
    if (itemIds.length === 0) return [];

    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return [];

    // Ordena os IDs pela ordem dos items no array
    const sortedItemIds = itemIds.sort((a, b) => {
      const indexA = section.content.findIndex((c) => c.id === a);
      const indexB = section.content.findIndex((c) => c.id === b);
      return indexA - indexB;
    });

    // Encontra o último item selecionado
    const lastSelectedId = sortedItemIds[sortedItemIds.length - 1];
    const lastSelectedIndex = section.content.findIndex(
      (c) => c.id === lastSelectedId
    );

    if (lastSelectedIndex === -1) return [];

    // Cria todos os itens duplicados
    const duplicatedItems: FormContent[] = [];

    for (const itemId of sortedItemIds) {
      const item = section.content.find((c) => c.id === itemId);
      if (item) {
        const duplicated: FormContent = {
          ...item,
          id: nanoid(),
          order: item.order,
        } as FormContent;

        // Adiciona "(cópia)" ao título/questão
        if (duplicated.type === "question") {
          (duplicated as FormQuestion).question = `${
            (item as FormQuestion).question
          } (cópia)`;
        } else if (duplicated.type === "title-description") {
          (duplicated as FormTitleDescription).title = `${
            (item as FormTitleDescription).title
          } (cópia)`;
        }

        duplicatedItems.push(duplicated);
      }
    }

    if (duplicatedItems.length === 0) return [];

    // Insere todos os itens duplicados após o último selecionado
    const updatedContent = [
      ...section.content.slice(0, lastSelectedIndex + 1),
      ...duplicatedItems,
      ...section.content.slice(lastSelectedIndex + 1),
    ].map((content, index) => ({ ...content, order: index }));

    // Executa ação
    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId ? { ...s, content: updatedContent } : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    const newIds = duplicatedItems.map((item) => item.id);

    syncFormToYDoc(get(), "duplicateMultipleContents", [sectionId, itemIds], newIds);
    reconcileScoringInStore(set, get, scoringBefore);
    // Registra no histórico somente se recordToHistory for true
    if (recordToHistory) {
      recordHistory(
        get(),
        "duplicateMultipleContents",
        [sectionId, itemIds],
        newIds
      );
    }

    return newIds;
  },

  reorderContent: function (sectionId, itemIds) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return;

    const reordered = itemIds
      .map((id) => section.content.find((c) => c.id === id))
      .filter((item): item is FormContent => item !== undefined)
      .map((item, index) => ({ ...item, order: index }));

    set((state) => {
      const updatedSections = state.sections.sections.map((s) =>
        s.id === sectionId ? { ...s, content: reordered } : s
      );

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });

    syncFormToYDoc(get(), "reorderContent", [sectionId, itemIds], undefined);
    // Registra no histórico
    recordHistory(get(), "reorderContent", [sectionId, itemIds], undefined);
  },

  moveContent: function (sectionId, itemId, newIndex) {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) {
      console.warn(`Seção com ID "${sectionId}" não encontrada`);
      return;
    }

    const item = section.content.find((c) => c.id === itemId);
    if (!item) {
      console.warn(
        `Item com ID "${itemId}" não encontrado na seção ${sectionId}`
      );
      return;
    }

    const currentIndex = section.content.indexOf(item);

    if (newIndex < 0 || newIndex >= section.content.length) {
      console.warn(
        `Índice inválido: ${newIndex} (tamanho: ${section.content.length})`
      );
      return;
    }

    if (currentIndex === newIndex) {
      return;
    }

    // Remove da posição atual e insere na nova
    const contentWithoutItem = section.content.filter((c) => c.id !== itemId);

    const reordered = [
      ...contentWithoutItem.slice(0, newIndex),
      item,
      ...contentWithoutItem.slice(newIndex),
    ].map((content, index) => ({ ...content, order: index }));

    // Usa updateStateWithSections para sincronizar tudo
    const updatedSections = get().sections.sections.map((s) =>
      s.id === sectionId ? { ...s, content: reordered } : s
    );

    set((state) => updateStateWithSections(state, updatedSections));

    get().clearEditSelection();

    syncFormToYDoc(get(), "moveContent", [sectionId, itemId, newIndex], undefined);
    // Registra no histórico
    recordHistory(
      get(),
      "moveContent",
      [sectionId, itemId, newIndex],
      undefined
    );
  },

  moveContentToSection: function (
  itemId: string,
  targetSectionId: string,
  targetIndex?: number
) {
    const scoringBefore = get().sections.sections;
  const { sections } = get().sections;

  // Encontra a seção de origem do item
  let sourceSection: FormSection | undefined;
  let itemToMove: FormContent | undefined;

  for (const section of sections) {
    const item = section.content.find((c) => c.id === itemId);
    if (item) {
      sourceSection = section;
      itemToMove = item;
      break;
    }
  }

  if (!sourceSection || !itemToMove) {
    console.warn(`Item não encontrado: ${itemId}`);
    return;
  }

  // Verifica se a seção de destino existe
  const targetSection = sections.find((s) => s.id === targetSectionId);
  if (!targetSection) {
    console.warn(`Seção de destino não encontrada: ${targetSectionId}`);
    return;
  }

  // Se é a mesma seção, apenas reordena usando moveContent
  if (sourceSection.id === targetSectionId) {
    const finalIndex = targetIndex ?? targetSection.content.length - 1;
    get().moveContent(targetSectionId, itemId, finalIndex);
    return;
  }

  // Remove o item da seção de origem
  const updatedSourceContent = sourceSection.content
    .filter((c) => c.id !== itemId)
    .map((content, index) => ({ ...content, order: index }));

  // Define o índice de inserção na seção de destino
  const insertIndex = targetIndex ?? targetSection.content.length;

  // Insere o item na seção de destino no índice especificado
  const contentWithoutInsert = [...targetSection.content];
  const updatedTargetContent = [
    ...contentWithoutInsert.slice(0, insertIndex),
    { ...itemToMove, order: insertIndex },
    ...contentWithoutInsert.slice(insertIndex),
  ].map((content, index) => ({ ...content, order: index }));

  // Atualiza as seções
  const updatedSections = sections.map((s) => {
    if (s.id === sourceSection!.id) {
      return { ...s, content: updatedSourceContent };
    }
    if (s.id === targetSectionId) {
      return { ...s, content: updatedTargetContent };
    }
    return s;
  });

  set((state) => updateStateWithSections(state, updatedSections, {
    ui: {
      ...state.ui,
      ...structuralDirtyFlags(state),
      selectedItem: {
        id: itemId,
        type: itemToMove!.type,
        sectionId: targetSectionId,
      },
    },
  }));

  get().clearEditSelection();

  syncFormToYDoc(get(), "moveContentToSection", [itemId, targetSectionId, targetIndex], undefined);
  reconcileScoringInStore(set, get, scoringBefore);
  // Registra no histórico
  recordHistory(
    get(),
    "moveContentToSection",
    [itemId, targetSectionId, targetIndex],
    undefined
  );
},

  moveMultipleContentsToSection: function (
    itemIds: string[],
    targetSectionId: string
  ) {
    const scoringBefore = get().sections.sections;
    const { sections } = get().sections;

    const targetSection = sections.find((s) => s.id === targetSectionId);
    if (!targetSection) {
      console.warn(`Seção de destino não encontrada: ${targetSectionId}`);
      return;
    }

    // Coleta todos os itens a serem movidos com suas informações
    const itemsToMove: Array<{
      item: FormContent;
      sourceSection: FormSection;
    }> = [];

    itemIds.forEach((itemId) => {
      for (const section of sections) {
        const item = section.content.find((c) => c.id === itemId);
        if (item) {
          itemsToMove.push({ item, sourceSection: section });
          break;
        }
      }
    });

    if (itemsToMove.length === 0) {
      console.warn("Nenhum item válido para mover");
      return;
    }

    set((state) => {
      let updatedSections = [...state.sections.sections];

      // Remove itens das seções de origem
      itemsToMove.forEach(({ item, sourceSection }) => {
        updatedSections = updatedSections.map((s) => {
          if (s.id === sourceSection.id) {
            return {
              ...s,
              content: reorderContent(
                s.content.filter((c) => c.id !== item.id)
              ),
            };
          }
          return s;
        });
      });

      // Adiciona itens na seção de destino
      const targetSectionData = updatedSections.find(
        (s) => s.id === targetSectionId
      );
      if (targetSectionData) {
        const newItems = itemsToMove.map(({ item }) => ({ ...item }));
        const updatedContent = [...targetSectionData.content, ...newItems];

        updatedSections = updatedSections.map((s) => {
          if (s.id === targetSectionId) {
            return { ...s, content: reorderContent(updatedContent) };
          }
          return s;
        });
      }

      return {
        sections: {
          sections: updatedSections,
        },
        formData: syncFormDataWithSections(state.formData, updatedSections),
        ui: {
          ...state.ui,
          ...structuralDirtyFlags(state),
        },
      };
    });


    get().clearEditSelection();

    syncFormToYDoc(get(), "moveMultipleContentsToSection", [itemIds, targetSectionId], undefined);
    reconcileScoringInStore(set, get, scoringBefore);
    // Registra no histórico
    recordHistory(
      get(),
      "moveMultipleContentsToSection",
      [itemIds, targetSectionId],
      undefined
    );
  },

  // Queries - Sem histórico

  getContentById: (sectionId, itemId) => {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    return section?.content.find((c) => c.id === itemId);
  },

  getContentBySectionId: (sectionId) => {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    return section?.content ?? [];
  },
});

// Reset do slice
export const resetContentSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  // Content está nas sections, então não há estado separado para resetar
  // O reset acontece via resetSectionsSlice
};
