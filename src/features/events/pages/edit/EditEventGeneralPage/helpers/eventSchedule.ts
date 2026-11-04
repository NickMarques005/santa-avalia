import { getScheduledEndAt } from "@/features/events/helpers/getScheduledEndAt.helper";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface EventScheduleDates {
  // Início/fim que valem agora: o real (quando a transição já aconteceu), senão o agendado.
  startAt: string | null;
  endAt: string | null;
}

// Fonte única de "quando o evento começa/termina" pra aba Geral (jornada, contagem,
// próxima ação). Prefere o real (`actual*`), depois o efetivo do período (com a
// prorrogação do fim, via getScheduledEndAt) e por fim as datas cruas do período.
export function resolveEventSchedule(
  event: Pick<
    AcademicEvent,
    | "actualStartAt"
    | "actualEndAt"
    | "effectiveStartAt"
    | "effectiveEndAt"
    | "extendedEndAt"
    | "period"
  >,
): EventScheduleDates {
  return {
    startAt:
      event.actualStartAt ??
      event.effectiveStartAt ??
      event.period?.startDate ??
      null,
    endAt:
      event.actualEndAt ??
      getScheduledEndAt(event) ??
      event.period?.endDate ??
      null,
  };
}
