import { useMemo } from "react";
import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type {
  ManualTask,
  ManualTaskStatus,
  TaskPriority,
  TaskRelatedType,
} from "@/features/tasks/types/task.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";

export type TaskSortOrder = "recent" | "oldest" | "dueSoon";

const STATUS_VALUES: ManualTaskStatus[] = [
  "todo",
  "in_progress",
  "blocked",
  "done",
  "cancelled",
];
const PRIORITY_VALUES: TaskPriority[] = ["low", "medium", "high", "critical"];
const RELATED_TYPE_VALUES: TaskRelatedType[] = [
  "event",
  "project",
  "form",
  "form-builder",
  "evaluation",
  "report",
];
const SORT_VALUES: TaskSortOrder[] = ["recent", "oldest", "dueSoon"];

interface UseEventTaskControlsOptions {
  initialStatus?: ManualTaskStatus | "all";
  initialPriority?: TaskPriority | "all";
  initialRelatedType?: TaskRelatedType | "all";
  initialView?: RenderViewType;
  storageKeyPrefix?: string | null;
}

// Mesma estrutura de useEventActivityControls — filtros via useFilter
// (não useState cru), ordenação via useSorter, visualização via
// useViewToggle. Este hook só decide O QUE mostrar; useEventTaskBehavior
// cuida do estado local das tasks.
export function useEventTaskControls(
  tasks: ManualTask[],
  searchTerm: string,
  options: UseEventTaskControlsOptions = {},
) {
  const {
    initialStatus = "all",
    initialPriority = "all",
    initialRelatedType = "all",
    initialView = "grid",
    storageKeyPrefix = null,
  } = options;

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

  const relatedTypeFilterHook = useFilter<TaskRelatedType | "all">({
    initialValue: initialRelatedType,
    allowedValues: [...RELATED_TYPE_VALUES, "all"],
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:related` : null,
    allowUndefined: false,
  });

  const sorterHook = useSorter<TaskSortOrder>({
    initialValue: "recent",
    allowedValues: SORT_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:sort` : null,
    allowUndefined: false,
  });

  const viewToggle = useViewToggle<RenderViewType>({
    initialValue: initialView,
  });

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    tasks.forEach((t) => {
      counts[t.status] = (counts[t.status] ?? 0) + 1;
    });
    return counts;
  }, [tasks]);

  const byStatus = useMemo(() => {
    if (statusFilterHook.selected === "all") return tasks;
    return tasks.filter((t) => t.status === statusFilterHook.selected);
  }, [tasks, statusFilterHook.selected]);

  const byPriority = useMemo(() => {
    if (priorityFilterHook.selected === "all") return byStatus;
    return byStatus.filter((t) => t.priority === priorityFilterHook.selected);
  }, [byStatus, priorityFilterHook.selected]);

  const byRelated = useMemo(() => {
    if (relatedTypeFilterHook.selected === "all") return byPriority;
    return byPriority.filter(
      (t) => t.related?.type === relatedTypeFilterHook.selected,
    );
  }, [byPriority, relatedTypeFilterHook.selected]);

  const bySearch = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return byRelated;
    return byRelated.filter(
      (t) =>
        t.title.toLowerCase().includes(term) ||
        t.description?.toLowerCase().includes(term) ||
        t.assignees?.some((a) => a.name.toLowerCase().includes(term)),
    );
  }, [byRelated, searchTerm]);

  const filteredTasks = useMemo(() => {
    const sorted = [...bySearch];
    if (sorterHook.selected === "recent") {
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    } else if (sorterHook.selected === "oldest") {
      sorted.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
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
    relatedTypeFilter: relatedTypeFilterHook.selected,
    setRelatedTypeFilter: relatedTypeFilterHook.onChange,
    sortOrder: sorterHook.selected,
    setSortOrder: sorterHook.onChange,
    view: viewToggle.selected ?? "list",
    setView: viewToggle.onChange,
    statusCounts,
    filteredTasks,
  };
}
