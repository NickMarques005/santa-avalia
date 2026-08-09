import { useMemo } from "react";
import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type {
  ManualTask,
  ManualTaskStatus,
} from "@/features/tasks/types/task.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { compareTasksByUrgency } from "@/features/tasks/helpers/taskUrgency.helpers";
import { MyTaskSortOrder } from "@/features/tasks/types/task-controls.types";

const STATUS_VALUES: ManualTaskStatus[] = [
  "todo",
  "in_progress",
  "blocked",
  "done",
  "cancelled",
];
const SORT_VALUES: MyTaskSortOrder[] = [
  "urgent",
  "dueSoon",
  "recent",
  "oldest",
];

interface UseMyTaskControlsOptions {
  initialStatus?: ManualTaskStatus | "all";
  initialSort?: MyTaskSortOrder;
  initialView?: RenderViewType;
  storageKeyPrefix?: string | null;
}

export function useMyTaskControls(
  tasks: ManualTask[],
  searchTerm: string,
  {
    initialStatus = "all",
    initialSort = "urgent",
    initialView = "list",
    storageKeyPrefix = "my-tasks",
  }: UseMyTaskControlsOptions = {},
) {
  const statusFilterHook = useFilter<ManualTaskStatus | "all">({
    initialValue: initialStatus,
    allowedValues: [...STATUS_VALUES, "all"],
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:status` : null,
    allowUndefined: false,
  });

  const sorterHook = useSorter<MyTaskSortOrder>({
    initialValue: initialSort,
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

  const bySearch = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return byStatus;
    return byStatus.filter(
      (t) =>
        t.title.toLowerCase().includes(term) ||
        t.description?.toLowerCase().includes(term),
    );
  }, [byStatus, searchTerm]);

  const filteredTasks = useMemo(() => {
    const sorted = [...bySearch];
    switch (sorterHook.selected) {
      case "urgent":
        sorted.sort(compareTasksByUrgency);
        break;
      case "recent":
        sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        break;
      case "oldest":
        sorted.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        );
        break;
      case "dueSoon":
        sorted.sort((a, b) => {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        });
        break;
    }
    return sorted;
  }, [bySearch, sorterHook.selected]);

  return {
    statusFilter: statusFilterHook.selected,
    setStatusFilter: statusFilterHook.onChange,
    sortOrder: sorterHook.selected,
    setSortOrder: sorterHook.onChange,
    view: viewToggle.selected ?? "list",
    setView: viewToggle.onChange,
    statusCounts,
    filteredTasks,
  };
}
