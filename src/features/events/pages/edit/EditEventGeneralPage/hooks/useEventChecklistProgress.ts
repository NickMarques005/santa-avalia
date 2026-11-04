import { useMemo } from "react";
import { EVENT_SETUP_TASKS } from "@/features/events/constants/eventMainTasks.constants";
import {
  computeEventProgress,
  derivePhaseSummaries,
} from "@/features/events/helpers/eventMainTask.helpers";
import { useGetEventProgress } from "@/features/events/services/useGetEventProgress.api";
import type { EventMainTaskKey } from "@/features/events/types/event-task.types";
import { toAsyncSectionState } from "../helpers/toAsyncSectionState";

// Referência estável: sem ela, cada render sem dados criaria um objeto novo e
// invalidaria os useMemo abaixo.
const NO_STATUSES: Partial<Record<EventMainTaskKey, boolean>> = {};

// Checklist de preparação do evento (GET /events/:id/progress) já traduzido pro que
// a aba Geral precisa: fases com suas tarefas, % geral e "X de Y tarefas". `progress` é
// null enquanto não há dado (carregando/erro) — a jornada mostra "—" em vez de um 0% falso.
export function useEventChecklistProgress(eventId: string) {
  const query = useGetEventProgress({ id: eventId || null });
  const taskStatuses = query.data?.data.taskStatuses;
  const hasData = taskStatuses !== undefined;
  const statuses = taskStatuses ?? NO_STATUSES;

  const phases = useMemo(() => derivePhaseSummaries(statuses), [statuses]);
  const progress = useMemo(
    () => (hasData ? computeEventProgress(statuses) : null),
    [hasData, statuses],
  );
  const completedTasks = useMemo(
    () => EVENT_SETUP_TASKS.filter((task) => statuses[task.key]).length,
    [statuses],
  );

  // Tarefas ainda por fazer, na ordem do checklist — só quando já há dado, senão tudo pareceria pendente
  const pendingTaskLabels = useMemo(
    () => (hasData ? EVENT_SETUP_TASKS.filter((task) => !statuses[task.key]).map((task) => task.label) : []),
    [hasData, statuses],
  );

  return {
    phases,
    progress,
    pendingTaskLabels,
    completedTasks,
    totalTasks: EVENT_SETUP_TASKS.length,
    loadState: toAsyncSectionState(query),
  };
}
