import type { FilterControls, SearchInputControls, SorterControls } from "@/shared/types/controls/control.types";
import type {
  LiveEventProjectFacets,
  LiveEventProjectSummary,
  LiveProjectScope,
  LiveProjectSortType,
  LiveProjectStateFilter,
} from "@/features/events/types/event.live.project.types";

export interface LiveEventProjectControlsProps {
  scopeControls: FilterControls<LiveProjectScope>;
  searchControls: SearchInputControls;
  disciplineFilterControls: FilterControls<string>;
  sessionFilterControls: FilterControls<string>;
  stateFilterControls: FilterControls<LiveProjectStateFilter>;
  sorterControls: SorterControls<LiveProjectSortType>;
  // opções dos dropdowns de disciplina/sessão — chegam com a listagem
  facets?: LiveEventProjectFacets;
  summary?: LiveEventProjectSummary;
  isFilterActive: boolean;
  onClearFilters: () => void;
  // Path de Recursos → Projetos (modo edição); só vem pra quem gerencia recursos.
  manageProjectsTo?: string;
}
