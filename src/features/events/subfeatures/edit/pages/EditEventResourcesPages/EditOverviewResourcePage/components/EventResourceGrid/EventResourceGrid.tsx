import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbListSearch } from "react-icons/tb";
import EventResourceGridCard from "./components/EventResourceGridCard";
import { ResourceOverviewItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { ResourceItemActionHandlers } from "../../constants/resourceItem.actions";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";

interface EventResourceGridProps extends ResourceItemActionHandlers {
  items: ResourceOverviewItem[];
  isFilterActive?: boolean;
  onOpenItem?: (item: ResourceOverviewItem) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
}

const EventResourceGrid: React.FC<EventResourceGridProps> = ({
  items,
  isFilterActive,
  onOpenItem,
  currentPage,
  totalPages,
  onPageChange,
  selectedIds,
  onToggleSelect,
  ...actionHandlers
}) => (
  <BaseGrid<ResourceOverviewItem>
    items={items}
    renderCard={(item) => (
      <SelectableWrapper
        selected={!!selectedIds?.has(item.id)}
        onToggle={() => onToggleSelect?.(item.id)}
        ariaLabel={`Selecionar ${item.name}`}
      >
        <EventResourceGridCard
          item={item}
          onOpen={onOpenItem}
          {...actionHandlers}
        />
      </SelectableWrapper>
    )}
    minCardWidth={240}
    gap={16}
    usePagination
    currentPage={currentPage}
    totalPages={totalPages}
    onPageChange={onPageChange}
    isEmpty={items.length === 0}
    emptyComponent={
      <EmptyStateFallback
        title="Nenhum recurso encontrado"
        description={
          isFilterActive
            ? "Tente ajustar os filtros de busca."
            : "Nenhum recurso cadastrado neste evento ainda."
        }
        icon={<TbListSearch size={36} color="#cbd5e1" />}
        size="small"
        showCircularBackground
        centered
      />
    }
  />
);

export default EventResourceGrid;
