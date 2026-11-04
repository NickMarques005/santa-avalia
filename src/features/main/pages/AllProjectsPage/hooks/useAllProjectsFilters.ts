import { useSearchParam, useSetSearchParams } from "@/shared/hooks/params/useSearchParam";
import { enumParam, stringParam } from "@/shared/lib/params/search-params.serializers";
import { ProjectSortType } from "@/features/projects/types/project-controls.types";

// `gradeDesc/gradeAsc` continuam válidos no TIPO e na URL (link antigo/compartilhado), mas a UI não os oferece:
// a ordenação por nota só existe dentro de UM evento com resultados publicados (aba Projetos do evento). Na lista
// geral a API aplica `dateDesc` e informa a ordenação aplicada em `meta.sort` — a tela alinha o select a ela.
const SORT_VALUES = [
  "dateDesc",
  "dateAsc",
  "nameAsc",
  "nameDesc",
  "gradeDesc",
  "gradeAsc",
] as const;

const sortParam = enumParam<ProjectSortType>(SORT_VALUES, "dateDesc");

// Eventos selecionados: lista de SLUGS serializada como CSV na URL (?events=feira-2026-a1b2c3d4,hackathon-e5f6a7b8).
// Vai direto como `events` da API.
const eventsParam = stringParam("");

// Disciplina filtrada: id vindo do detalhe do projeto (?discipline=<id>). Vai direto como `discipline` da API.
const disciplineParam = stringParam("");

export interface UseAllProjectsFiltersReturn {
  sortBy: ProjectSortType;
  selectedEventSlugs: string[];
  disciplineId: string;
  handleSortChange: (value: ProjectSortType) => void;
  handleEventFilterChange: (eventSlugs: string[]) => void;
  handleDisciplineClear: () => void;
}

export function useAllProjectsFilters(): UseAllProjectsFiltersReturn {
  const setParams = useSetSearchParams();

  const [sortBy] = useSearchParam("sort", sortParam);
  const [eventsRaw] = useSearchParam("events", eventsParam);
  const [disciplineId] = useSearchParam("discipline", disciplineParam);

  // Deserializa CSV → array (filtra strings vazias)
  const selectedEventSlugs = eventsRaw
    ? eventsRaw.split(",").filter(Boolean)
    : [];

  const handleSortChange = (value: ProjectSortType) => {
    setParams({
      sort: sortParam.serialize(value),
      page: null,
    });
  };

  const handleEventFilterChange = (eventSlugs: string[]) => {
    setParams({
      events: eventSlugs.length > 0 ? eventSlugs.join(",") : null,
      page: null,
    });
  };

  const handleDisciplineClear = () => {
    setParams({ discipline: null, page: null });
  };

  return {
    sortBy,
    selectedEventSlugs,
    disciplineId,
    handleSortChange,
    handleEventFilterChange,
    handleDisciplineClear,
  };
}
