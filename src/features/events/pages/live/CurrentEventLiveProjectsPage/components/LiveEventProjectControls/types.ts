import type { ActiveFilterPill } from "@/shared/components/filter/ActiveFilterPills/types";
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
  // Sessão escolhida no painel (uma por vez); a URL é a fonte — ver useSearchParamList.
  sessionFilterControls: { selected?: string; onChange: (value: string | undefined) => void };
  // ?sessionId= / ?projectId= já com nome: um pill removível por id (ver resolveLiveUrlTargets).
  targetPills: ActiveFilterPill[];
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
