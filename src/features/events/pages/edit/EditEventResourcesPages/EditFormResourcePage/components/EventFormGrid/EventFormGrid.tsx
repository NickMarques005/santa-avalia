import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import { TbFileSearch } from "react-icons/tb";
import { GridPaginationModel } from "@mui/x-data-grid";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import ProjectFormsGridCard from "@/features/form/components/_cards/ProjectFormsGridCard";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";
import {
  getFormItemActions,
  handleFormItemAction,
  FormItemActionHandlers,
} from "../../constants/formItem.actions";

interface EventFormGridProps extends FormItemActionHandlers {
  items: EditFormItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  onOpenItem?: (item: EditFormItem) => void;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  canManageResources?: boolean;
}

// `items` já vem só com a página atual (busca real via useListEventForms,
// server-side) — diferente de Disciplinas na Fase A, nada de re-fatiar aqui.
const EventFormGrid: React.FC<EventFormGridProps> = ({
  items,
  total,
  isFilterActive = false,
  isLoading = false,
  onOpenItem,
  paginationModel,
  onPaginationModelChange,
  selectedIds,
  onToggleSelect,
  canManageResources = false,
  ...handlers
}) => {
  const totalPages = Math.max(1, Math.ceil(total / paginationModel.pageSize));

  return (
    <BaseGrid<EditFormItem>
      items={items}
      isEmpty={items.length === 0}
      initialLoading={isLoading}
      initialLoadingComponent={
        <SkeletonCardGrid gridGap={16} cardMinWidth={280} cardHeight={285} />
      }
      minCardWidth={280}
      maxColumns={5}
      gap={16}
      usePagination
      currentPage={paginationModel.page + 1}
      totalPages={totalPages}
      onPageChange={(page) =>
        onPaginationModelChange({ ...paginationModel, page: page - 1 })
      }
      emptyComponent={
        <EmptyStateFallback
          title="Nenhum formulário encontrado"
          description={
            isFilterActive
              ? "Tente ajustar os filtros de busca."
              : "Nenhum formulário cadastrado neste evento ainda."
          }
          icon={<TbFileSearch size={36} color="#cbd5e1" />}
          size="small"
          showCircularBackground
          centered
        />
      }
      renderCard={(form) => (
        <SelectableWrapper
          selected={!!selectedIds?.has(form.id)}
          onToggle={() => onToggleSelect?.(form.id)}
          ariaLabel={`Selecionar ${form.title}`}
        >
          <ProjectFormsGridCard
            form={form}
            onOpen={onOpenItem}
            actions={getFormItemActions(canManageResources, form.status)}
            onSelectAction={(value) =>
              handleFormItemAction(value, form, handlers)
            }
          />
        </SelectableWrapper>
      )}
    />
  );
};

export default EventFormGrid;
