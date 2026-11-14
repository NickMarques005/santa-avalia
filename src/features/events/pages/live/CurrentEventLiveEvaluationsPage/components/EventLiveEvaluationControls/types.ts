import type { FilterControls, SearchInputControls } from "@/shared/types/controls/control.types";
import type { LiveEvaluationStatusFilter } from "@/features/events/types/event.live.evaluation.types";
import type { LiveEventProjectFacets } from "@/features/events/types/event.live.project.types";

export interface EventLiveEvaluationControlsProps {
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<LiveEvaluationStatusFilter>;
  disciplineFilterControls: FilterControls<string>;
  sessionFilterControls: FilterControls<string>;
  // opções dos dropdowns de disciplina/sessão — chegam com a listagem
  facets?: LiveEventProjectFacets;
  // filtros vindos da URL (?projectId=, ?evaluationId=): um chip com x por filtro, pra remover só ele
  urlFilters?: { label: string; onClear: () => void }[];
  isFilterActive: boolean;
  onClearFilters: () => void;
  allExpanded: boolean;
  onToggleExpandAll: () => void;
}
