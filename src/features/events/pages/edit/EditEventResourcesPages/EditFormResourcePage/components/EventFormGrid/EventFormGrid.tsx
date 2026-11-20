import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import { TbFileSearch } from "react-icons/tb";
import { GridPaginationModel } from "@mui/x-data-grid";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import ProjectFormsGridCard from "@/features/form/components/_cards/ProjectFormsGridCard";
import useFormsPresence from "@/features/form-builder/services/useFormsPresence.api";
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
  // Modo "publicar vários": motivo quando o formulário NÃO pode ser selecionado (undefined = pode).
  getSelectionDisabledReason?: (form: EditFormItem) => string | undefined;
  // Mantém os checkboxes visíveis (sem depender de hover) — usado no modo de publicação em lote.
  alwaysShowSelection?: boolean;
  selectionColor?: string;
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
  getSelectionDisabledReason,
  alwaysShowSelection,
  selectionColor,
  canManageResources = false,
  ...handlers
}) => {
  const totalPages = Math.max(1, Math.ceil(total / paginationModel.pageSize));
  const presence = useFormsPresence(items.map((form) => form.id));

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
      renderCard={(form) => {
        const disabledReason = getSelectionDisabledReason?.(form);
        return (
          <SelectableWrapper
            selected={!!selectedIds?.has(form.id)}
            onToggle={() => onToggleSelect?.(form.id)}
            ariaLabel={
              disabledReason
                ? `${form.title} não pode ser selecionado: ${disabledReason}`
                : `Selecionar ${form.title}`
            }
            disabled={!!disabledReason}
            disabledReason={disabledReason}
            alwaysVisible={alwaysShowSelection}
            checkboxColor={selectionColor}
          >
            <ProjectFormsGridCard
              form={form}
              presence={presence[form.id]}
              onOpen={onOpenItem}
              actions={getFormItemActions(canManageResources, form.status, form.sectionsCount, form)}
              onSelectAction={(value) =>
                handleFormItemAction(value, form, handlers)
              }
            />
          </SelectableWrapper>
        );
      }}
    />
  );
};

export default EventFormGrid;
