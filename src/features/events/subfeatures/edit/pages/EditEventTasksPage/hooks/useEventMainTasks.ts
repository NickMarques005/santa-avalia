import { useMemo } from "react";
import type { EventMainTaskKey } from "@/features/events/types/event-task.types";
import { computeEventProgress, derivePhaseSummaries } from "@/features/events/helpers/eventMainTask.helpers";

export function useEventMainTasks(
  taskStatuses: Partial<Record<EventMainTaskKey, boolean>>,
) {
  const phases = useMemo(
    () => derivePhaseSummaries(taskStatuses),
    [taskStatuses],
  );
  const progress = useMemo(
    () => computeEventProgress(taskStatuses),
    [taskStatuses],
  );
  const currentPhase = useMemo(
    () => phases.find((p) => p.status === "current")?.phase ?? null,
    [phases],
  );

  return { phases, progress, currentPhase };
}
