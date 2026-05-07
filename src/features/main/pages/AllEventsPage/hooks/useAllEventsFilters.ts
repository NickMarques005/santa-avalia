import { EventSortType, EventStatusFilter } from "@/shared/types/features/event/event-controls.types";
import { useSearchParam, useSetSearchParams } from "@/shared/hooks/params/useSearchParam";
import { enumParam } from "@/shared/lib/params/search-params.serializers";

const STATUS_VALUES = ["all", "in_progress", "upcoming", "completed"] as const;
const SORT_VALUES = ["dateAsc", "dateDesc", "nameAsc", "nameDesc", "members"] as const;

const statusParam = enumParam<EventStatusFilter>(STATUS_VALUES, "all");
const sortParam = enumParam<EventSortType>(SORT_VALUES, "dateAsc");

export interface UseAllEventsFiltersReturn {
  statusFilter: EventStatusFilter;
  sortBy: EventSortType;
  handleStatusChange: (value: EventStatusFilter) => void;
  handleSortChange: (value: EventSortType) => void;
}

export function useAllEventsFilters(): UseAllEventsFiltersReturn {
  const setParams = useSetSearchParams();

  const [statusFilter] = useSearchParam("status", statusParam);
  const [sortBy] = useSearchParam("sort", sortParam);

  /**
   * Ao trocar status, reseta page para 1 atomicamente na mesma navegação.
   * Não precisamos chamar resetPage() separado — é uma única entrada no histórico.
   */
  const handleStatusChange = (value: EventStatusFilter) => {
    setParams({
      status: statusParam.serialize(value),
      page: null, // volta para página 1
    });
  };

  const handleSortChange = (value: EventSortType) => {
    setParams({
      sort: sortParam.serialize(value),
      page: null,
    });
  };

  return { statusFilter, sortBy, handleStatusChange, handleSortChange };
}