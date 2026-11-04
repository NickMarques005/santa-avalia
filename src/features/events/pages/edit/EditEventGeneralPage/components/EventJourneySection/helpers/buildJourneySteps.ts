import { TIMELINE_STEP_LABELS } from "@/features/events/constants/eventMainTasks.constants";
import type {
  EventTimelineStep,
  EventTimelineStepKey,
  EventTimelineStepStatus,
} from "@/features/events/types/event-task.types";
import type { AcademicEvent } from "@/features/events/types/event.types";
import { resolveEventSchedule } from "../../../helpers/eventSchedule";

const STEP_ORDER: readonly EventTimelineStepKey[] = [
  "created",
  "published",
  "started",
  "ended",
];

// Índice do passo "atual" (o que o evento está vivendo/aguardando) por status.
// `closed`/`completed` apontam além do último passo: todos ficam concluídos.
const CURRENT_STEP_INDEX = {
  draft: 1, // criado; aguardando publicação
  upcoming: 2, // publicado; aguardando o início
  in_progress: 3, // iniciado; aguardando o encerramento
  closed: STEP_ORDER.length,
  completed: STEP_ORDER.length,
} as const;

function resolveStepStatuses(event: AcademicEvent): EventTimelineStepStatus[] {
  const status = event.status ?? "draft";

  // Cancelado: o que já aconteceu fica concluído e o resto não é "atual" nem pendente
  // de verdade — mostra como pendente (apagado), sem destacar nenhum passo.
  if (status === "cancelled") {
    const reachedIndex = event.publishedAt ? 1 : 0;
    return STEP_ORDER.map((_, index) =>
      index <= reachedIndex ? "completed" : "pending",
    );
  }

  const currentIndex = CURRENT_STEP_INDEX[status] ?? CURRENT_STEP_INDEX.draft;
  return STEP_ORDER.map((_, index) => {
    if (index < currentIndex) return "completed";
    if (index === currentIndex) return "current";
    return "pending";
  });
}

export function buildJourneySteps(event: AcademicEvent): EventTimelineStep[] {
  const { startAt, endAt } = resolveEventSchedule(event);
  const dates: Record<EventTimelineStepKey, string | null> = {
    created: event.createdAt ?? null,
    published: event.publishedAt ?? null,
    started: startAt,
    ended: endAt,
  };
  const statuses = resolveStepStatuses(event);

  return STEP_ORDER.map((key, index) => ({
    key,
    label: TIMELINE_STEP_LABELS[key],
    date: dates[key],
    status: statuses[index],
  }));
}
