import { formatDistanceToNowStrict, isPast, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { IconType } from "react-icons";
import { LuCircleDashed, LuUserX } from "react-icons/lu";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { evaluationStatusColors } from "@/features/evaluations/constants/evaluationStatusColor.config";
import { EVALUATION_STATUS_ICON } from "@/features/evaluations/constants/evaluationStatusIcon.config";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import type { EvaluationStatus } from "@/shared/types/evaluation/evaluation.types";
import type { EvaluationRowActionType } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditEvaluationResourcePage/constants/evaluationItem.actions";
import type { LiveEvaluationSummary } from "@/features/events/types/event.live.evaluation.types";

export const STATUS_LABELS: Record<EvaluationStatus, string> = {
  scheduled: "Agendada",
  available: "Disponível",
  overdue: "Atrasada",
  in_progress: "Em andamento",
  completed: "Concluída",
  not_evaluated: "Não avaliada",
  no_show: "Grupo não compareceu",
};

// "Atrasada há 1 dia" — o prazo é o fim da sessão do vínculo; sem prazo passado (ex.: sem sessão), só "Atrasada".
export const overdueLabel = (dueAt?: string | null) =>
  dueAt && isPast(parseISO(dueAt))
    ? `Atrasada há ${formatDistanceToNowStrict(parseISO(dueAt), { locale: ptBR })}`
    : STATUS_LABELS.overdue;

// "Atualizada ontem 19:58" / "Atualizada 5 min atrás" (o texto relativo já vem com "atrás"/"Ontem").
export const activityLabel = (iso: string) => {
  const relative = formatRelativeTimeFromNow(iso);
  return `Atualizada ${relative.charAt(0).toLowerCase()}${relative.slice(1)}`;
};

// Ainda não terminou: pode ser bloqueada/desbloqueada ou marcada como "não compareceu".
export const OPEN_STATUSES: readonly EvaluationStatus[] = ["scheduled", "available", "overdue", "in_progress"];

// "Não compareceu" do PRÓPRIO avaliador (sem gestão — a gestão já tem nas ações de gestão): enquanto ele pode
// responder (janela aberta, sem bloqueio). O backend aplica a mesma guarda do autosave.
export const getSelfNoShowAction = (
  evaluation: { status: EvaluationStatus; lockedAt?: string | null },
): ActionDropdownOption<EvaluationRowActionType>[] =>
  ["available", "overdue", "in_progress"].includes(evaluation.status) && !evaluation.lockedAt
    ? [{ label: "Marcar não compareceu", value: "noShow", icon: LuUserX, variant: "danger" }]
    : [];

// Só estas têm respostas para mostrar (rascunho do autosave ou envio final).
export const VIEWABLE_STATUSES: readonly EvaluationStatus[] = ["in_progress", "completed"];

// Uma ação sobre uma ou mais avaliações (linha do avaliador = 1; linha do vínculo = em lote). As de gestão vêm de
// `getEvaluationManageActions` (mesma regra da página de edição).
export type OnEvaluationAction = (
  action: EvaluationRowActionType,
  evaluations: LiveEvaluationSummary[],
  evaluatorName?: string,
) => void;

// Status do VÍNCULO (form × projeto) como um todo — junta as avaliações de todos os avaliadores, diferente do status de
// cada avaliação. "partial" = parte já enviada e o resto ainda não começou (ou ficou sem nota no encerramento).
export type AssignmentProgressStatus = "completed" | "in_progress" | "overdue" | "partial" | Exclude<
  EvaluationStatus,
  "completed" | "in_progress" | "overdue"
>;

export interface AssignmentProgressCounts {
  total: number;
  completed: number;
  /** Não compareceu / não avaliado: finalizadas sem nota. */
  noGrade: number;
  inProgress: number;
  overdue: number;
}

// Finalizada = nada mais a fazer: com nota (completed) ou sem nota (no_show / not_evaluated).
export const isFinishedStatus = (status?: EvaluationStatus | null) =>
  status === "completed" || status === "no_show" || status === "not_evaluated";

const ASSIGNMENT_STATUS_LABELS: Record<AssignmentProgressStatus, string> = {
  ...STATUS_LABELS,
  partial: "Incompleta",
  no_show: "Não compareceu",
};

const ASSIGNMENT_STATUS_ICONS: Record<AssignmentProgressStatus, IconType> = {
  ...EVALUATION_STATUS_ICON,
  partial: LuCircleDashed,
};

export const ASSIGNMENT_STATUS_COLORS: Record<AssignmentProgressStatus, { text: string; bg: string }> = {
  ...(evaluationStatusColors as Record<EvaluationStatus, { text: string; bg: string }>),
  partial: { text: "#0e7490", bg: "#cffafe" },
};

// Prioridade: tudo enviado → alguém respondendo agora → atraso → parte enviada → o status comum de quem falta.
export const getAssignmentProgressStatus = (
  counts: AssignmentProgressCounts,
  aggregateStatus: EvaluationStatus,
): AssignmentProgressStatus => {
  const finished = counts.completed + counts.noGrade;
  if (counts.total > 0 && finished >= counts.total) return counts.completed > 0 ? "completed" : aggregateStatus;
  if (counts.inProgress > 0) return "in_progress";
  if (counts.overdue > 0) return "overdue";
  if (finished > 0) return "partial";
  return aggregateStatus;
};

// Rótulo curto (badge) + detalhe com as contagens (tooltip/aria).
export const describeAssignmentProgress = (
  status: AssignmentProgressStatus,
  counts: AssignmentProgressCounts,
  dueAt?: string | null,
) => {
  const label = status === "overdue" ? overdueLabel(dueAt) : ASSIGNMENT_STATUS_LABELS[status];
  const parts = [`${counts.completed} de ${counts.total} ${counts.total === 1 ? "avaliação enviada" : "avaliações enviadas"}`];
  if (counts.noGrade > 0) parts.push(`${counts.noGrade} sem nota (não compareceu)`);
  if (counts.inProgress > 0) parts.push(`${counts.inProgress} em andamento`);
  if (counts.overdue > 0) parts.push(`${counts.overdue} ${counts.overdue === 1 ? "atrasada" : "atrasadas"}`);
  return { label, detail: `${label} — ${parts.join(" · ")}`, Icon: ASSIGNMENT_STATUS_ICONS[status] };
};

// Texto do aviso de bloqueio (o cadeado sozinho não deixa claro). `all`: todas as avaliações abertas do vínculo.
export const lockWarningDescription = (reason: LiveEvaluationSummary["lockReason"], all: boolean) => {
  if (reason === "form_revision") {
    return all
      ? "O formulário está em ajuste: as respostas de todas as avaliações ficam pausadas até a revisão ser publicada."
      : "O formulário está em ajuste: as respostas ficam pausadas até a revisão ser publicada.";
  }
  if (reason === "project_unpublished") {
    return "O projeto foi retirado do evento: as respostas ficam bloqueadas e as notas já dadas são mantidas.";
  }
  return all
    ? "Nenhum avaliador consegue editar as respostas até alguém da gestão desbloquear."
    : "O avaliador não consegue editar as respostas até alguém da gestão desbloquear.";
};
