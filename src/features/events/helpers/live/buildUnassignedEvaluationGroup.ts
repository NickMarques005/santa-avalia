import type { Occurrence } from "@/shared/types/features/period/period.types";
import type {
  OccurrenceEvaluationGroup,
  OccurrenceProjectGroup,
} from "@/features/events/types/event.live.evaluation.types";
import { computeOccurrenceTemporalState } from "./occurrenceTemporalState";

const UNASSIGNED_SESSION_GROUP_ID = "unassigned";

// sessionMode "free" (RDN de Sessões) permite vínculo form×projeto sem
// EventSession designada — a avaliação fica liberada durante todo o
// EventPeriod. Como toda a UI do live event é montada em cima de
// OccurrenceEvaluationGroup, esses vínculos "órfãos" são embrulhados aqui num
// grupo sintético com uma Occurrence cobrindo o período inteiro, pra
// reaproveitar os mesmos cards/listas das sessões reais sem duplicar estados
// de UI. Quem consome decide se/onde renderiza esse grupo (ver plano —
// telas puramente sobre sessões agendadas, como a timeline por dia, não
// devem incluí-lo).
export function buildUnassignedEvaluationGroup(
  projects: OccurrenceProjectGroup[],
  period: { startsAt: string; endsAt: string },
  now: Date,
): OccurrenceEvaluationGroup | null {
  if (projects.length === 0) return null;

  const occurrence: Occurrence = {
    id: UNASSIGNED_SESSION_GROUP_ID,
    startsAt: period.startsAt,
    endsAt: period.endsAt,
    meta: { title: "Sem sessão" },
  };

  return {
    occurrence,
    temporalState: computeOccurrenceTemporalState(occurrence, now),
    projects,
    isUnassigned: true,
  };
}

export default buildUnassignedEvaluationGroup;
