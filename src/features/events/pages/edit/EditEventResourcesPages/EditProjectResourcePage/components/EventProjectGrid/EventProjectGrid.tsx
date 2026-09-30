import React from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbFolderSearch } from "react-icons/tb";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import EditProjectGridCard from "../EditProjectGridCard/EditProjectGridCard";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import { ProjectItemActionHandlers } from "../../constants/projectItem.actions";

interface EventProjectGridProps extends ProjectItemActionHandlers {
  items: EditProjectItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  onOpenItem?: (project: EditProjectItem) => void;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  // Modo "publicar vários": motivo quando o projeto NÃO pode ser selecionado (undefined = pode).
  getSelectionDisabledReason?: (project: EditProjectItem) => string | undefined;
  // Mantém os checkboxes visíveis (sem depender de hover) — usado no modo de publicação em lote.
  alwaysShowSelection?: boolean;
  selectionColor?: string;
  canManageResources?: boolean;
}

const EventProjectGrid: React.FC<EventProjectGridProps> = ({
  items,
  total,
  isFilterActive,
  isLoading = false,
  onOpenItem,
  paginationModel,
  onPaginationModelChange,
  selectedIds,
  onToggleSelect,
  getSelectionDisabledReason,
  alwaysShowSelection,
  selectionColor,
  canManageResources,
  ...actionHandlers
}) => {
  const totalPages = Math.max(1, Math.ceil(total / paginationModel.pageSize));

  return (
  <BaseGrid<EditProjectItem>
    items={items}
    initialLoading={isLoading}
    initialLoadingComponent={<SkeletonCardGrid gridGap={16} cardMinWidth={260} cardHeight={285} />}
    renderCard={(project) => {
      const disabledReason = getSelectionDisabledReason?.(project);
      return (
        <SelectableWrapper
          selected={!!selectedIds?.has(project.id)}
          onToggle={() => onToggleSelect?.(project.id)}
          ariaLabel={
            disabledReason
              ? `${project.name} não pode ser selecionado: ${disabledReason}`
              : `Selecionar ${project.name}`
          }
          disabled={!!disabledReason}
          disabledReason={disabledReason}
          alwaysVisible={alwaysShowSelection}
          checkboxColor={selectionColor}
        >
          <EditProjectGridCard
            project={project}
            onOpen={onOpenItem}
            canManageResources={canManageResources}
            {...actionHandlers}
          />
        </SelectableWrapper>
      );
    }}
    minCardWidth={260}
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
        title="Nenhum projeto encontrado"
        description={
          isFilterActive
            ? "Tente ajustar os filtros de busca."
            : "Nenhum projeto cadastrado neste evento ainda."
        }
        icon={<TbFolderSearch size={36} color="#cbd5e1" />}
        size="small"
        showCircularBackground
        centered
      />
    }
  />
  );
};

export default EventProjectGrid;
