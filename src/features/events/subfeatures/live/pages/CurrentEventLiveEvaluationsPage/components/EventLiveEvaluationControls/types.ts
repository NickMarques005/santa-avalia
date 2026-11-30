import type { ActiveFilterPill } from "@/shared/components/filter/ActiveFilterPills/types";
import type { FilterControls, SearchInputControls } from "@/shared/types/controls/control.types";
import type { LiveEvaluationStatusFilter } from "@/features/events/types/event.live.evaluation.types";
import type { LiveEventProjectFacets } from "@/features/events/types/event.live.project.types";

export interface EventLiveEvaluationControlsProps {
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<LiveEvaluationStatusFilter>;
  disciplineFilterControls: FilterControls<string>;
  // Sessão escolhida no painel (uma por vez); a URL é a fonte — ver useSearchParamList.
  sessionFilterControls: { selected?: string; onChange: (value: string | undefined) => void };
  // ?sessionId= / ?projectId= já com nome: um pill removível por id (ver resolveLiveUrlTargets).
  targetPills: ActiveFilterPill[];
  // opções dos dropdowns de disciplina/sessão — chegam com a listagem
  facets?: LiveEventProjectFacets;
  // ?evaluationId= (link de atividade): pill próprio, fora do contador do painel
  evaluationPill?: ActiveFilterPill;
  isFilterActive: boolean;
  onClearFilters: () => void;
  allExpanded: boolean;
  onToggleExpandAll: () => void;
}
