import { useMemo } from "react";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useListEventSessions } from "@/features/events/services/session/useListEventSessions.api";
import { useListAllEventFormAssignments } from "@/features/form/services/form-assignment/useListAllEventFormAssignments";
import { groupAssignmentsByProject } from "../helpers/groupAssignmentsByProject.helper";
import { getUnassignedFormAssignments } from "@/features/events/helpers/getUnassignedFormAssignments.helper";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface UseSessionsPageDataParams {
  page: number;
  limit: number;
  // true = lista só as desatualizadas (filtro server-side, vale entre
  // páginas); ausente = todas.
  orphaned?: boolean;
}

// Ponto único de fetch + derivação da página de Sessões. Sessões são
// buscadas paginadas de verdade (useListEventSessions) — o board/lista
// renderiza só a página atual como colunas/linhas. FormAssignments
// continuam agregados por inteiro (useListAllEventFormAssignments): é o
// "pool" de itens designáveis do evento (não uma lista de "colunas"),
// necessário completo para a checagem de conflito de drag/move e pros
// agrupamentos por projeto (board/sidebar), ver
// progress/RDN-3H-event-sessions.md §6.
export function useSessionsPageData({ page, limit, orphaned }: UseSessionsPageDataParams) {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;
  const eventId = event?.id ?? null;
  const eventStatus = event?.status;
  const sessionMode = event?.settings?.evaluation?.sessionMode ?? "free";
  // Já carregado junto do evento atual (mesmo objeto usado por sessionMode
  // acima) — sem fetch adicional. Usado pra resolver herança de
  // título/descrição/local/isVirtual (ver resolveSessionDisplayFields.helper.ts).
  const period = event?.period ?? null;

  const sessionsQuery = useListEventSessions({ eventId, page, limit, orphaned });
  const assignmentsQuery = useListAllEventFormAssignments(eventId);

  // Identidade estável quando .data ainda é undefined (evita recalcular
  // todos os useMemo abaixo a cada render enquanto a query carrega).
  const sessions = useMemo<EventSession[]>(
    () => sessionsQuery.data?.data ?? [],
    [sessionsQuery.data],
  );
  const totalSessionsCount = sessionsQuery.data?.total ?? 0;
  // Contagens do evento INTEIRO (meta.counts) — independem do filtro
  // `orphaned` desta consulta, ao contrário de `total` acima (que é o total
  // do que está sendo listado agora).
  const counts = sessionsQuery.data?.meta?.counts;
  const totalAllSessions = counts?.total ?? totalSessionsCount;
  const outdatedCount = counts?.orphaned ?? 0;
  // Usa o limit realmente devolvido pelo backend (meta.limit), não o `limit`
  // pedido — se o backend ignorar/clampar o `limit` da query (ex: fixo em
  // 20/página), o total de páginas ainda fica correto em relação ao que ele
  // de fato está paginando.
  const effectiveLimit = sessionsQuery.data?.limit || limit;
  const totalSessionsPages = Math.max(1, Math.ceil(totalSessionsCount / effectiveLimit));

  const assignments = useMemo<SessionFormAssignmentItem[]>(
    () => assignmentsQuery.data ?? [],
    [assignmentsQuery.data],
  );

  const projectGroups = useMemo(
    () => groupAssignmentsByProject(assignments),
    [assignments],
  );

  const assignmentsBySession = useMemo(() => {
    const map = new Map<string, SessionFormAssignmentItem[]>();
    for (const item of assignments) {
      if (!item.currentSessionId) continue;
      const list = map.get(item.currentSessionId) ?? [];
      list.push(item);
      map.set(item.currentSessionId, list);
    }
    return map;
  }, [assignments]);

  // Sessões sem nenhum item designado, calculado sem precisar da lista
  // completa de sessões: total de sessões do evento (meta.counts — não o total
  // filtrado, senão ligar "só desatualizadas" mudaria este número) menos a
  // quantidade de sessões distintas que aparecem como currentSessionId em
  // algum FormAssignment (esse sim, buscado por inteiro). Aproximação
  // client-side — se um currentSessionId apontar para uma sessão órfã já
  // deletada, subconta levemente o resultado, mesma ordem de precisão que
  // a versão anterior baseada em filter().
  const emptySessionsCount = useMemo(() => {
    const occupiedSessionIds = new Set(
      assignments
        .map((a) => a.currentSessionId)
        .filter((id): id is string => !!id),
    );
    return Math.max(0, totalAllSessions - occupiedSessionIds.size);
  }, [assignments, totalAllSessions]);

  const unassignedAssignments = useMemo(
    () => getUnassignedFormAssignments(assignments),
    [assignments],
  );

  return {
    eventId,
    eventStatus,
    sessionMode,
    period,
    sessions,
    assignments,
    projectGroups,
    assignmentsBySession,
    emptySessionsCount,
    unassignedAssignments,
    // Evento inteiro (não só o que está listado) — ver `counts` acima.
    totalSessions: totalAllSessions,
    outdatedCount,
    hasSessionCounts: counts !== undefined,
    sessionsPagination: {
      page,
      limit: effectiveLimit,
      total: totalSessionsCount,
      totalPages: totalSessionsPages,
    },
    isLoading: sessionsQuery.isLoading || assignmentsQuery.isLoading,
    error: sessionsQuery.error ?? assignmentsQuery.error,
  };
}

export default useSessionsPageData;
