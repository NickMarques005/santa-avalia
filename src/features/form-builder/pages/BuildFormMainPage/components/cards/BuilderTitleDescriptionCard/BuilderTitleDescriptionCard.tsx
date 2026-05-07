import React, { useCallback } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { isFormTitleDescription } from "@/shared/types/features/form/form-content.types";
import { BuilderTitleDescriptionCardProps } from "./types";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import BuilderContentItemBaseCard from "../BuilderContentItemBaseCard";
import BuilderItemTitleHeader from "../_pieces/BuilderItemTitleHeader";
import { FormTitleDescriptionFeature } from "@/shared/types/features/form/form-feature.types";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";

const BuilderTitleDescriptionCard: React.FC<
  BuilderTitleDescriptionCardProps
> = ({
  id,
  sectionId,
  itemId,
  isSelected,
  onSelect,
  onClearSelection,
  isDragOverlayComponent = false,
  themeColor = "blue",
  ...dataAttibutes
}) => {
  // Store
  const item = useFormBuilderStore((s) => {
    const section = s.sections.sections.find((sec) => sec.id === sectionId);
    const content = section?.content.find((c) => c.id === itemId);
    return content && isFormTitleDescription(content) ? content : null;
  });

  const updateTitleDescription = useFormBuilderStore(
    (s) => s.updateTitleDescription,
  );
  const duplicateContent = useFormBuilderStore((s) => s.duplicateContent);
  const removeContent = useFormBuilderStore((s) => s.removeContent);

  // Contexts
  const { activeItem } = useBuilderDnd();
  const { isContentCollapsed } = useFormBuilderCollapse();
  const isItemBeingDragged = activeItem?.id === itemId;
  const isCollapsed = isContentCollapsed(itemId) || isItemBeingDragged;

  // Features
  const {
    getActiveTitleDescriptionFeatures,
    getAvailableTitleDescriptionFeatures,
    toggleTitleDescriptionFeature,
  } = useFormContentFeature();

  const activeFeatures = getActiveTitleDescriptionFeatures(itemId);
  const availableFeatures = getAvailableTitleDescriptionFeatures();

  // Handlers
  const handleTitleChange = useCallback(
    (title: string) => {
      updateTitleDescription(sectionId, itemId, { title });
    },
    [sectionId, itemId, updateTitleDescription],
  );

  const handleDescriptionChange = useCallback(
    (description: string) => {
      updateTitleDescription(sectionId, itemId, { description });
    },
    [sectionId, itemId, updateTitleDescription],
  );

  const handleDuplicate = useCallback(() => {
    duplicateContent(sectionId, itemId);
  }, [sectionId, itemId, duplicateContent]);

  const handleDelete = useCallback(() => {
    removeContent(sectionId, itemId);
  }, [sectionId, itemId, removeContent]);

  const handleToggleFeature = useCallback(
    (feature: FormTitleDescriptionFeature) => {
      toggleTitleDescriptionFeature(itemId, feature);
    },
    [itemId, toggleTitleDescriptionFeature],
  );

  if (!item) return null;

  const showDescription = activeFeatures.includes("description");

  return (
    <BuilderContentItemBaseCard
      id={id}
      itemId={itemId}
      sectionId={sectionId}
      itemType="title-description"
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
      {...dataAttibutes}
    >
      <BuilderItemTitleHeader
        title={item.title}
        description={showDescription ? item.description : undefined}
        onTitleChange={handleTitleChange}
        onDescriptionChange={
          showDescription ? handleDescriptionChange : undefined
        }
        titlePlaceholder="Título"
        descriptionPlaceholder="Descrição"
        isSelected={isSelected}
        isCollapsed={isCollapsed}
        themeColor={themeColor}
      />
    </BuilderContentItemBaseCard>
  );
};

export default BuilderTitleDescriptionCard;
