import React, { useCallback } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { isFormTitleDescription } from "@/features/form/types/form-content.types";
import { BuilderTitleDescriptionCardProps } from "./types";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import BuilderContentItemBaseCard from "../BuilderContentItemBaseCard";
import BuilderItemTitleHeader from "../_pieces/BuilderItemTitleHeader";
import { FormTitleDescriptionFeature } from "@/features/form/types/form-feature.types";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";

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

  // Awareness por campo (título vs. descrição) — feature nova da Fase 3.
  // O card-base (BuilderContentItemBaseCard) já publica presença em nível
  // de item via `isSelected`; aqui só enriquecemos com o campo específico
  // enquanto o usuário está de fato editando texto, revertendo pro nível
  // de item (ou limpando, se não mais selecionado) ao sair do campo.
  const { entriesByObject: awarenessEntries, setFocusedItem } = useFormBuilderYjs();
  const presenceEntries = awarenessEntries.get(itemId) ?? [];
  const titleEditors = presenceEntries.filter((entry) => entry.field === "title");
  const descriptionEditors = presenceEntries.filter(
    (entry) => entry.field === "description",
  );
  const handleTitleFocusChange = useCallback(
    (isFocused: boolean) => {
      setFocusedItem(
        isFocused
          ? { type: "title-description", id: itemId, field: "title" }
          : isSelected
            ? { type: "title-description", id: itemId }
            : undefined,
      );
    },
    [itemId, isSelected, setFocusedItem],
  );
  const handleDescriptionFocusChange = useCallback(
    (isFocused: boolean) => {
      setFocusedItem(
        isFocused
          ? { type: "title-description", id: itemId, field: "description" }
          : isSelected
            ? { type: "title-description", id: itemId }
            : undefined,
      );
    },
    [itemId, isSelected, setFocusedItem],
  );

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
        onTitleFocusChange={handleTitleFocusChange}
        onDescriptionFocusChange={
          showDescription ? handleDescriptionFocusChange : undefined
        }
        titleEditors={titleEditors}
        descriptionEditors={showDescription ? descriptionEditors : []}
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
