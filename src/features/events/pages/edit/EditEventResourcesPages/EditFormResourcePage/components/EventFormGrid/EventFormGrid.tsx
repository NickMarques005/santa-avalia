import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbFileSearch } from "react-icons/tb";
import { GridPaginationModel } from "@mui/x-data-grid";
import { ProjectFormItem } from "@/features/form/types/form.item.types";
import ProjectFormsGridCard from "@/features/form/components/_cards/ProjectFormsGridCard";
import {
  getFormItemActions,
  handleFormItemAction,
  FormItemActionHandlers,
} from "../../constants/formItem.actions";

interface EventFormGridProps extends FormItemActionHandlers {
  items: ProjectFormItem[];
  isFilterActive?: boolean;
  onOpenItem?: (item: ProjectFormItem) => void;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

const EventFormGrid: React.FC<EventFormGridProps> = ({
  items,
  isFilterActive = false,
  onOpenItem,
  paginationModel,
  onPaginationModelChange,
  ...handlers
}) => {
  const totalPages = Math.max(
    1,
    Math.ceil(items.length / paginationModel.pageSize),
  );
  const pageItems = items.slice(
    paginationModel.page * paginationModel.pageSize,
    paginationModel.page * paginationModel.pageSize + paginationModel.pageSize,
  );

  return (
    <BaseGrid<ProjectFormItem>
      items={pageItems}
      isEmpty={items.length === 0}
      minCardWidth={280}
      maxColumns={4}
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
        <ProjectFormsGridCard
          form={form}
          onOpen={onOpenItem}
          actions={getFormItemActions()}
          onSelectAction={(value) =>
            handleFormItemAction(value, form, handlers)
          }
        />
      )}
    />
  );
};

export default EventFormGrid;
