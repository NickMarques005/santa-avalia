import React, { useEffect, useMemo } from "react";
import clsx from "clsx";
import styles from "./BuilderQuestionFieldWrapper.module.scss";
import QuestionFieldTitleHeader from "../BuilderQuestionFieldTitleHeader";
import BuilderQuestionFieldInlineImage from "../BuilderQuestionInlineImage";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import { InlineImageData } from "@/shared/types/image/inline-image.types";
import { BuilderQuestionFieldWrapperProps } from "./types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import { UIHorizontalAlignment } from "@/shared/types/ui/placement.types";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";

const BuilderQuestionFieldWrapper: React.FC<
  BuilderQuestionFieldWrapperProps
> = ({
  sectionId,
  config,
  isRequired,
  isSelected,
  children,
  maxContainerWidth = 710,
  className,
  themeColor,
  preview = false,
}) => {
  const {
    updateQuestionTitle,
    updateQuestionDescription,
    changeQuestionType,
    toggleQuestionInlineImage,
    updateQuestionInlineImage,
  } = useBuilderFormActions();

  const { activeItem } = useBuilderDnd();
  const { isContentCollapsed } = useFormBuilderCollapse();

  const isItemBeingDragged = activeItem?.id === config.id;
  const questionCollapsed = isContentCollapsed(config.id) || isItemBeingDragged;

  // recalculo da imagem inline
  const effectiveInlineImage: InlineImageData | undefined = useMemo(() => {
    if (!config.hasInlineImage) return undefined;

    // Se já existe inlineImage com dados, usa ele
    if (config.inlineImage?.url) {
      return config.inlineImage;
    }

    // Caso contrário, retorna objeto com valores padrão SEM width/height
    // Isso permite que o ResizableImage use seus próprios defaults
    return {
      url: "",
      alignment: "start",
      width: undefined,
      height: undefined,
      caption: undefined,
      dimensions: undefined,
    };
  }, [config.hasInlineImage, config.inlineImage]);

  const inlineImage = useImageHandling({
    context: "form-inline",
    initialUrl: config.inlineImage?.url || null,
    initialImageId: config.inlineImage?.imageId ?? null,
    onImageUpload: (url, imageId) => {
      updateQuestionInlineImage(sectionId, config.id, {
        url,
        imageId,
        alignment: config.inlineImage?.alignment || "start",
        width: config.inlineImage?.width,
        height: config.inlineImage?.height,
        caption: config.inlineImage?.caption,
      });
    },
    onImageRemove: () => {
      updateQuestionInlineImage(sectionId, config.id, {
        url: "",
        imageId: null,
        alignment: config.inlineImage?.alignment || "start",
        width: config.inlineImage?.width,
        height: config.inlineImage?.height,
        caption: config.inlineImage?.caption,
      });
    },
  });

  // O wrapper é montado uma vez por questão (não remonta a cada edição) —
  // sem isto, o hook não reflete uma imagem vinda de fora (undo/redo).
  // Compara contra o próprio estado do hook pra não entrar em loop com o
  // onImageUpload/onImageRemove acima.
  useEffect(() => {
    const url = config.inlineImage?.url || null;
    const imageId = config.inlineImage?.imageId ?? null;
    if (url !== inlineImage.previewUrl || imageId !== inlineImage.imageId) {
      inlineImage.reset(url, imageId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.inlineImage?.url, config.inlineImage?.imageId]);

  const handleTitleChange = (title: string) => {
    updateQuestionTitle(sectionId, config.id, title);
  };

  const handleDescriptionChange = (description: string) => {
    updateQuestionDescription(sectionId, config.id, description);
  };

  const handleTypeChange = (newType: FormQuestionType) => {
    changeQuestionType(sectionId, config.id, newType);
  };

  const handleToggleInlineImage = () => {
    toggleQuestionInlineImage(sectionId, config.id);
  };

  const handleInlineImageChange = (imageData: InlineImageData) => {
    updateQuestionInlineImage(sectionId, config.id, imageData);
  };

  const handleResizeInlineImage = (newWidth: number, newHeight: number) => {
    console.log("Resize completo:", { newWidth, newHeight }); // Debug
    if (effectiveInlineImage)
      handleInlineImageChange({
        ...effectiveInlineImage,
        width: newWidth,
        height: newHeight,
      });
  };

  const handleInlineImageCaptionChange = (caption: string) => {
    if (effectiveInlineImage)
      handleInlineImageChange({
        ...effectiveInlineImage,
        caption,
      });
  };

  const handleInlineImageAligmentChange = (
    horizontalAlignment: UIHorizontalAlignment,
  ) => {
    if (effectiveInlineImage)
      handleInlineImageChange({
        ...effectiveInlineImage,
        alignment: horizontalAlignment,
      });
  };

  return (
    <div
      className={clsx(
        styles.questionFieldWrapperContainer,
        questionCollapsed && styles.collapsed,
        className,
      )}
    >
      <QuestionFieldTitleHeader
        questionId={config.id}
        questionTitle={config.question || ""}
        questionType={config.questionType}
        description={config.description}
        isRequired={isRequired}
        isSelected={isSelected}
        isCollapsed={questionCollapsed}
        hasInlineImage={config.hasInlineImage}
        inlineImage={effectiveInlineImage}
        onQuestionTitleChange={handleTitleChange}
        onDescriptionChange={handleDescriptionChange}
        onTypeChange={handleTypeChange}
        onToggleInlineImage={handleToggleInlineImage}
        themeColor={themeColor}
      />

      {!questionCollapsed && (
        <>
          {config.hasInlineImage && effectiveInlineImage && (
            <BuilderQuestionFieldInlineImage
              imageUrl={inlineImage.previewUrl || undefined}
              alignment={effectiveInlineImage.alignment || "start"}
              width={effectiveInlineImage.width}
              height={effectiveInlineImage.height}
              aspectRatio={effectiveInlineImage.dimensions?.aspectRatio}
              caption={effectiveInlineImage.caption}
              maxContainerWidth={maxContainerWidth}
              onAlignmentChange={handleInlineImageAligmentChange}
              onResizeComplete={handleResizeInlineImage}
              onCaptionChange={handleInlineImageCaptionChange}
              onImageChange={inlineImage.handleUploadFile}
              onImageRemove={inlineImage.handleRemoveImage}
              uploading={inlineImage.uploading}
            />
          )}

          <div
            className={clsx(
              styles.questionField,
              preview && styles.previewMode,
            )}
          >
            {children}
          </div>
        </>
      )}
    </div>
  );
};

export default BuilderQuestionFieldWrapper;
