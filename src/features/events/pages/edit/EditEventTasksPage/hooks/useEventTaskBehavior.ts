import { useMemo, useState, useCallback } from "react";
import {
  AppTask,
  TaskPriority,
  TaskStatus,
  TaskScope,
} from "@/shared/types/features/task/task.types";

export type TaskTimeRange =
  | "today"
  | "this-week"
  | "this-month"
  | "overdue"
  | "all";
export type TaskPriorityFilter = TaskPriority | "all";
export type TaskStatusFilter = TaskStatus | "all";
export type TaskScopeFilter = TaskScope | "all";

interface UseEventTaskBehaviorOptions {
  initialTimeRange?: TaskTimeRange;
  initialPriorityFilter?: TaskPriorityFilter;
  initialStatusFilter?: TaskStatusFilter;
  initialScopeFilter?: TaskScopeFilter;
  autoSort?: boolean;
}

interface UseEventTaskBehaviorReturn {
  tasks: AppTask[];
  filteredTasks: AppTask[];
  timeRange: TaskTimeRange;
  priorityFilter: TaskPriorityFilter;
  statusFilter: TaskStatusFilter;
  scopeFilter: TaskScopeFilter;
  pendingCount: number;
  overdueCount: number;
  completedCount: number;

  setTimeRange: (range: TaskTimeRange) => void;
  setPriorityFilter: (priority: TaskPriorityFilter) => void;
  setStatusFilter: (status: TaskStatusFilter) => void;
  setScopeFilter: (scope: TaskScopeFilter) => void;
  toggleTaskComplete: (taskId: string) => void;
  exportToCSV: (filename?: string) => void;
  refreshTasks: () => Promise<void>;

  isLoading: boolean;
  isRefreshing: boolean;
}

export function useEventTaskBehavior(
  tasks: AppTask[],
  options: UseEventTaskBehaviorOptions = {}
): UseEventTaskBehaviorReturn {
  const {
    initialTimeRange = "all",
    initialPriorityFilter = "all",
    initialStatusFilter = "all",
    initialScopeFilter = "all",
    autoSort = true,
  } = options;

  const [timeRange, setTimeRange] = useState<TaskTimeRange>(initialTimeRange);
  const [priorityFilter, setPriorityFilter] = useState<TaskPriorityFilter>(
    initialPriorityFilter
  );
  const [statusFilter, setStatusFilter] =
    useState<TaskStatusFilter>(initialStatusFilter);
  const [scopeFilter, setScopeFilter] =
    useState<TaskScopeFilter>(initialScopeFilter);
  const [isLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [localTasks, setLocalTasks] = useState<AppTask[]>(tasks);

  useMemo(() => {
    setLocalTasks(tasks);
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    let filtered = [...localTasks];

    // Filtro de prioridade
    if (priorityFilter !== "all") {
      filtered = filtered.filter((task) => task.priority === priorityFilter);
    }

    // Filtro de status
    if (statusFilter !== "all") {
      filtered = filtered.filter((task) => task.status === statusFilter);
    }

    // Filtro de scope
    if (scopeFilter !== "all") {
      filtered = filtered.filter((task) => task.scope === scopeFilter);
    }

    // Filtro de tempo
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (timeRange === "today") {
      filtered = filtered.filter((task) => {
        if (!task.dueDate) return false;
        const dueDate = new Date(task.dueDate);
        return dueDate.toDateString() === today.toDateString();
      });
    } else if (timeRange === "this-week") {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 7);

      filtered = filtered.filter((task) => {
        if (!task.dueDate) return false;
        const dueDate = new Date(task.dueDate);
        return dueDate >= weekStart && dueDate < weekEnd;
      });
    } else if (timeRange === "this-month") {
      const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
      const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);

      filtered = filtered.filter((task) => {
        if (!task.dueDate) return false;
        const dueDate = new Date(task.dueDate);
        return dueDate >= monthStart && dueDate <= monthEnd;
      });
    } else if (timeRange === "overdue") {
      filtered = filtered.filter((task) => {
        if (!task.dueDate || task.status === "done" || task.completed)
          return false;
        const dueDate = new Date(task.dueDate);
        return dueDate < today;
      });
    }

    // Ordenação
    if (autoSort) {
      filtered.sort((a, b) => {
        // Prioridade: critical > high > medium > low
        const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
        const aPriority = priorityOrder[a.priority || "medium"];
        const bPriority = priorityOrder[b.priority || "medium"];

        if (aPriority !== bPriority) return aPriority - bPriority;

        // Por data de vencimento (mais próximo primeiro)
        if (a.dueDate && b.dueDate) {
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        }
        if (a.dueDate) return -1;
        if (b.dueDate) return 1;

        // Por data de criação (mais recente primeiro)
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
    }

    return filtered;
  }, [
    localTasks,
    priorityFilter,
    statusFilter,
    scopeFilter,
    timeRange,
    autoSort,
  ]);

  const pendingCount = useMemo(() => {
    return localTasks.filter(
      (t) => t.status === "todo" || t.status === "in_progress"
    ).length;
  }, [localTasks]);

  const overdueCount = useMemo(() => {
    const today = new Date();
    return localTasks.filter((t) => {
      if (!t.dueDate || t.status === "done" || t.completed) return false;
      return new Date(t.dueDate) < today;
    }).length;
  }, [localTasks]);

  const completedCount = useMemo(() => {
    return localTasks.filter((t) => t.status === "done" || t.completed).length;
  }, [localTasks]);

  const toggleTaskComplete = useCallback((taskId: string) => {
    setLocalTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
              status: task.completed ? "todo" : "done",
            }
          : task
      )
    );
    console.log(`Toggling task ${taskId} completion`);
  }, []);

  const exportToCSV = useCallback(
    (filename?: string) => {
      const timestamp = new Date().toISOString().split("T")[0];
      const defaultFilename = `tarefas-evento-${timestamp}.csv`;

      const headers = [
        "ID",
        "Título",
        "Descrição",
        "Status",
        "Prioridade",
        "Prazo",
        "Criado em",
      ];
      const rows = filteredTasks.map((task) => [
        task.id,
        task.title,
        task.description || "",
        task.status,
        task.priority || "medium",
        task.dueDate || "",
        task.createdAt,
      ]);

      const csvContent = [
        headers.join(","),
        ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename || defaultFilename;
      link.click();
    },
    [filteredTasks]
  );

  const refreshTasks = useCallback(async () => {
    setIsRefreshing(true);
    console.log("Refreshing tasks...");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  }, []);

  return {
    tasks: localTasks,
    filteredTasks,
    timeRange,
    priorityFilter,
    statusFilter,
    scopeFilter,
    pendingCount,
    overdueCount,
    completedCount,
    setTimeRange,
    setPriorityFilter,
    setStatusFilter,
    setScopeFilter,
    toggleTaskComplete,
    exportToCSV,
    refreshTasks,
    isLoading,
    isRefreshing,
  };
}
