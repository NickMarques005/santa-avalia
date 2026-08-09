import { useMemo, useState } from "react";
import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type { ManualTask, ManualTaskStatus, TaskPriority } from "@/features/tasks/types/task.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { isTaskOverdue } from "@/features/tasks/helpers/taskDue.helpers"
import { EventTasksSortOrder } from "@/features/tasks/types/task-controls.types";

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

export function useEventTasksControls(
  tasks: ManualTask[],
  searchTerm: string,
  {
    initialStatus = "all",
    initialPriority = "all",
    initialSort = "recent",
    initialView = "list",
    storageKeyPrefix = "event-tasks",
  }: UseEventTasksControlsOptions = {},
) {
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

  // Multi-select de eventos — array simples, não passa por useFilter porque
  // useFilter é modelado pra seleção única com whitelist fixa.
  const [eventFilter, setEventFilter] = useState<string[]>([]);

  // Independente do grupo de status — atrasada não é um status real
  // (dueDate < hoje && status ativo), então precisa combinar livremente com
  // qualquer status, não ser um chip exclusivo dentro do mesmo grupo.
  const [overdueOnly, setOverdueOnly] = useState(false);

  const eventOptions = useMemo(() => {
    const seen = new Map<string, string>();
    tasks.forEach((t) => {
      if (t.event && !seen.has(t.event.id)) seen.set(t.event.id, t.event.label);
    });
    return Array.from(seen.entries()).map(([value, label]) => ({ value, label }));
  }, [tasks]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    tasks.forEach((t) => { counts[t.status] = (counts[t.status] ?? 0) + 1; });
    return counts;
  }, [tasks]);

  const overdueCount = useMemo(() => tasks.filter(isTaskOverdue).length, [tasks]);

  const byStatus = useMemo(() => {
    if (statusFilterHook.selected === "all") return tasks;
    return tasks.filter((t) => t.status === statusFilterHook.selected);
  }, [tasks, statusFilterHook.selected]);

  const byPriority = useMemo(() => {
    if (priorityFilterHook.selected === "all") return byStatus;
    return byStatus.filter((t) => t.priority === priorityFilterHook.selected);
  }, [byStatus, priorityFilterHook.selected]);

  const byEvent = useMemo(() => {
    if (eventFilter.length === 0) return byPriority;
    return byPriority.filter((t) => t.event && eventFilter.includes(t.event.id));
  }, [byPriority, eventFilter]);

  const byOverdue = useMemo(() => {
    if (!overdueOnly) return byEvent;
    return byEvent.filter(isTaskOverdue);
  }, [byEvent, overdueOnly]);

  const bySearch = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return byOverdue;
    return byOverdue.filter(
      (t) =>
        t.title.toLowerCase().includes(term) ||
        t.description?.toLowerCase().includes(term) ||
        t.event?.label.toLowerCase().includes(term),
    );
  }, [byOverdue, searchTerm]);

  const filteredTasks = useMemo(() => {
    const sorted = [...bySearch];
    if (sorterHook.selected === "recent") {
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sorterHook.selected === "oldest") {
      sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    } else if (sorterHook.selected === "dueSoon") {
      sorted.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
    }
    return sorted;
  }, [bySearch, sorterHook.selected]);

  return {
    statusFilter: statusFilterHook.selected,
    setStatusFilter: statusFilterHook.onChange,
    priorityFilter: priorityFilterHook.selected,
    setPriorityFilter: priorityFilterHook.onChange,
    eventFilter,
    setEventFilter,
    overdueOnly,
    setOverdueOnly,
    sortOrder: sorterHook.selected,
    setSortOrder: sorterHook.onChange,
    view: viewToggle.selected ?? "list",
    setView: viewToggle.onChange,
    statusCounts,
    overdueCount,
    eventOptions,
    filteredTasks,
  };
}