import { EventSortType, PublicEventStatusFilter } from "@/features/events/types/event-controls.types";
import { useSearchParam, useSetSearchParams } from "@/shared/hooks/params/useSearchParam";
import { enumParam } from "@/shared/lib/params/search-params.serializers";

const STATUS_VALUES = ["all", "in_progress", "upcoming", "completed"] as const;
const SORT_VALUES = ["eventDate", "dateAsc", "dateDesc", "nameAsc", "nameDesc", "members"] as const;

const statusParam = enumParam<PublicEventStatusFilter>(STATUS_VALUES, "all");
// `eventDate` (padrão da API): em andamento → próximos → encerrados. É o "Mais próximos" da tela.
const sortParam = enumParam<EventSortType>(SORT_VALUES, "eventDate");

export interface UseAllEventsFiltersReturn {
  statusFilter: PublicEventStatusFilter;
  sortBy: EventSortType;
  handleStatusChange: (value: PublicEventStatusFilter) => void;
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
  const handleStatusChange = (value: PublicEventStatusFilter) => {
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