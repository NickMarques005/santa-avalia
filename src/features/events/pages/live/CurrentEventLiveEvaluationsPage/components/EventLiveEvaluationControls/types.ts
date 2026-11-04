import type { FilterControls, SearchInputControls } from "@/shared/types/controls/control.types";
import type {
  LiveEvaluationStatusFilter,
  LiveEvaluationsScope,
} from "@/features/events/types/event.live.evaluation.types";
import type { LiveEventProjectFacets } from "@/features/events/types/event.live.project.types";

export interface EventLiveEvaluationControlsProps {
  scopeControls: FilterControls<LiveEvaluationsScope>;
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<LiveEvaluationStatusFilter>;
  disciplineFilterControls: FilterControls<string>;
  sessionFilterControls: FilterControls<string>;
  // opções dos dropdowns de disciplina/sessão — chegam com a listagem
  facets?: LiveEventProjectFacets;
  // false = o usuário só enxerga as próprias avaliações: o seletor Minhas/Todas não faz sentido.
  canViewAll?: boolean;
  // filtros vindos da URL (?projectId=, ?evaluationId=): um chip com x por filtro, pra remover só ele
  urlFilters?: { label: string; onClear: () => void }[];
  isFilterActive: boolean;
  onClearFilters: () => void;
  allExpanded: boolean;
  onToggleExpandAll: () => void;
}
