import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import { formatScheduledDateTime } from "@/shared/utils/date/formatDate";

// Resolve qual dos 4 estados de agendamento mostrar no card, a partir do
// agregado de Evaluation.scheduledAt (ver edit-project.types.ts). Extraído
// do componente porque são 4 ramos mutuamente exclusivos — mais legível
// como função pura do que ternários encadeados no JSX.
export function getProjectPresentationLabel(
  project: EditProjectItem,
): string | null {
  const {
    nextScheduledEvaluationAt,
    presentedCount,
    evaluationsCount,
    lastPresentedAt,
  } = project;

  // Existe horário futuro marcado — é o que importa mostrar primeiro
  if (nextScheduledEvaluationAt) {
    return `Apresentação ${formatScheduledDateTime(nextScheduledEvaluationAt)}`;
  }

  const total = evaluationsCount ?? 0;
  const presented = presentedCount ?? 0;

  // Nada foi agendado ainda — não mostra nada aqui (cai no "Em Atenção")
  if (total === 0 || presented === 0) return null;

  // Todas as avaliações já passaram do horário marcado
  if (presented === total) {
    return lastPresentedAt
      ? `Apresentado ${formatScheduledDateTime(lastPresentedAt)}`
      : "Apresentado";
  }

  // Parcial: passou do horário de algumas, outras nem foram agendadas/ainda não chegou a vez
  return `${presented} de ${total} apresentadas`;
}