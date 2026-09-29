import type { QueryClient } from "@tanstack/react-query";
import type { AcademicEvent } from "@/features/events/types/event.types";

/**
 * Procura **sincronamente** um AcademicEvent em cache do react-query.
 * - queryClient: instância do QueryClient
 * - id: id do evento a procurar (único chamador hoje é useCurrentMyEventService,
 *   que resolve o evento atual pela rota /:id)
 * - keyPrefix: padrão "events" — procura em queries cujo key comece por esse prefixo (ex: ["events", "my", ...])
 *
 * Retorna AcademicEvent | undefined
 */
export function findEventInQueryCacheSync(
  queryClient: QueryClient,
  id?: string,
  keyPrefix: readonly unknown[] = ["events"]
): AcademicEvent | undefined {
  if (!id) return undefined;

  // getQueriesData exige um filtro object (v4+). Usamos queryKey com exact: false para prefix matching.
  const entries = queryClient.getQueriesData({
    queryKey: keyPrefix,
    exact: false,
  }) as Array<[readonly unknown[], unknown]>;

  for (const [key, data] of entries) {
    if (!Array.isArray(key)) continue;
    if (!data) continue;

    try {
      const maybe: any = data;

      // infiniteQuery shape: { pages: [{ data: T[] , ...meta}, ...] }
      if (maybe && Array.isArray(maybe.pages)) {
        for (const page of maybe.pages) {
          if (!page) continue;
          const items = Array.isArray(page.data) ? page.data : [];
          for (const item of items) {
            const maybeId =
              (item && (item.id)) ??
              null;
            if (maybeId != null && String(maybeId) === String(id))
              return item as AcademicEvent;
          }
        }
      }
      // paginated single-page shape: { data: T[] }
      else if (maybe && Array.isArray(maybe.data)) {
        for (const item of maybe.data) {
          const maybeId =
            (item && (item.id)) ??
            null;
          if (maybeId != null && String(maybeId) === String(id))
            return item as AcademicEvent;
        }
      }
      // fallback: raw array
      else if (Array.isArray(maybe)) {
        for (const item of maybe) {
          const maybeId =
            (item && (item.id)) ??
            null;
          if (maybeId != null && String(maybeId) === String(id))
            return item as AcademicEvent;
        }
      }
      // fallback: single object
      else {
        const item = maybe;
        const maybeId =
          (item && (item.id)) ??
          null;
        if (maybeId != null && String(maybeId) === String(id))
          return item as AcademicEvent;
      }
    } catch (err) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          "findEventInQueryCacheSync: erro ao processar cache entry",
          { key, err }
        );
      }
    }
  }

  return undefined;
}
