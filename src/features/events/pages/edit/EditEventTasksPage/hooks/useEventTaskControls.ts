import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type {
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

// Só o estado de filtro/ordenação/view — a listagem (GET /tasks/events) já
// filtra/ordena/pagina status/priority/sort no backend (ver
// useEventTaskBehavior). relatedType não é suportado como filtro server-side
// pelo endpoint — segue filtrado client-side dentro da página carregada
// (mesma ressalva de busca textual).
export function useEventTaskControls(options: UseEventTaskControlsOptions = {}) {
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

  const viewToggle = useViewToggle<RenderViewType>({ initialValue: initialView });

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
  };
}
