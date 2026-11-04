import type { EventLiveData } from "@/features/events/types/event.live.types";
import { isEventEndExtended } from "@/features/events/helpers/getScheduledEndAt.helper";
import { isActiveOccurrence } from "./eventDays";

/**
 * Em que situação está um evento `in_progress` (a página live só existe para esse status — encerrado/concluído
 * vira a página de pós-evento). Não é um `EventStatus`: é derivado das sessões e do prazo, a cada instante.
 *  - `extended`: passou do fim original e está no prazo estendido (`extendedEndAt`);
 *  - `running`: há uma sessão do evento acontecendo agora;
 *  - `idle`: evento em andamento, mas nenhuma sessão rodando neste momento (intervalo / entre dias).
 * Prorrogação tem prioridade sobre as outras. Sem nenhuma sessão cadastrada não dá para afirmar "sem sessão":
 * cai em `running`.
 */
export type JourneyMoment = "running" | "idle" | "extended";

export function resolveJourneyMoment(event: EventLiveData, now: Date): JourneyMoment {
  const nowMs = now.getTime();

  if (isEventEndExtended(event) && event.effectiveEndAt && nowMs >= Date.parse(event.effectiveEndAt)) {
    return "extended";
  }

  const sessions = event.occurrences.filter(isActiveOccurrence);
  if (sessions.length === 0) return "running";

  const hasLiveSession = sessions.some(
    (session) => Date.parse(session.startsAt) <= nowMs && nowMs < Date.parse(session.endsAt),
  );
  return hasLiveSession ? "running" : "idle";
}
