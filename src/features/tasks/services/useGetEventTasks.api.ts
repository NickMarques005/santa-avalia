import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { ManualTask, ManualTaskStatus, TaskPriority } from "@/features/tasks/types/task.types";
import type { EventTasksSortOrder } from "@/features/tasks/types/task-controls.types";
import { fetchEventTasksPage } from "./helpers/fetchEventTasksPage.helper.api";

const DEFAULT_LIMIT = 20;

interface UseGetEventTasksArgs {
  // Um único evento (aba "Tarefas" dentro da edição de um evento) ou vários
  // (visão cross-evento de EventTasksPage) — mesmo endpoint, backend aceita
  // eventId repetível. undefined = sem filtro (todos os eventos do usuário).
  eventId?: string | string[] | null;
  page?: number;
  limit?: number;
  enabled?: boolean;
  status?: ManualTaskStatus | "all";
  priority?: TaskPriority | "all";
  overdue?: boolean;
  sort?: EventTasksSortOrder;
}

// Paginação numerada — mesmo padrão de useGetMyTasks/useListEventDisciplines,
// pra combinar com o BaseList/BaseGrid usePagination já usado em
// EventTasksRenderer/EventTaskRenderer.
export function useGetEventTasks({
  eventId,
  page = 1,
  limit = DEFAULT_LIMIT,
  enabled = true,
  status,
  priority,
  overdue,
  sort,
}: UseGetEventTasksArgs = {}) {
  const eventIdKey = Array.isArray(eventId) ? [...eventId].sort().join(",") : (eventId ?? null);

  const key = [
    "tasks",
    "events",
    eventIdKey,
    page,
    limit,
    status ?? null,
    priority ?? null,
    overdue ?? null,
    sort ?? null,
  ] as const;

  return useQuery<PaginatedResult<ManualTask>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchEventTasksPage({
        pageParam: page,
        limit,
        extraQuery: { eventId: eventId ?? undefined, status, priority, overdue, sort },
      }),
    placeholderData: keepPreviousData,
    // eventId === null é "ainda não pronto" (ex: aba de evento antes do id
    // carregar) — não busca. undefined é "sem filtro" (cross-evento) —
    // busca normalmente. Array vazio também não busca.
    enabled:
      enabled &&
      eventId !== null &&
      (!Array.isArray(eventId) || eventId.length > 0),
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetEventTasks;
