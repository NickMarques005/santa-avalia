import { useMemo, useState } from "react";
import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type { ManualTaskStatus, TaskPriority } from "@/features/tasks/types/task.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { EventTasksSortOrder } from "@/features/tasks/types/task-controls.types";
import { useGetMyEvents } from "@/features/events/services/useGetMyEvents.api";
import { useGetEventTasks } from "@/features/tasks/services/useGetEventTasks.api";

const STATUS_VALUES: ManualTaskStatus[] = ["todo", "in_progress", "blocked", "done", "cancelled"];
const PRIORITY_VALUES: TaskPriority[] = ["low", "medium", "high", "critical"];
const SORT_VALUES: EventTasksSortOrder[] = ["recent", "oldest", "dueSoon"];

interface UseEventTasksControlsOptions {
  initialStatus?: ManualTaskStatus | "all";
  initialPriority?: TaskPriority | "all";
  initialSort?: EventTasksSortOrder;
  initialView?: RenderViewType;
  storageKeyPrefix?: string | null;
}

// Só estado de filtro/ordenação/view — a listagem em si (GET /tasks/events)
// já filtra/ordena/pagina no backend (ver useEventTasksBehavior).
export function useEventTasksControls({
  initialStatus = "all",
  initialPriority = "all",
  initialSort = "recent",
  initialView = "list",
  storageKeyPrefix = "event-tasks",
}: UseEventTasksControlsOptions = {}) {
  const statusFilterHook = useFilter<ManualTaskStatus | "all">({
    initialValue: initialStatus,
    allowedValues: [...STATUS_VALUES, "all"],
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:status` : null,
    allowUndefined: false,
  });

  const priorityFilterHook = useFilter<TaskPriority | "all">({
    initialValue: initialPriority,
    allowedValues: [...PRIORITY_VALUES, "all"],
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:priority` : null,
    allowUndefined: false,
  });

  const sorterHook = useSorter<EventTasksSortOrder>({
    initialValue: initialSort,
    allowedValues: SORT_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:sort` : null,
    allowUndefined: false,
  });

  const viewToggle = useViewToggle<RenderViewType>({ initialValue: initialView });

  const [eventFilter, setEventFilter] = useState<string[]>([]);
  const [overdueOnly, setOverdueOnly] = useState(false);

  // Lista completa de eventos do usuário pro combobox de filtro (não deriva
  // mais só dos eventos que já têm tarefa carregada na página atual).
  const myEventsQuery = useGetMyEvents({ limit: 100 });
  const eventOptions = useMemo(
    () =>
      (myEventsQuery.data?.pages.flatMap((p) => p.data) ?? []).map((e) => ({
        value: e.id,
        label: e.name,
      })),
    [myEventsQuery.data],
  );

  // Contagem de atrasadas pro badge do botão — 1 request leve (limit:1, só
  // pra ler o `total` da meta) em vez de recalcular client-side sobre uma
  // lista paginada.
  const overdueCountQuery = useGetEventTasks({
    eventId: eventFilter.length > 0 ? eventFilter : undefined,
    status: statusFilterHook.selected,
    priority: priorityFilterHook.selected,
    overdue: true,
    limit: 1,
  });
  const overdueCount = overdueCountQuery.data?.total ?? 0;

  return {
    statusFilter: statusFilterHook.selected,
    setStatusFilter: statusFilterHook.onChange,
    priorityFilter: priorityFilterHook.selected,
    setPriorityFilter: priorityFilterHook.onChange,
    eventFilter,
    setEventFilter,
    overdueOnly,
    setOverdueOnly,
    overdueCount,
    sortOrder: sorterHook.selected,
    setSortOrder: sorterHook.onChange,
    view: viewToggle.selected ?? "list",
    setView: viewToggle.onChange,
    eventOptions,
  };
}
