import React from "react";
import BuilderQuestionCard from "@/features/form-builder/pages/BuildFormMainPage/components/cards/BuilderQuestionCard";
import BuilderTitleDescriptionCard from "@/features/form-builder/pages/BuildFormMainPage/components/cards/BuilderTitleDescriptionCard";
import { FormFieldBuilderRegistry } from "@/features/form-builder/pages/BuildFormMainPage/components/fields/form-field-builder-registry";
import { FormQuestion } from "@/features/form/types/form-content.types";
import styles from "./BuilderContentDragOverlay.module.scss";
import { BuilderContentDragOverlayProps } from "./types";
import clsx from "clsx";
import BuilderImageCard from "@/features/form-builder/pages/BuildFormMainPage/components/cards/BuilderImageCard/BuilderImageCard";
import BuilderVideoCard from "@/features/form-builder/pages/BuildFormMainPage/components/cards/BuilderVideoCard";

const BuilderContentDragOverlay = React.forwardRef<
  HTMLDivElement,
  BuilderContentDragOverlayProps
>(({ content, sectionId, isSelected, themeColor = "blue" }, ref) => {
  const compositeId = `content:${sectionId}:${content.id}`;

  // Question type
  if (content.type === "question") {
    const questionData = content as FormQuestion;
    const FieldComponent = FormFieldBuilderRegistry[questionData.questionType];

    return (
      <div
        ref={ref}
        className={clsx(styles.overlay, themeColor && `theme-${themeColor}`)}
      >
        <BuilderQuestionCard
          sectionId={sectionId}
          questionId={content.id}
          questionType={questionData.questionType}
          id={compositeId}
          themeColor={themeColor}
          isDragOverlayComponent
          isSelected={isSelected}
          isEditSelected={false}
        >
          {FieldComponent ? (
            <FieldComponent
              fieldConfig={questionData}
              isSelected={isSelected}
              sectionId={sectionId}
              themeColor={themeColor}
              preview
            />
          ) : (
            <div>Campo desconhecido</div>
          )}
        </BuilderQuestionCard>
      </div>
    );
  }

  // Title-Description type
  if (content.type === "title-description") {
    return (
      <div
        ref={ref}
        className={clsx(styles.overlay, themeColor && `theme-${themeColor}`)}
      >
        <BuilderTitleDescriptionCard
          id={compositeId}
          sectionId={sectionId}
          itemId={content.id}
          isSelected={isSelected}
          isEditSelected={false}
          onSelect={() => {}}
          onEditSelect={() => {}}
          onClearSelection={() => {}}
          themeColor={themeColor}
          data-builder-item-id={content.id}
          data-builder-item-type="title-description"
          isDragOverlayComponent
        />
      </div>
    );
  }

  // Image type
  if (content.type === "image") {
    return (
      <div
        ref={ref}
        className={clsx(styles.overlay, themeColor && `theme-${themeColor}`)}
      >
        <BuilderImageCard
          id={compositeId}
          sectionId={sectionId}
          itemId={content.id}
          isSelected={isSelected}
          isEditSelected={false}
          onSelect={() => {}}
          onEditSelect={() => {}}
          onClearSelection={() => {}}
          themeColor={themeColor}
          data-builder-item-id={content.id}
          data-builder-item-type="image"
          isDragOverlayComponent
        />
      </div>
    );
  }

  // Video type
  if (content.type === "video") {
    return (
      <div
        ref={ref}
        className={clsx(styles.overlay, themeColor && `theme-${themeColor}`)}
      >
        <BuilderVideoCard
          id={compositeId}
          sectionId={sectionId}
          itemId={content.id}
          isSelected={isSelected}
          isEditSelected={false}
          onSelect={() => {}}
          onEditSelect={() => {}}
          onClearSelection={() => {}}
          themeColor={themeColor}
          data-builder-item-id={content.id}
          data-builder-item-type="video"
          isDragOverlayComponent
        />
      </div>
    );
  }

  // Fallback (não deveria acontecer)
  return (
    <div
      ref={ref}
      className={clsx(styles.overlay, themeColor && `theme-${themeColor}`)}
    >
      <div className={styles.genericContent}>Tipo de conteúdo desconhecido</div>
    </div>
  );
});

BuilderContentDragOverlay.displayName = "BuilderContentDragOverlay";

export default BuilderContentDragOverlay;
