import { Form } from "@/features/form/types/form.types";
import { FormAssignment } from "@/features/form/types/form-assignment.types";
import { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";
import { Project, ProjectGroupMember } from "@/features/projects/types/project.types";
import { Occurrence } from "@/shared/types/features/period/period.types";
import { Evaluation } from "./evaluation.types";

// Resumo leve do evento — só o que o popover/timer da avaliação precisa,
// não a EventLiveData inteira (evita acoplar o bundle de avaliação ao
// domínio pesado do evento ao vivo).
export interface EvaluationEventSummary {
  id: string;
  name: string;
  slug?: string;
  // Usada como fundo do card de evento do EvaluationInfoPopover.
  imageUrl?: string | null;
  // Janela geral do evento (todas as sessões) — usada pelo card de evento do
  // EvaluationInfoPopover, diferente da janela da sessão atual (occurrence).
  startsAt: string;
  endsAt: string;
  // Fim efetivo do evento em andamento — usado como fallback do timer quando
  // o FormAssignment não tem sessão vinculada (occurrence null).
  effectiveEndAt: string;
}

// Avaliador atribuído + progresso dele nesse vínculo — hasCompleted não
// existe em FormAssignedEvaluator (que é usado fora do contexto de uma
// avaliação específica); aqui no bundle enriquecido já vem calculado a
// partir da Evaluation desse avaliador pro mesmo formAssignment.
export interface EvaluationAssignedEvaluatorSummary extends FormAssignedEvaluator {
  hasCompleted: boolean;
}

// Bundle completo que MakeEvaluationPage/ViewEvaluationPage/EvaluationResultsPage
// precisam pra renderizar — o formato que um GET .../evaluations/:id
// "enriquecido" (joins já resolvidos) devolveria no backend real.
export interface EvaluationDetailBundle {
  evaluation: Evaluation;
  form: Form;
  event: EvaluationEventSummary | null;
  project: Project;
  formAssignment: FormAssignment;
  occurrence: Occurrence | null;
  teamMembers: ProjectGroupMember[];
  assignedEvaluators: EvaluationAssignedEvaluatorSummary[];
}
