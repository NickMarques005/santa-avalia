import { useCallback } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";

export interface UseFormDropFieldBehaviorReturn {
  /**
   * Adiciona um campo ao formulário
   * @param fieldType - Tipo do campo (question type, 'title-description', 'image')
   * @param targetSectionId - ID da seção onde adicionar (obrigatório)
   * @param targetItemId - ID do item antes do qual inserir (opcional - se não fornecido, adiciona no final)
   */
  handleDropField: (
    fieldType: string,
    targetSectionId?: string,
    targetItemId?: string,
  ) => void;
  /**
   * Adiciona um campo logo após o item atualmente selecionado (usado pela
   * ToolboxTopBar mobile, que não tem drag & drop). Se a seleção for uma
   * seção, adiciona no final dela; se for um item de conteúdo, adiciona
   * logo depois dele; sem seleção, cai para o final da última seção.
   */
  handleAddFieldAfterSelection: (
    fieldType: string,
    selection: SelectedBuilderItem | null,
  ) => void;
}

/**
 * Hook que gerencia a adição de campos ao formulário via drag & drop
 *
 * Comportamento:
 * - Se targetItemId fornecido: insere ANTES deste item (encontra o anterior e usa addAfter)
 * - Se targetItemId não fornecido: adiciona no FINAL da seção
 */
export const useFormDropFieldBehavior = (): UseFormDropFieldBehaviorReturn => {
  // ========== Store Actions ==========
  const addQuestion = useFormBuilderStore((s) => s.addQuestion);
  const addQuestionAfter = useFormBuilderStore((s) => s.addQuestionAfter);
  const addTitleDescription = useFormBuilderStore((s) => s.addTitleDescription);
  const addTitleDescriptionAfter = useFormBuilderStore(
    (s) => s.addTitleDescriptionAfter,
  );
  const addImage = useFormBuilderStore((s) => s.addImage);
  const addImageAfter = useFormBuilderStore((s) => s.addImageAfter);
  const addVideo = useFormBuilderStore((s) => s.addVideo);
  const addVideoAfter = useFormBuilderStore((s) => s.addVideoAfter);

  const sections = useFormBuilderStore((s) => s.sections.sections);

  /**
   * Adiciona um campo ao formulário
   */
  const handleDropField = useCallback(
    (fieldType: string, targetSectionId?: string, targetItemId?: string) => {
      // Validação: seção alvo é obrigatória
      if (!targetSectionId) {
        console.warn("[Drop Field] No target section - cannot add content");
        return;
      }

      console.log("[Drop Field]", {
        fieldType,
        targetSectionId,
        targetItemId,
      });

      /**
       * Helper genérico para adicionar qualquer tipo de conteúdo
       *
       * @param addFn - Função para adicionar ao final (ou em posição específica)
       * @param addAfterFn - Função para adicionar após um item específico
       */
      const addContentHelper = (
        addFn: (sectionId: string, order?: number) => void,
        addAfterFn: (sectionId: string, afterItemId: string) => void,
      ) => {
        if (targetItemId) {
          // ========== INSERIR ANTES DO targetItemId ==========
          // Encontra o item ANTERIOR ao targetItemId para usar addAfter nele
          const section = sections.find((s) => s.id === targetSectionId);
          if (!section) {
            console.warn("[Drop Field] Section not found:", targetSectionId);
            return;
          }

          const targetIndex = section.content.findIndex(
            (c) => c.id === targetItemId,
          );

          if (targetIndex === -1) {
            console.warn("[Drop Field] Target item not found:", targetItemId);
            return;
          }

          if (targetIndex > 0) {
            // Tem item anterior, adiciona depois dele
            const previousItem = section.content[targetIndex - 1];
            addAfterFn(targetSectionId, previousItem.id);
          } else {
            // É o primeiro item, adiciona no início (order 0)
            console.log("Adiciona no início da seção!!!!");
            addFn(targetSectionId, 0);
          }
        } else {
          // ========== ADICIONAR NO FINAL DA SEÇÃO ==========
          console.log("Adiciona no final da seção!!!!");
          addFn(targetSectionId);
        }
      };

      // ========== Roteamento por tipo de campo ==========

      // Bloco de título e descrição
      if (fieldType === "title-description") {
        addContentHelper(addTitleDescription, addTitleDescriptionAfter);
        return;
      }

      // Bloco de imagem
      if (fieldType === "image") {
        addContentHelper(addImage, addImageAfter);
        return;
      }

      // Bloco de vídeo
      if (fieldType === "video") {
        addContentHelper(addVideo, addVideoAfter);
        return;
      }

      // ========== Questão ==========
      // Qualquer outro tipo é tratado como questão
      const questionType = fieldType as FormQuestionType;
      addContentHelper(
        (sId, order) => addQuestion(sId, questionType, order),
        (sId, afterId) => addQuestionAfter(sId, afterId, questionType),
      );
    },
    [
      sections,
      addQuestion,
      addQuestionAfter,
      addTitleDescription,
      addTitleDescriptionAfter,
      addImage,
      addImageAfter,
      addVideo,
      addVideoAfter,
    ],
  );

  /**
   * Adiciona um campo logo após o item selecionado (fluxo mobile, sem
   * drag & drop). Ver JSDoc em UseFormDropFieldBehaviorReturn.
   */
  const handleAddFieldAfterSelection = useCallback(
    (fieldType: string, selection: SelectedBuilderItem | null) => {
      let targetSectionId: string | undefined;
      let afterItemId: string | undefined;

      if (selection) {
        if (selection.type === "section") {
          targetSectionId = selection.id;
        } else if (selection.sectionId) {
          targetSectionId = selection.sectionId;
          afterItemId = selection.id;
        }
      }

      if (!targetSectionId) {
        const lastSection = sections[sections.length - 1];
        if (!lastSection) {
          console.warn("[Add Field Mobile] No sections available");
          return;
        }
        targetSectionId = lastSection.id;
      }

      const addContentAfterOrEnd = (
        addFn: (sectionId: string, order?: number) => void,
        addAfterFn: (sectionId: string, afterItemId: string) => void,
      ) => {
        if (afterItemId) {
          addAfterFn(targetSectionId!, afterItemId);
        } else {
          addFn(targetSectionId!);
        }
      };

      if (fieldType === "title-description") {
        addContentAfterOrEnd(addTitleDescription, addTitleDescriptionAfter);
        return;
      }

      if (fieldType === "image") {
        addContentAfterOrEnd(addImage, addImageAfter);
        return;
      }

      if (fieldType === "video") {
        addContentAfterOrEnd(addVideo, addVideoAfter);
        return;
      }

      const questionType = fieldType as FormQuestionType;
      addContentAfterOrEnd(
        (sId, order) => addQuestion(sId, questionType, order),
        (sId, afterId) => addQuestionAfter(sId, afterId, questionType),
      );
    },
    [
      sections,
      addQuestion,
      addQuestionAfter,
      addTitleDescription,
      addTitleDescriptionAfter,
      addImage,
      addImageAfter,
      addVideo,
      addVideoAfter,
    ],
  );

  return { handleDropField, handleAddFieldAfterSelection };
};
