// src/resources/api/services/event/useCurrentMyEventService.ts
import { useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { findEventInQueryCacheSync } from "@/features/events/services/helpers/findEventInQueryCacheSync.helper.api";
import type { AcademicEvent } from "@/features/events/types/event.types";
import { useGetEventById } from "@/features/events/services/useGetMyEventById.api";

/**
 * Type guard: verifica se um objeto "parece" um AcademicEvent mínimo (id:string).
 */
function isAcademicEvent(obj: unknown): obj is AcademicEvent {
  if (typeof obj !== "object" || obj === null) return false;
  const rec = obj as Record<string, unknown>;
  return typeof rec.id === "string";
}

/**
 * Type guard: verifica se um valor é um array de AcademicEvent
 */
function isAcademicEventArray(obj: unknown): obj is AcademicEvent[] {
  if (!Array.isArray(obj)) return false;
  return obj.every((item) => isAcademicEvent(item));
}

/**
 * Hook para obter o evento atual (por id).
 * - tenta primeiro buscar sincronamente no cache
 * - se não achar usa queryCache.findAll() + getQueryData para procurar por keys relacionadas a "events"
 * - passa initialData para a query de detalhe para UI instantânea
 */
export function useCurrentMyEventService(id?: string) {
  const qc = useQueryClient();

  const cached = useMemo(() => {
    if (!id) return null;

    // 1) tenta helper existente (se disponível)
    try {
      const found = findEventInQueryCacheSync(qc, id, ["events"]);
      if (found) return found;
    } catch {
      // seguir para fallback sem quebrar
    }

    // 2) fallback: varre query cache procurando por queryKeys que contenham 'events'
    try {
      // findAll sem filtros retorna todas as queries; é tipado e não usa `any`
      const allQueries = qc.getQueryCache().findAll();

      // Filtra queries cujas queryKey sejam array e cujo primeiro elemento seja 'events'
      const eventRelatedQueries = allQueries.filter((q) => {
        const key = q.queryKey;
        return Array.isArray(key) && key.length > 0 && key[0] === "events";
      });

      for (const q of eventRelatedQueries) {
        // Recupera os dados tipados como unknown e aplica type guards abaixo
        const data = qc.getQueryData(q.queryKey);

        if (!data) continue;

        // Caso seja lista de events
        if (isAcademicEventArray(data)) {
          const hit = data.find((e) => e.id === id);
          if (hit) return hit;
        }

        // Caso seja objeto singular (detalhe armazenado assim)
        if (isAcademicEvent(data) && data.id === id) {
          return data;
        }
      }
    } catch {
      // silent fallback
    }

    return null;
  }, [qc, id]);

  // Query por id (initialData = cached quando houver)
  const eventQuery = useGetEventById(id, {
    enabled: Boolean(id),
    initialData: cached ?? undefined,
  });

  return {
    event: eventQuery.data ?? null,
    cached,
    isLoading: eventQuery.isLoading,
    isFetching: eventQuery.isFetching,
    refetch: eventQuery.refetch,
    query: eventQuery,
  };
}

export default useCurrentMyEventService;
