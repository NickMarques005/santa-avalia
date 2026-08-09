import { useCallback, useState } from "react";
import type {
  AssignedTaskUser,
  ManualTask,
  ManualTaskStatus,
} from "@/features/tasks/types/task.types";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

interface UseEventTaskBehaviorOptions {
  pageSize?: number;
}

export function useEventTaskBehavior(
  initialTasks: ManualTask[],
  options: UseEventTaskBehaviorOptions = {},
) {
  const [localTasks, setLocalTasks] = useState<ManualTask[]>(initialTasks);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { search, debouncedSearch, onSearchChange, clearSearch } =
    useSearchInput({
      debounceMs: 300,
      minLength: 1,
    });

  const refreshTasks = useCallback(async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLocalTasks(initialTasks);
    setIsRefreshing(false);
  }, [initialTasks]);

  const setTaskStatus = useCallback(
    (taskId: string, status: ManualTaskStatus, confirmedBy?: AssignedTaskUser) => {
      setLocalTasks((prev) =>
        prev.map((task) =>
          task.id === taskId
            ? {
                ...task,
                status,
                confirmedBy:
                  status === "done"
                    ? (confirmedBy ?? task.confirmedBy)
                    : task.confirmedBy,
                updatedAt: new Date().toISOString(),
              }
            : task,
        ),
      );
    },
    [],
  );

  const removeTask = useCallback((taskId: string) => {
    setLocalTasks((prev) => prev.filter((task) => task.id !== taskId));
  }, []);

  return {
    localTasks,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    clearSearch,
    refreshTasks,
    setTaskStatus,
    removeTask,
  };
}
