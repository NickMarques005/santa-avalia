
import { useSearchParam, useSetSearchParams } from "@/shared/hooks/params/useSearchParam";
import { enumParam, stringParam } from "@/shared/lib/params/search-params.serializers";
import { ProjectSortType } from "@/shared/types/features/project/project-controls.types";

const SORT_VALUES = [
  "dateDesc",
  "dateAsc",
  "nameAsc",
  "nameDesc",
  "gradeDesc",
  "gradeAsc",
] as const;

const sortParam = enumParam<ProjectSortType>(SORT_VALUES, "dateDesc");

// eventIds é uma lista serializada como CSV na URL: ?events=evt-001,evt-002
// Quando vier do backend, este valor vai direto como parâmetro de query.
const eventsParam = stringParam("");

export interface UseAllProjectsFiltersReturn {
  sortBy: ProjectSortType;
  selectedEventIds: string[];
  handleSortChange: (value: ProjectSortType) => void;
  handleEventFilterChange: (eventIds: string[]) => void;
}

export function useAllProjectsFilters(): UseAllProjectsFiltersReturn {
  const setParams = useSetSearchParams();

  const [sortBy] = useSearchParam("sort", sortParam);
  const [eventsRaw] = useSearchParam("events", eventsParam);

  // Deserializa CSV → array (filtra strings vazias)
  const selectedEventIds = eventsRaw
    ? eventsRaw.split(",").filter(Boolean)
    : [];

  const handleSortChange = (value: ProjectSortType) => {
    setParams({
      sort: sortParam.serialize(value),
      page: null,
    });
  };

  const handleEventFilterChange = (eventIds: string[]) => {
    setParams({
      events: eventIds.length > 0 ? eventIds.join(",") : null,
      page: null,
    });
  };

  return {
    sortBy,
    selectedEventIds,
    handleSortChange,
    handleEventFilterChange,
  };
}