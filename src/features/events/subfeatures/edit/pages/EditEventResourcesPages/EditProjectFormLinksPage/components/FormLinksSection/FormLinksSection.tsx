import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import FormLinksControls from "../FormLinksControls/FormLinksControls";
import FormLinksGrid from "../FormLinksGrid/FormLinksGrid";
import FormLinksTable from "../FormLinksTable/FormLinksTable";
import { FilterControls, SearchInputControls, ViewToggleControls } from "@/shared/types/controls/control.types";
import {
  FormLinksAccessModeFilterValue,
  FormLinksMissingEvaluatorsFilterValue,
  FormLinksViewType,
} from "../../hooks/useFormLinksControls";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import styles from "./FormLinksSection.module.scss";

interface FormLinksSectionProps {
  items: SessionFormAssignmentItem[];
  total: number;
  totalCount: number;
  isFilterActive: boolean;
  isLoading?: boolean;
  searchControls: SearchInputControls;
  projectFilterSelected?: string;
  onProjectFilterChange: (selected: string[]) => void;
  projectOptions: { label: string; value: string }[];
  accessModeFilterControls: FilterControls<FormLinksAccessModeFilterValue>;
  viewToggleControls: ViewToggleControls<FormLinksViewType>;
  missingEvaluatorsFilterControls: FilterControls<FormLinksMissingEvaluatorsFilterValue>;
  columns: GridColDef<SessionFormAssignmentItem>[];
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedCount: number;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onClearSelection: () => void;
  onUnlinkSelected?: () => void;
  onSetAccessModeSelected?: (mode: FormLinksAccessModeFilterValue) => void;
  onUnlinkAll: () => void;
  onAddLinks: () => void;
  onOpenForm: (formId: string) => void;
  onEdit: (item: SessionFormAssignmentItem) => void;
  onRemove: (item: SessionFormAssignmentItem) => void;
  onViewDetails: (item: SessionFormAssignmentItem) => void;
  onViewProject: (item: SessionFormAssignmentItem) => void;
  isProjectPublished: (projectId: string) => boolean;
  canManageResources?: boolean;
}

const FormLinksSection: React.FC<FormLinksSectionProps> = ({
  items,
  total,
  totalCount,
  isFilterActive,
  isLoading,
  searchControls,
  projectFilterSelected,
  onProjectFilterChange,
  projectOptions,
  accessModeFilterControls,
  viewToggleControls,
  missingEvaluatorsFilterControls,
  columns,
  paginationModel,
  onPaginationModelChange,
  selectedCount,
  selectedIds,
  onToggleSelect,
  onClearSelection,
  onUnlinkSelected,
  onSetAccessModeSelected,
  onUnlinkAll,
  onAddLinks,
  onOpenForm,
  onEdit,
  onRemove,
  onViewDetails,
  onViewProject,
  isProjectPublished,
  canManageResources,
}) => {
  const viewMode = viewToggleControls.selected ?? "grid";

  return (
    <div className={styles.section}>
      <FormLinksControls
        totalCount={totalCount}
        searchControls={searchControls}
        projectFilterSelected={projectFilterSelected}
        onProjectFilterChange={onProjectFilterChange}
        projectOptions={projectOptions}
        accessModeFilterControls={accessModeFilterControls}
        viewToggleControls={viewToggleControls}
        missingEvaluatorsFilterControls={missingEvaluatorsFilterControls}
        selectedCount={selectedCount}
        onClearSelection={onClearSelection}
        onUnlinkSelected={onUnlinkSelected}
        onSetAccessModeSelected={onSetAccessModeSelected}
        onUnlinkAll={onUnlinkAll}
        onAddLinks={onAddLinks}
        canManageResources={canManageResources}
      />

      {viewMode === "list" ? (
        <FormLinksTable
          columns={columns}
          items={items}
          total={total}
          isFilterActive={isFilterActive}
          isLoading={isLoading}
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
        />
      ) : (
        <FormLinksGrid
          items={items}
          total={total}
          isFilterActive={isFilterActive}
          isLoading={isLoading}
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
          selectedIds={selectedIds}
          onToggleSelect={onToggleSelect}
          onOpenForm={onOpenForm}
          onEdit={onEdit}
          onRemove={onRemove}
          onViewDetails={onViewDetails}
          onViewProject={onViewProject}
          isProjectPublished={isProjectPublished}
        />
      )}
    </div>
  );
};

export default FormLinksSection;
