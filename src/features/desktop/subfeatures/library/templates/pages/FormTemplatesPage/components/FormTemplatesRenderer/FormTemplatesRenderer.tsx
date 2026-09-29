import React from "react";
import MobileFormTemplateList from "../MobileFormTemplateList/MobileFormTemplateList";
import FormTemplateGrid from "../FormTemplateGrid/FormTemplateGrid";
import { FormTemplatesRendererProps } from "./types";

const FormTemplatesRenderer: React.FC<FormTemplatesRendererProps> = ({
  formTemplates,
  isTabletDown,
  onMenuAction,
  isLoading,
  currentUserId,
  isAdmin,
  currentPage,
  totalPages,
  onPageChange,
  selectionMode,
  selectedIds,
  onToggleSelect,
}) => {
  if (isTabletDown) {
    return (
      <MobileFormTemplateList
        formTemplates={formTemplates}
        onMenuAction={onMenuAction}
        isLoading={isLoading}
        currentUserId={currentUserId}
        isAdmin={isAdmin}
      />
    );
  }

  return (
    <FormTemplateGrid
      formTemplates={formTemplates}
      onMenuAction={onMenuAction}
      isLoading={isLoading}
      currentUserId={currentUserId}
      isAdmin={isAdmin}
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      selectionMode={selectionMode}
      selectedIds={selectedIds}
      onToggleSelect={onToggleSelect}
    />
  );
};

export default FormTemplatesRenderer;
