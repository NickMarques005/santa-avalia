import { isValid, parseISO } from "date-fns";
import type { FormAssignedEvaluator } from "@/shared/types/form/form-assigned-evaluator.types";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { EventPeriod } from "@/shared/types/common/period/period.types";

// EventPeriod não tem horário único (só startDate/endDate, ver
// SlotMeta/BaseSlot em shared/types/features/period/period.types.ts) —
// horário de fato só existe por EventPeriodSlot (template) ou por
// EventSession concreta (startsAt/endsAt). Por isso, sem sessão designada,
// só dá pra validar a DATA do scheduledAt contra o período; com sessão, a
// janela exata dela (mais estrita) é o critério.
export function isDateWithinEventPeriod(
  iso: string,
  period?: EventPeriod | null,
): boolean {
  if (!period?.startDate) return true;
  const date = parseISO(iso);
  if (!isValid(date)) return true;
  const dateOnly = iso.slice(0, 10);
  if (dateOnly < period.startDate) return false;
  if (period.endDate && dateOnly > period.endDate) return false;
  return true;
}

export function isScheduledAtWithinSession(
  iso: string,
  session: EventSession,
): boolean {
  const date = parseISO(iso);
  if (!isValid(date)) return true;
  // `startsAt`/`endsAt` são obrigatórios no tipo, mas isso não garante o
  // runtime — sessões vindas da API sem esses campos preenchidos não podem
  // derrubar o painel inteiro (parseISO(undefined) estoura por dentro,
  // antes mesmo do isValid rodar).
  if (!session.startsAt || !session.endsAt) return true;
  const startsAt = parseISO(session.startsAt);
  const endsAt = parseISO(session.endsAt);
  if (!isValid(startsAt) || !isValid(endsAt)) return true;
  return date >= startsAt && date <= endsAt;
}

// Usado tanto na validação de save (useEditFormAssignmentBehavior) quanto
// na checagem de conflito ao mover de sessão (useSessionAssignmentActions)
// — critério único de "horário de avaliador incompatível", pra não
// duplicar a regra nos dois lugares.
//
// `restrictedToSessionPeriod` (default true, ver FormAssignment) — quando
// false, a sessão designada é só informativa/visual: ignora `session` e
// valida sempre contra o período do evento inteiro, mesmo com sessão
// atribuída.
export function getEvaluatorsOutsideWindow(
  evaluators: FormAssignedEvaluator[],
  session: EventSession | null,
  period?: EventPeriod | null,
  restrictedToSessionPeriod = true,
): FormAssignedEvaluator[] {
  return evaluators.filter((evaluator) => {
    if (!evaluator.scheduledAt) return false;
    return session && restrictedToSessionPeriod
      ? !isScheduledAtWithinSession(evaluator.scheduledAt, session)
      : !isDateWithinEventPeriod(evaluator.scheduledAt, period);
  });
}

export default getEvaluatorsOutsideWindow;
