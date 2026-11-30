import type { QueryClient } from "@tanstack/react-query";
import type { AcademicEvent } from "@/features/events/types/event.types";
import { findItemInQueryCache } from "@/resources/api/helper/findItemInQueryCache";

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

  return findItemInQueryCache<AcademicEvent>({
    queryClient,
    keyPrefix,
    match: (event) => event.id != null && String(event.id) === String(id),
  });
}
