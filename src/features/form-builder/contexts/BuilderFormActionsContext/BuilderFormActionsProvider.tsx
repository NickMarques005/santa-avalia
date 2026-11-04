import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import type { InlineImageData } from "@/shared/types/image/inline-image.types";
import { BuilderFormActionsContext } from "./BuilderFormActionsContext";
import { BuilderFormActionContextValue, BuilderFormActionProviderProps } from "./types";
import {
  FormQuestionType,
  QuestionValidationConfig,
} from "@/features/form/types/form-question-config.types";
import { FormQuestion } from "@/features/form/types/form-content.types";
import { BuilderItemType } from "@/features/form-builder/types/form-builder-selection.types";
import { FormSection, SectionEndAction, SectionFlow } from "@/features/form/types/form.types";
import { infoToastService } from "@/resources/toast/infoToastService";

const BuilderFormActionProvider: React.FC<BuilderFormActionProviderProps> = ({ children }) => {
  // Store selectors
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const selectedItem = useFormBuilderStore((s) => s.ui.selectedItem);
  const editSelectedItems = useFormBuilderStore((s) => s.editSelection.selectedItems);

  // Store actions - Questions
  const storeAddQuestion = useFormBuilderStore((s) => s.addQuestion);
  const storeAddQuestionAfter = useFormBuilderStore((s) => s.addQuestionAfter);
  const storeAddQuestionToSectionEnd = useFormBuilderStore((s) => s.addQuestionToSectionEnd);
  const storeUpdateQuestion = useFormBuilderStore((s) => s.updateQuestion);
  const storeChangeQuestionType = useFormBuilderStore((s) => s.changeQuestionType);
  const storeToggleQuestionRequired = useFormBuilderStore((s) => s.toggleQuestionRequired);

  // Store actions - Title/Description
  const storeAddTitleDescription = useFormBuilderStore((s) => s.addTitleDescription);
  const storeAddTitleDescriptionAfter = useFormBuilderStore((s) => s.addTitleDescriptionAfter);

  // Store actions - Image
  const storeAddImage = useFormBuilderStore((s) => s.addImage);
  const storeAddImageAfter = useFormBuilderStore((s) => s.addImageAfter);
  const storeAddVideo = useFormBuilderStore((s) => s.addVideo);
  const storeAddVideoAfter = useFormBuilderStore((s) => s.addVideoAfter);

  // Store actions - Section
  const storeAddSection = useFormBuilderStore((s) => s.addSection);
  const storeAddSectionAfter = useFormBuilderStore((s) => s.addSectionAfter);
  const storeDuplicateSection = useFormBuilderStore((s) => s.duplicateSection);
  const storeRemoveSection = useFormBuilderStore((s) => s.removeSection);
  const storeSetSections = useFormBuilderStore((s) => s.setSections);

  // Store actions - Section EndAction
  const storeUpdateSectionEndAction = useFormBuilderStore((s) => s.updateSectionEndAction);
  const storeUpdateSectionFlow = useFormBuilderStore((s) => s.updateSectionFlow);
  const storeGetSectionEndAction = useFormBuilderStore((s) => s.getSectionEndAction);

  // Store actions - Generic
  const storeDuplicateContent = useFormBuilderStore((s) => s.duplicateContent);
  const storeRemoveContent = useFormBuilderStore((s) => s.removeContent);
  const storeDuplicateSelected = useFormBuilderStore((s) => s.duplicate);
  const storeDeleteSelected = useFormBuilderStore((s) => s.deleteSelected);

  // AÇÕES DE QUESTÕES

  /**
   * Adiciona uma questão baseada no contexto atual
   * - Se há item selecionado de conteúdo: adiciona após ele
   * - Se há seção selecionada: adiciona no final dela
   * - Senão: adiciona na primeira seção disponível
   */
  const addNewQuestion = useCallback(
    (questionType: FormQuestionType = "short_text") => {
      if (!selectedItem) {
        const firstSection = sections[0];
        if (firstSection) {
          storeAddQuestionToSectionEnd(firstSection.id, questionType);
        }
        return;
      }

      if (selectedItem.type === "section") {
        storeAddQuestionToSectionEnd(selectedItem.id, questionType);
      } else if (selectedItem.sectionId) {
        storeAddQuestionAfter(selectedItem.sectionId, selectedItem.id, questionType);
      }
    },
    [selectedItem, sections, storeAddQuestionToSectionEnd, storeAddQuestionAfter]
  );

  const addQuestionToSection = useCallback(
    (sectionId: string, questionType: FormQuestionType) => {
      storeAddQuestion(sectionId, questionType);
    },
    [storeAddQuestion]
  );

  const addQuestionAfter = useCallback(
    (sectionId: string, afterContentId: string, questionType: FormQuestionType) => {
      storeAddQuestionAfter(sectionId, afterContentId, questionType);
    },
    [storeAddQuestionAfter]
  );

  const addQuestionToSectionEnd = useCallback(
    (sectionId: string, questionType: FormQuestionType) => {
      storeAddQuestionToSectionEnd(sectionId, questionType);
    },
    [storeAddQuestionToSectionEnd]
  );

  const updateQuestion = useCallback(
    (sectionId: string, questionId: string, updates: Partial<FormQuestion>) => {
      storeUpdateQuestion(sectionId, questionId, updates);
    },
    [storeUpdateQuestion]
  );

  const updateQuestionTitle = useCallback(
    (sectionId: string, questionId: string, title: string) => {
      // Busca a questão atual para comparar
      const section = sections.find((s) => s.id === sectionId);
      const content = section?.content.find((c) => c.id === questionId);

      if (content && content.type === "question") {
        const currentTitle = content.question || "";

        // Só atualiza se realmente mudou
        if (currentTitle !== title) {
          storeUpdateQuestion(sectionId, questionId, { question: title });
        }
      }
    },
    [sections, storeUpdateQuestion]
  );

  const updateQuestionDescription = useCallback(
    (sectionId: string, questionId: string, description: string) => {
      // Busca a questão atual para comparar
      const section = sections.find((s) => s.id === sectionId);
      const content = section?.content.find((c) => c.id === questionId);

      if (content && content.type === "question") {
        const currentDescription = content.description || "";

        // Só atualiza se realmente mudou
        if (currentDescription !== description) {
          storeUpdateQuestion(sectionId, questionId, { description });
        }
      }
    },
    [sections, storeUpdateQuestion]
  );

  const updateQuestionPlaceholder = useCallback(
    (sectionId: string, questionId: string, placeholder: string) => {
      storeUpdateQuestion(sectionId, questionId, { placeholder });
    },
    [storeUpdateQuestion]
  );

  const updateQuestionValidation = useCallback(
    (sectionId: string, questionId: string, validation: QuestionValidationConfig) => {
      storeUpdateQuestion(sectionId, questionId, { validation });
    },
    [storeUpdateQuestion]
  );

  const changeQuestionType = useCallback(
    (sectionId: string, questionId: string, newType: FormQuestionType) => {
      storeChangeQuestionType(sectionId, questionId, newType);
    },
    [storeChangeQuestionType]
  );

  const toggleQuestionInlineImage = useCallback(
    (sectionId: string, questionId: string) => {
      const section = sections.find((s) => s.id === sectionId);
      const content = section?.content.find((c) => c.id === questionId);

      if (content && content.type === "question") {
        const question = content as FormQuestion;
        storeUpdateQuestion(sectionId, questionId, {
          hasInlineImage: !question.hasInlineImage,
        });
      }
    },
    [sections, storeUpdateQuestion]
  );

  const updateQuestionInlineImage = useCallback(
    (sectionId: string, questionId: string, imageData: InlineImageData) => {
      storeUpdateQuestion(sectionId, questionId, { inlineImage: imageData });
    },
    [storeUpdateQuestion]
  );

  const toggleQuestionRequired = useCallback(
    (sectionId: string, questionId: string) => {
      storeToggleQuestionRequired(sectionId, questionId);
    },
    [storeToggleQuestionRequired]
  );

  const duplicateQuestion = useCallback(
    (sectionId: string, questionId: string) => {
      storeDuplicateContent(sectionId, questionId);
    },
    [storeDuplicateContent]
  );

  const removeQuestion = useCallback(
    (sectionId: string, questionId: string) => {
      storeRemoveContent(sectionId, questionId);
    },
    [storeRemoveContent]
  );

  // AÇÕES DE TÍTULO/DESCRIÇÃO

  /**
   * Adiciona título/descrição baseado no contexto atual
   * - Se há item selecionado de conteúdo: adiciona após ele
   * - Se há seção selecionada: adiciona no final dela
   * - Senão: adiciona na primeira seção disponível
   */
  const addNewTitleDescription = useCallback(() => {
    if (!selectedItem) {
      const firstSection = sections[0];
      if (firstSection) {
        storeAddTitleDescription(firstSection.id);
      }
      return;
    }

    if (selectedItem.type === "section") {
      storeAddTitleDescription(selectedItem.id);
    } else if (selectedItem.sectionId) {
      storeAddTitleDescriptionAfter(selectedItem.sectionId, selectedItem.id);
    }
  }, [selectedItem, sections, storeAddTitleDescription, storeAddTitleDescriptionAfter]);

  const addTitleDescriptionToSection = useCallback(
    (sectionId: string) => {
      storeAddTitleDescription(sectionId);
    },
    [storeAddTitleDescription]
  );

  const addTitleDescriptionAfter = useCallback(
    (sectionId: string, afterContentId: string) => {
      storeAddTitleDescriptionAfter(sectionId, afterContentId);
    },
    [storeAddTitleDescriptionAfter]
  );

  // AÇÕES DE IMAGENS

  /**
   * Adiciona imagem baseado no contexto atual
   * - Se há item selecionado de conteúdo: adiciona após ele
   * - Se há seção selecionada: adiciona no final dela
   * - Senão: adiciona na primeira seção disponível
   */
  const addNewImage = useCallback(() => {
    if (!selectedItem) {
      const firstSection = sections[0];
      if (firstSection) {
        storeAddImage(firstSection.id);
      }
      return;
    }

    if (selectedItem.type === "section") {
      storeAddImage(selectedItem.id);
    } else if (selectedItem.sectionId) {
      storeAddImageAfter(selectedItem.sectionId, selectedItem.id);
    }
  }, [selectedItem, sections, storeAddImage, storeAddImageAfter]);

  const addImageToSection = useCallback(
    (sectionId: string) => {
      storeAddImage(sectionId);
    },
    [storeAddImage]
  );

  const addImageAfter = useCallback(
    (sectionId: string, afterContentId: string) => {
      storeAddImageAfter(sectionId, afterContentId);
    },
    [storeAddImageAfter]
  );

  // AÇÕES DE VÍDEOS

  /** Adiciona vídeo pelo mesmo critério de `addNewImage` (após o item selecionado / fim da seção / 1ª seção). */
  const addNewVideo = useCallback(() => {
    if (!selectedItem) {
      const firstSection = sections[0];
      if (firstSection) {
        storeAddVideo(firstSection.id);
      }
      return;
    }

    if (selectedItem.type === "section") {
      storeAddVideo(selectedItem.id);
    } else if (selectedItem.sectionId) {
      storeAddVideoAfter(selectedItem.sectionId, selectedItem.id);
    }
  }, [selectedItem, sections, storeAddVideo, storeAddVideoAfter]);

  const addVideoToSection = useCallback(
    (sectionId: string) => {
      storeAddVideo(sectionId);
    },
    [storeAddVideo]
  );

  // AÇÕES DE SEÇÕES

  /**
   * Adiciona seção baseado no contexto atual
   * - Se há seção selecionada: adiciona após ela
   * - Se há conteúdo selecionado: adiciona após a seção dele
   * - Senão: adiciona no final
   */
  const addNewSection = useCallback(() => {
    if (!selectedItem) {
      storeAddSection();
      return;
    }

    if (selectedItem.type === "section") {
      storeAddSectionAfter(selectedItem.id);
    } else if (selectedItem.sectionId) {
      storeAddSectionAfter(selectedItem.sectionId);
    }
  }, [selectedItem, storeAddSection, storeAddSectionAfter]);

  // Adiciona seção no final
  const addNewSectionToEnd = useCallback(() => {
    storeAddSection();
  }, [storeAddSection]);

  const addSectionAfter = useCallback(
    (afterSectionId: string) => {
      storeAddSectionAfter(afterSectionId);
    },
    [storeAddSectionAfter]
  );

  // Duplica seção por ID direto
  const duplicateSection = useCallback(
    (sectionId: string) => {
      storeDuplicateSection(sectionId);
    },
    [storeDuplicateSection]
  );

  // Deleta seção por ID direto
  const deleteSection = useCallback(
    (sectionId: string) => {
      storeRemoveSection(sectionId);
    },
    [storeRemoveSection]
  );

  // Reordena seções (usado pelo DnD)
  const reorderSections = useCallback(
    (newSections: FormSection[]) => {
      storeSetSections(newSections);
    },
    [storeSetSections]
  );

  // Ações de endAction
  const updateSectionEndAction = useCallback(
    (sectionId: string, endAction: SectionEndAction) => {
      storeUpdateSectionEndAction(sectionId, endAction);
    },
    [storeUpdateSectionEndAction]
  );

  const updateSectionFlow = useCallback(
    (sectionId: string, flow: SectionFlow | undefined) => {
      storeUpdateSectionFlow(sectionId, flow);
    },
    [storeUpdateSectionFlow]
  );

  const getSectionEndAction = useCallback(
    (sectionId: string) => {
      return storeGetSectionEndAction(sectionId);
    },
    [storeGetSectionEndAction]
  );

  // AÇÕES GENÉRICAS
  // Duplica item selecionado (ou por ID específico)
  const duplicateSelectedItem = useCallback((itemId?: string, itemType?: BuilderItemType) => {
    // Se foi passado ID e tipo específico, usa eles
    if (itemId && itemType) {
      if (itemType === "section") {
        storeDuplicateSection(itemId);
        return;
      }

      // Para content, precisa do sectionId - busca pela seção que contém o item
      const parentSection = sections.find(s =>
        s.content.some(c => c.id === itemId)
      );

      if (parentSection) {
        storeDuplicateContent(parentSection.id, itemId);
      }
      return;
    }

    // Há seleção múltipla (marquee/shift/ctrl-click): duplica todos os
    // itens selecionados de uma vez — mesmo caminho usado pelo menu de
    // contexto (BuilderClipboardMenuContext).
    if (editSelectedItems.length > 0) {
      storeDuplicateSelected();
      return;
    }

    // Fallback: usa selectedItem (seleção simples de um único clique)
    if (!selectedItem) {
      console.warn("Nenhum item selecionado para duplicar");
      return;
    }

    if (selectedItem.type === "section") {
      storeDuplicateSection(selectedItem.id);
      return;
    }

    if (selectedItem.sectionId) {
      storeDuplicateContent(selectedItem.sectionId, selectedItem.id);
    }
  }, [selectedItem, editSelectedItems, sections, storeDuplicateContent, storeDuplicateSection, storeDuplicateSelected]);

  /// Deleta item selecionado (ou por ID específico)
  const deleteSelectedItem = useCallback((itemId?: string, itemType?: BuilderItemType) => {
    // Se foi passado ID e tipo específico, usa eles
    if (itemId && itemType) {
      if (itemType === "section") {
        storeRemoveSection(itemId);
        infoToastService.show("1 item excluído");
        return;
      }

      // Para content, precisa do sectionId
      const parentSection = sections.find(s =>
        s.content.some(c => c.id === itemId)
      );

      if (parentSection) {
        storeRemoveContent(parentSection.id, itemId);
        infoToastService.show("1 item excluído");
      }
      return;
    }

    // Há seleção múltipla (marquee/shift/ctrl-click): exclui todos os
    // itens selecionados de uma vez — mesmo caminho usado pelo menu de
    // contexto (BuilderClipboardMenuContext), que já mostra a contagem
    // correta no toast.
    if (editSelectedItems.length > 0) {
      storeDeleteSelected();
      return;
    }

    // Fallback: usa selectedItem (seleção simples de um único clique)
    if (!selectedItem) {
      console.warn("Nenhum item selecionado para excluir");
      return;
    }

    if (selectedItem.type === "section") {
      storeRemoveSection(selectedItem.id);
      infoToastService.show("1 item excluído");
      return;
    }

    if (selectedItem.sectionId) {
      storeRemoveContent(selectedItem.sectionId, selectedItem.id);
      infoToastService.show("1 item excluído");
    }
  }, [selectedItem, editSelectedItems, sections, storeRemoveContent, storeRemoveSection, storeDeleteSelected]);

  const value: BuilderFormActionContextValue = useMemo(
    () => ({
      // Questions
      addNewQuestion,
      addQuestionToSection,
      addQuestionAfter,
      addQuestionToSectionEnd,
      updateQuestion,
      updateQuestionTitle,
      updateQuestionDescription,
      updateQuestionPlaceholder,
      updateQuestionValidation,
      changeQuestionType,
      toggleQuestionInlineImage,
      updateQuestionInlineImage,
      toggleQuestionRequired,
      duplicateQuestion,
      removeQuestion,
      // Title/Description
      addNewTitleDescription,
      addTitleDescriptionToSection,
      addTitleDescriptionAfter,
      // Image
      addNewImage,
      addImageToSection,
      addImageAfter,
      // Video
      addNewVideo,
      addVideoToSection,
      // Section
      addNewSection,
      addNewSectionToEnd,
      addSectionAfter,
      duplicateSection,
      deleteSection,
      reorderSections,
      updateSectionEndAction,
      updateSectionFlow,
      getSectionEndAction,
      // Generic
      duplicateSelectedItem,
      deleteSelectedItem,
    }),
    [
      addNewQuestion,
      addQuestionToSection,
      addQuestionAfter,
      addQuestionToSectionEnd,
      updateQuestion,
      updateQuestionTitle,
      updateQuestionDescription,
      updateQuestionPlaceholder,
      updateQuestionValidation,
      changeQuestionType,
      toggleQuestionInlineImage,
      updateQuestionInlineImage,
      toggleQuestionRequired,
      duplicateQuestion,
      removeQuestion,
      addNewTitleDescription,
      addTitleDescriptionToSection,
      addTitleDescriptionAfter,
      addNewImage,
      addImageToSection,
      addImageAfter,
      addNewVideo,
      addVideoToSection,
      addNewSection,
      addNewSectionToEnd,
      addSectionAfter,
      duplicateSection,
      deleteSection,
      reorderSections,
      updateSectionEndAction,
      updateSectionFlow,
      getSectionEndAction,
      duplicateSelectedItem,
      deleteSelectedItem,
    ]
  );

  return (
    <BuilderFormActionsContext.Provider value={value}>
      {children}
    </BuilderFormActionsContext.Provider>
  );
};

export default BuilderFormActionProvider;