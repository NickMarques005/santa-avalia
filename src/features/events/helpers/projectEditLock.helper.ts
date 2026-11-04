import { format } from "date-fns";
import type { EventSettings } from "@/features/events/types/event.settings.types";

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

// Espelha o backend (`projectEditLock.helper`): prazo só com data vale até o FIM desse dia em Brasília
// (UTC-3, sem horário de verão); com data e hora vale naquele instante. O servidor recusa de qualquer forma (409).
const deadlineEnd = (deadline: string): Date | null => {
  const date = DATE_ONLY.test(deadline) ? new Date(`${deadline}T23:59:59.999-03:00`) : new Date(deadline);
  return Number.isNaN(date.getTime()) ? null : date;
};

/** Motivo de a edição dos dados dos projetos estar travada agora (`submissions.deadline` vencido sem liberação), ou null. */
export const getProjectEditLockReason = (
  settings: Pick<EventSettings, "submissions"> | null | undefined,
  now: Date = new Date(),
): string | null => {
  const { deadline, allowEditsAfterDeadline } = settings?.submissions ?? {};
  if (!deadline || allowEditsAfterDeadline) return null;
  const end = deadlineEnd(deadline);
  if (!end || now.getTime() <= end.getTime()) return null;

  const day = DATE_ONLY.test(deadline) ? deadline.split("-").reverse().join("/") : format(end, "dd/MM/yyyy");
  return `O prazo para editar os projetos (${day}) já passou. Para liberar, ative "Permitir editar após o prazo" nas configurações do evento.`;
};
