import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SkeletonFormTemplateGridCard from "@/shared/components/feedback/skeleton/card/form/SkeletonFormTemplateGridCard";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";
import styles from "./FormTemplateGrid.module.scss";
import { FormTemplateGridProps } from "./types";
import EmptyFormTemplateFallback from "../EmptyFormTemplateFallback";
import FormTemplateGridCard from "@/features/form/components/_cards/FormTemplateGridCard";
import { manageFormTemplatesDropdownOptions } from "@/features/templates/constants/manageFormTemplatesDropdown.options";
import { canArchiveOrDeleteTemplate, canEditTemplate } from "@/features/templates/helpers/templatePermission.helper";

const FormTemplateGrid: React.FC<FormTemplateGridProps> = ({
  formTemplates,
  onMenuAction,
  isLoading = false,
  currentUserId,
  isAdmin = false,
  currentPage,
  totalPages,
  onPageChange,
  selectionMode = false,
  selectedIds,
  onToggleSelect,
}) => {
  const getCardActions = (template: (typeof formTemplates)[number]) => {
    const canEdit = canEditTemplate(template, currentUserId, isAdmin);
    const canArchiveOrDelete = canArchiveOrDeleteTemplate(template, currentUserId, isAdmin);
    return manageFormTemplatesDropdownOptions.filter((option) => {
      if (option.value === "edit") return canEdit;
      if (option.value === "archive" || option.value === "delete") return canArchiveOrDelete;
      return true;
    });
  };

  return (
    <BaseGrid
      items={formTemplates}
      renderCard={(template) => {
        const card = (
          <FormTemplateGridCard
            key={template.id}
            formTemplate={template}
            className={styles.card}
            onOpen={() => onMenuAction("view", template)}
            actions={getCardActions(template)}
            onSelectAction={(value) => onMenuAction(value as never, template)}
          />
        );

        if (!selectionMode) return card;

        return (
          <SelectableWrapper
            selected={!!selectedIds?.has(template.id)}
            onToggle={() => onToggleSelect?.(template.id)}
            ariaLabel={`Selecionar ${template.title}`}
          >
            {card}
          </SelectableWrapper>
        );
      }}
      isEmpty={formTemplates.length === 0}
      emptyComponent={<EmptyFormTemplateFallback />}
      initialLoading={isLoading}
      wrapperClassName={styles.wrapper}
      className={styles.grid}
      minCardWidth={240}
      gap={16}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={16}
          cardMinWidth={240}
          SkeletonRenderer={<SkeletonFormTemplateGridCard />}
          gridClassName={styles.grid}
        />
      }
    />
  );
};

export default FormTemplateGrid;
