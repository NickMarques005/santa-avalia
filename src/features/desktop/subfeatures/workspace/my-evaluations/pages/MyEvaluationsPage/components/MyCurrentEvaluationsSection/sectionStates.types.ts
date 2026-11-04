import type { MyEvaluationsSection, MyEvaluationsSectionItem } from "@/features/evaluations/types/my-evaluations-section.types";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";

// Props comuns dos estados da seção. `now` vem de `useNow` no pai (rótulos relativos re-renderizam juntos).
export interface SectionStateProps {
  section: MyEvaluationsSection;
  now: number;
  onOpenEvaluation: (item: MyEvaluationsSectionItem) => void;
  onViewResponse: (item: MyEvaluationsSectionItem) => void;
  // Filtra a lista logo abaixo ("Ver agenda completa", "Ver minhas respostas").
  onShowStatus: (status: EvaluationStatus) => void;
}
