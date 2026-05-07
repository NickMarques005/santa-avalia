import { useMemo } from "react";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";
import { parseBuilderDragId } from "@/features/form-builder/helpers/builder/builderDnd.helpers";
import { FormSection } from "@/shared/types/features/form/form.types";

/**
 * Hook que calcula os números de seção preview durante drag and drop
 *
 * Durante o drag de uma seção, este hook retorna uma função que calcula
 * qual seria o novo número da seção baseado na posição do cursor.
 *
 * @param sections - Array de seções do formulário
 * @returns Função para obter o número preview de uma seção
 */
export const useBuilderSectionPreview = (sections: FormSection[]) => {
  const { activeItem, overId, isDraggingAnySection } = useBuilderDnd(); // Contexto Drag and Drop

  // Calcula o número preview da seção durante drag
  const getSectionNumberPreview = useMemo(() => {
    return (sectionId: string, originalIndex: number): number => {
      // Se não está arrastando seção, retorna o índice original + 1
      if (
        !isDraggingAnySection ||
        !activeItem ||
        activeItem.type !== "section"
      ) {
        return originalIndex + 1;
      }

      const draggedSectionId = activeItem.id;

      // Se é a seção sendo arrastada, calcula nova posição baseado em overId
      if (sectionId === draggedSectionId) {
        if (!overId) return originalIndex + 1;

        const overParsed = parseBuilderDragId(overId);
        if (!overParsed || overParsed.type !== "section") {
          return originalIndex + 1;
        }

        const targetIndex = sections.findIndex(
          (s) => s.id === overParsed.sectionId,
        );
        return targetIndex !== -1 ? targetIndex + 1 : originalIndex + 1;
      }

      // Para outras seções, ajusta o número se estiver na área afetada pelo drag
      if (!overId) return originalIndex + 1;

      const overParsed = parseBuilderDragId(overId);
      if (!overParsed || overParsed.type !== "section") {
        return originalIndex + 1;
      }

      const draggedOriginalIndex = sections.findIndex(
        (s) => s.id === draggedSectionId,
      );
      const targetIndex = sections.findIndex(
        (s) => s.id === overParsed.sectionId,
      );

      if (draggedOriginalIndex === -1 || targetIndex === -1) {
        return originalIndex + 1;
      }

      // Seção sendo movida para baixo
      if (draggedOriginalIndex < targetIndex) {
        // Seções entre a posição original e a nova posição sobem
        if (
          originalIndex > draggedOriginalIndex &&
          originalIndex <= targetIndex
        ) {
          return originalIndex; // Subtrai 1 (índice - 1 + 1)
        }
      }
      // Seção sendo movida para cima
      else if (draggedOriginalIndex > targetIndex) {
        // Seções entre a nova posição e a original descem
        if (
          originalIndex >= targetIndex &&
          originalIndex < draggedOriginalIndex
        ) {
          return originalIndex + 2; // Adiciona 1 (índice + 1 + 1)
        }
      }

      return originalIndex + 1;
    };
  }, [isDraggingAnySection, activeItem, overId, sections]);

  return getSectionNumberPreview;
};
