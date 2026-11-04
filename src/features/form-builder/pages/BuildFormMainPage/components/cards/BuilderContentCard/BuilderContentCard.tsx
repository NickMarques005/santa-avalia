import React, { useMemo } from "react";
import { BuilderContentCardProps } from "./types";
import BuilderQuestionCard from "../BuilderQuestionCard";
import BuilderTitleDescriptionCard from "../BuilderTitleDescriptionCard";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import { useRenderContentItem } from "../../../hooks/useRenderContentItem";
import BuilderImageCard from "../BuilderImageCard/BuilderImageCard";
import BuilderVideoCard from "../BuilderVideoCard";
import {
  useImageScrollDataAttributes,
  useQuestionScrollDataAttributes,
  useTitleDescriptionScrollDataAttributes,
  useVideoScrollDataAttributes,
} from "../../../hooks/useBuilderScrollDataAttributes";
import { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";
import { useEditSelectionHandlers } from "@/features/form-builder/hooks/builder-selection/useEditSelectionHandlers";

/**
 * Card genérico para renderizar qualquer tipo de conteúdo dentro de uma seção no form-builder
 * (question, title-description, image)
 */
const BuilderContentCard: React.FC<BuilderContentCardProps> = ({
  sectionId,
  content,
  isSelected,
  onSelect,
  onClearSelection,
  themeColor = "blue",
}) => {
  // ID único para drag & drop
  const dndId = useMemo(
    () => `content:${sectionId}:${content.id}`,
    [sectionId, content.id],
  );

  // Item para EditSelection
  const editItem: SelectedBuilderItem = useMemo(
    () => ({
      id: content.id,
      type: content.type,
      sectionId,
    }),
    [content.id, content.type, sectionId],
  );

  const { handleClick: handleEditClick, shouldShowEditSelection } =
    useEditSelectionHandlers({
      item: editItem,
      onSelect, // Passa callback de UI selection
    });

  // Gera data attributes baseado no tipo usando os hooks
  const questionDataAttrs = useQuestionScrollDataAttributes(
    content.id,
    sectionId,
  );
  const titleDescDataAttrs = useTitleDescriptionScrollDataAttributes(
    content.id,
    sectionId,
  );
  const imageDataAttrs = useImageScrollDataAttributes(content.id, sectionId);
  const videoDataAttrs = useVideoScrollDataAttributes(content.id, sectionId);

  // Renderiza o conteúdo específico do tipo
  const { questionFieldContent } = useRenderContentItem({
    sectionId,
    content,
    themeColor,
    isSelected,
  });

  switch (content.type) {
    case "question": {
      if (!questionFieldContent) {
        console.warn(
          `(id card ${dndId}) Falha na renderização da questão: Componente Field não encontrado.`,
        );
        return null;
      }

      const question = isFormQuestion(content) ? content : null;
      if (!question) return null;

      return (
        <BuilderQuestionCard
          id={dndId}
          sectionId={sectionId}
          questionId={content.id}
          questionType={question.questionType}
          isSelected={isSelected}
          isEditSelected={shouldShowEditSelection}
          isRequired={question.isRequired || false}
          onSelect={onSelect}
          onEditSelect={handleEditClick}
          onClearSelection={onClearSelection}
          themeColor={themeColor}
          {...questionDataAttrs}
        >
          {questionFieldContent}
        </BuilderQuestionCard>
      );
    }

    case "title-description":
      return (
        <BuilderTitleDescriptionCard
          id={dndId}
          sectionId={sectionId}
          itemId={content.id}
          isSelected={isSelected}
          isEditSelected={shouldShowEditSelection}
          onSelect={onSelect}
          onEditSelect={handleEditClick}
          onClearSelection={onClearSelection}
          themeColor={themeColor}
          {...titleDescDataAttrs}
        />
      );

    case "image":
      return (
        <BuilderImageCard
          id={dndId}
          sectionId={sectionId}
          itemId={content.id}
          isSelected={isSelected}
          isEditSelected={shouldShowEditSelection}
          onSelect={onSelect}
          onEditSelect={handleEditClick}
          onClearSelection={onClearSelection}
          themeColor={themeColor}
          {...imageDataAttrs}
        />
      );

    case "video":
      return (
        <BuilderVideoCard
          id={dndId}
          sectionId={sectionId}
          itemId={content.id}
          isSelected={isSelected}
          isEditSelected={shouldShowEditSelection}
          onSelect={onSelect}
          onEditSelect={handleEditClick}
          onClearSelection={onClearSelection}
          themeColor={themeColor}
          {...videoDataAttrs}
        />
      );

    default:
      console.warn(`Tipo de conteúdo não suportado:`, content);
      return null;
  }
};

export default BuilderContentCard;
