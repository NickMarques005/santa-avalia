import { useMemo, useState, useCallback } from "react";
import {
  EventActivity,
  ActivityTimeRange,
  EventActivityScope,
} from "@/shared/types/features/activity/activity.types";
import { countUnreadActivities, downloadActivitiesCSV, filterActivitiesByScope, filterActivitiesByTimeRange, sortActivitiesByDate } from "./activity.utils";


interface UseEventActivitiesOptions {
  initialTimeRange?: ActivityTimeRange;
  initialScope?: EventActivityScope | "all";
  autoSort?: boolean;
}

interface UseEventActivitiesReturn {
  // State
  activities: EventActivity[];
  filteredActivities: EventActivity[];
  timeRange: ActivityTimeRange;
  scopeFilter: EventActivityScope | "all";
  unreadCount: number;

  // Actions
  setTimeRange: (range: ActivityTimeRange) => void;
  setScopeFilter: (scope: EventActivityScope | "all") => void;
  markAsRead: (activityId: string) => void;
  markAllAsRead: () => void;
  exportToCSV: (filename?: string) => void;
  refreshActivities: () => void;

  // Loading states
  isLoading: boolean;
  isRefreshing: boolean;
}

export function useEventActivityBehavior(
  activities: EventActivity[],
  options: UseEventActivitiesOptions = {}
): UseEventActivitiesReturn {
  const {
    initialTimeRange = "all",
    initialScope = "all",
    autoSort = true,
  } = options;

  const [timeRange, setTimeRange] =
    useState<ActivityTimeRange>(initialTimeRange);
  const [scopeFilter, setScopeFilter] = useState<EventActivityScope | "all">(
    initialScope
  );
  const [isLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [localActivities, setLocalActivities] =
    useState<EventActivity[]>(activities);

  // Atualiza atividades locais quando as props mudam
  useMemo(() => {
    setLocalActivities(activities);
  }, [activities]);

  // Aplica filtros
  const filteredActivities = useMemo(() => {
    let filtered = [...localActivities];

    // Aplica filtro de scope
    filtered = filterActivitiesByScope(filtered, scopeFilter);

    // Aplica filtro de tempo
    filtered = filterActivitiesByTimeRange(filtered, timeRange);

    // Ordena se necessário
    if (autoSort) {
      filtered = sortActivitiesByDate(filtered, "desc");
    }

    return filtered;
  }, [localActivities, scopeFilter, timeRange, autoSort]);

  // Conta não lidas
  const unreadCount = useMemo(() => {
    return countUnreadActivities(filteredActivities);
  }, [filteredActivities]);

  // Marca atividade como lida
  const markAsRead = useCallback((activityId: string) => {
    setLocalActivities((prev) =>
      prev.map((activity) =>
        activity.id === activityId ? { ...activity, isRead: true } : activity
      )
    );
    // TODO: Implementar chamada API
    console.log(`Marking activity ${activityId} as read`);
  }, []);

  // Marca todas como lidas
  const markAllAsRead = useCallback(() => {
    setLocalActivities((prev) =>
      prev.map((activity) => ({ ...activity, isRead: true }))
    );
    // TODO: Implementar chamada API
    console.log("Marking all activities as read");
  }, []);

  // Exporta para CSV
  const exportToCSV = useCallback(
    (filename?: string) => {
      const timestamp = new Date().toISOString().split("T")[0];
      const defaultFilename = `atividades-evento-${timestamp}.csv`;
      downloadActivitiesCSV(filteredActivities, filename || defaultFilename);
    },
    [filteredActivities]
  );

  // Refresh de atividades
  const refreshActivities = useCallback(async () => {
    setIsRefreshing(true);
    // TODO: Implementar chamada API para buscar novas atividades
    console.log("Refreshing activities...");

    // Simula delay de rede
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsRefreshing(false);
  }, []);

  return {
    activities: localActivities,
    filteredActivities,
    timeRange,
    scopeFilter,
    unreadCount,
    setTimeRange,
    setScopeFilter,
    markAsRead,
    markAllAsRead,
    exportToCSV,
    refreshActivities,
    isLoading,
    isRefreshing,
  };
}
