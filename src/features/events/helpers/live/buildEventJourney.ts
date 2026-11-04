import { isEventFinished } from "@/features/events/types/event.structure.types";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import type { EventJourneyStep, EventJourneyStepState } from "@/features/events/types/event.live.overview.types";

// Posição do evento na jornada, a partir do status — o passo "atual" é o
// destacado (anel); os anteriores ficam concluídos e os seguintes pendentes.
function currentStepIndex(status: EventLiveData["status"]): number {
  if (isEventFinished(status)) return 3;
  if (status === "in_progress") return 2;
  if (status === "upcoming") return 1;
  return 0;
}

export function buildEventJourney(event: EventLiveData): EventJourneyStep[] {
  const current = currentStepIndex(event.status);
  const stateOf = (index: number): EventJourneyStepState =>
    index < current ? "done" : index === current ? "current" : "upcoming";

  return [
    { key: "created", label: "Criado", date: event.createdAt, state: stateOf(0) },
    { key: "published", label: "Publicado", date: event.publishedAt ?? null, state: stateOf(1) },
    { key: "started", label: "Iniciado", date: event.startedAt ?? event.effectiveStartAt ?? null, state: stateOf(2) },
    { key: "completed", label: "Encerrado", date: event.completedAt ?? null, state: stateOf(3) },
  ];
}
