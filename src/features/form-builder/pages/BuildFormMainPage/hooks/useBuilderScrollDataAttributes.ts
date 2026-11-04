import { useMemo } from "react";
import type { BuilderItemType } from "@/features/form-builder/types/form-builder-selection.types";
import { BuilderDataAttributes, createBuilderDataAttributes, createImageDataAttributes, createQuestionDataAttributes, createSectionDataAttributes, createTitleDescriptionDataAttributes } from "@/features/form-builder/helpers/builder/builderDataAttributes.helper";

export interface UseBuilderScrollDataAttributesOptions {
  id: string;
  type: BuilderItemType;
  sectionId?: string;
}

export function useBuilderScrollDataAttributes(
  options: UseBuilderScrollDataAttributesOptions
): BuilderDataAttributes {
  const { id, type, sectionId } = options;

  return useMemo(() => {
    switch (type) {
      case "section":
        return createSectionDataAttributes(id);

      case "question":
        if (!sectionId) {
          console.warn(
            "[useBuilderScrollDataAttributes] sectionId é obrigatório para questions"
          );
        }
        return createQuestionDataAttributes(id, sectionId!);

      case "title-description":
        if (!sectionId) {
          console.warn(
            "[useBuilderScrollDataAttributes] sectionId é obrigatório para title-description"
          );
        }
        return createTitleDescriptionDataAttributes(id, sectionId!);

      case "image":
        if (!sectionId) {
          console.warn(
            "[useBuilderScrollDataAttributes] sectionId é obrigatório para images"
          );
        }
        return createImageDataAttributes(id, sectionId!);

      default:
        return createBuilderDataAttributes(id, type, sectionId);
    }
  }, [id, type, sectionId]);
}

// Data Attributes para seção
export function useSectionScrollDataAttributes(sectionId: string) {
  return useBuilderScrollDataAttributes({
    id: sectionId,
    type: "section",
  });
}

// Data Attributes para questão
export function useQuestionScrollDataAttributes(
  questionId: string,
  sectionId: string
) {
  return useBuilderScrollDataAttributes({
    id: questionId,
    type: "question",
    sectionId,
  });
}

// Data Attributes para title-description
export function useTitleDescriptionScrollDataAttributes(
  itemId: string,
  sectionId: string
) {
  return useBuilderScrollDataAttributes({
    id: itemId,
    type: "title-description",
    sectionId,
  });
}

// Data Attributes para vídeo
export function useVideoScrollDataAttributes(
  itemId: string,
  sectionId: string
) {
  return useBuilderScrollDataAttributes({
    id: itemId,
    type: "video",
    sectionId,
  });
}

// Data Attributes para imagem
export function useImageScrollDataAttributes(
  itemId: string,
  sectionId: string
) {
  return useBuilderScrollDataAttributes({
    id: itemId,
    type: "image",
    sectionId,
  });
}
