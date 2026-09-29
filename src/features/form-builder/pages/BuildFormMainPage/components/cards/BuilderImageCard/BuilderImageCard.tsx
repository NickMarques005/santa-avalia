import React, { useCallback, useEffect } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { isFormImage } from "@/features/form/types/form-content.types";
import { BuilderImageCardProps } from "./types";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import BuilderItemTitleHeader from "../_pieces/BuilderItemTitleHeader";
import BuilderContentItemBaseCard from "../BuilderContentItemBaseCard";
import BuilderQuestionFieldInlineImage from "../_pieces/BuilderQuestionInlineImage";
import { FormImageFeature } from "@/features/form/types/form-feature.types";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";

const BuilderImageCard: React.FC<BuilderImageCardProps> = ({
  id,
  sectionId,
  itemId,
  isSelected,
  onSelect,
  onClearSelection,
  isDragOverlayComponent = false,
  themeColor = "blue",
  ...dataAttributes
}) => {
  // Store
  const item = useFormBuilderStore((s) => {
    const section = s.sections.sections.find((sec) => sec.id === sectionId);
    const content = section?.content.find((c) => c.id === itemId);
    return content && isFormImage(content) ? content : null;
  });

  const updateImage = useFormBuilderStore((s) => s.updateImage);
  const duplicateContent = useFormBuilderStore((s) => s.duplicateContent);
  const removeContent = useFormBuilderStore((s) => s.removeContent);

  // Contexts
  const { activeItem } = useBuilderDnd();
  const { isContentCollapsed } = useFormBuilderCollapse();
  const isItemBeingDragged = activeItem?.id === itemId;
  const isCollapsed = isContentCollapsed(itemId) || isItemBeingDragged;

  // Features - pegando as opções já formatadas como ActionDropdownOption
  const {
    getActiveImageFeatures,
    getAvailableImageFeatures,
    toggleImageFeature,
  } = useFormContentFeature();

  const activeFeatures = getActiveImageFeatures(itemId);
  const availableFeatures = getAvailableImageFeatures();

  // Handlers
  const handleTitleChange = useCallback(
    (title: string) => {
      updateImage(sectionId, itemId, { title });
    },
    [sectionId, itemId, updateImage],
  );

  const handleDescriptionChange = useCallback(
    (description: string) => {
      updateImage(sectionId, itemId, { description });
    },
    [sectionId, itemId, updateImage],
  );

  const image = useImageHandling({
    context: "form-inline",
    initialUrl: item?.image?.url ?? null,
    initialImageId: item?.image?.imageId ?? null,
    onImageUpload: (url, imageId) => {
      updateImage(sectionId, itemId, {
        image: {
          ...item?.image,
          url,
          imageId,
          alignment: item?.image?.alignment || "start",
          width: item?.image?.width || 500,
        },
      });
    },
    onImageRemove: () => updateImage(sectionId, itemId, { image: undefined }),
  });

  // O card é montado uma vez por item (não remonta a cada edição) — sem
  // isto, o hook não reflete uma imagem vinda de fora (undo/redo). Compara
  // contra o próprio estado do hook pra não entrar em loop com o
  // onImageUpload/onImageRemove acima.
  useEffect(() => {
    const url = item?.image?.url ?? null;
    const imageId = item?.image?.imageId ?? null;
    if (url !== image.previewUrl || imageId !== image.imageId) {
      image.reset(url, imageId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.image?.url, item?.image?.imageId]);

  const handleAlignmentChange = useCallback(
    (alignment: "start" | "center" | "end") => {
      if (item?.image) {
        updateImage(sectionId, itemId, {
          image: { ...item.image, alignment },
        });
      }
    },
    [sectionId, itemId, item, updateImage],
  );

  const handleWidthChange = useCallback(
    (width: number) => {
      if (item?.image) {
        updateImage(sectionId, itemId, {
          image: { ...item.image, width },
        });
      }
    },
    [sectionId, itemId, item, updateImage],
  );

  const handleCaptionChange = useCallback(
    (caption: string) => {
      updateImage(sectionId, itemId, { caption });
    },
    [sectionId, itemId, updateImage],
  );

  const handleDuplicate = useCallback(() => {
    duplicateContent(sectionId, itemId);
  }, [sectionId, itemId, duplicateContent]);

  const handleDelete = useCallback(() => {
    removeContent(sectionId, itemId);
  }, [sectionId, itemId, removeContent]);

  const handleToggleFeature = useCallback(
    (feature: FormImageFeature) => {
      toggleImageFeature(itemId, feature);
    },
    [itemId, toggleImageFeature],
  );

  if (!item) return null;

  const showDescription = activeFeatures.includes("description");
  const showCaption = activeFeatures.includes("caption");

  return (
    <BuilderContentItemBaseCard
      id={id}
      itemId={itemId}
      sectionId={sectionId}
      itemType="image"
      isSelected={isSelected}
      onSelect={onSelect}
      onClearSelection={onClearSelection}
      onDuplicate={handleDuplicate}
      onDelete={handleDelete}
      availableFeatures={availableFeatures}
      activeFeatures={activeFeatures}
      onToggleFeature={handleToggleFeature}
      showRequiredButton={false}
      themeColor={themeColor}
      isDragOverlayComponent={isDragOverlayComponent}
      {...dataAttributes}
    >
      <BuilderItemTitleHeader
        title={item.title}
        description={showDescription ? item.description : undefined}
        onTitleChange={handleTitleChange}
        onDescriptionChange={
          showDescription ? handleDescriptionChange : undefined
        }
        titlePlaceholder="Título da imagem (opcional)"
        descriptionPlaceholder="Descrição"
        isSelected={isSelected}
        isCollapsed={isCollapsed}
        themeColor={themeColor}
      />

      {!isCollapsed && (
        <BuilderQuestionFieldInlineImage
          imageUrl={image.previewUrl ?? undefined}
          alignment={item.image?.alignment}
          width={item.image?.width}
          caption={showCaption ? item.caption : undefined}
          onImageChange={image.handleUploadFile}
          onImageRemove={image.handleRemoveImage}
          onAlignmentChange={handleAlignmentChange}
          onWidthChange={handleWidthChange}
          onCaptionChange={showCaption ? handleCaptionChange : undefined}
          uploading={image.uploading}
        />
      )}
    </BuilderContentItemBaseCard>
  );
};

export default BuilderImageCard;
