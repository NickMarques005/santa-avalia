import { useCallback, useState } from "react";
import type {
  AssignedTaskUser,
  ManualTask,
  ManualTaskStatus,
} from "@/features/tasks/types/task.types";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

export function useEventTasksBehavior(initialTasks: ManualTask[]) {
  const [localTasks, setLocalTasks] = useState<ManualTask[]>(initialTasks);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { search, debouncedSearch, onSearchChange, clearSearch } =
    useSearchInput({
      debounceMs: 300,
      minLength: 1,
    });

  const refreshTasks = useCallback(async () => {
    setIsRefreshing(true);
    // TODO: trocar por fetch real (GET /tasks/events?...)
    await new Promise((resolve) => setTimeout(resolve, 600));
    setLocalTasks(initialTasks);
    setIsRefreshing(false);
  }, [initialTasks]);

  const setTaskStatus = useCallback(
    (
      taskId: string,
      status: ManualTaskStatus,
      confirmedBy?: AssignedTaskUser,
    ) => {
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
