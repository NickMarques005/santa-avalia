import React from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";
import { IoDocumentAttachOutline } from "react-icons/io5";
import ProjectFormAssignmentCard from "@/features/events/components/ProjectFormAssignmentCard";
import { toProjectFormAssignmentView } from "@/features/form/helpers/mapEventFormAssignmentItem.helper";
import type { SessionFormAssignmentItem } from "@/features/events/types/edit/session/session-assignable-item.types";

interface FormLinksGridProps {
  items: SessionFormAssignmentItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onOpenForm: (formId: string) => void;
  onEdit: (item: SessionFormAssignmentItem) => void;
  onRemove: (item: SessionFormAssignmentItem) => void;
  onViewDetails: (item: SessionFormAssignmentItem) => void;
  onViewProject: (item: SessionFormAssignmentItem) => void;
  isProjectPublished: (projectId: string) => boolean;
}

const FormLinksGrid: React.FC<FormLinksGridProps> = ({
  items,
  total,
  isFilterActive,
  isLoading = false,
  paginationModel,
  onPaginationModelChange,
  selectedIds,
  onToggleSelect,
  onOpenForm,
  onEdit,
  onRemove,
  onViewDetails,
  onViewProject,
  isProjectPublished,
}) => {
  const totalPages = Math.max(1, Math.ceil(total / paginationModel.pageSize));

  return (
    <BaseGrid<SessionFormAssignmentItem>
      items={items}
      initialLoading={isLoading}
      initialLoadingComponent={
        <SkeletonCardGrid gridGap={16} cardMinWidth={220} cardHeight={260} />
      }
      renderCard={(item) => (
        <SelectableWrapper
          key={item.assignmentId}
          selected={!!selectedIds?.has(item.assignmentId)}
          onToggle={() => onToggleSelect?.(item.assignmentId)}
          ariaLabel={`Selecionar vínculo ${item.projectName} × ${item.formTitle}`}
        >
          <ProjectFormAssignmentCard
            view={toProjectFormAssignmentView(item)}
            projectName={item.projectName}
            projectAvatarUrl={item.projectAvatarUrl}
            onOpen={onOpenForm}
            onEdit={() => onEdit(item)}
            onRemove={() => onRemove(item)}
            onViewDetails={() => onViewDetails(item)}
            onViewProject={() => onViewProject(item)}
            actionsDisabled={isProjectPublished(item.projectId)}
          />
        </SelectableWrapper>
      )}
      minCardWidth={220}
      gap={16}
      usePagination
      currentPage={paginationModel.page + 1}
      totalPages={totalPages}
      onPageChange={(page) =>
        onPaginationModelChange({ ...paginationModel, page: page - 1 })
      }
      isEmpty={items.length === 0}
      emptyComponent={
        <EmptyStateFallback
          title="Nenhum vínculo encontrado"
          description={
            isFilterActive
              ? "Tente ajustar os filtros de busca."
              : "Nenhum formulário vinculado a um projeto neste evento ainda."
          }
          icon={<IoDocumentAttachOutline size={36} color="#cbd5e1" />}
          size="small"
          showCircularBackground
          centered
        />
      }
    />
  );
};

export default FormLinksGrid;
