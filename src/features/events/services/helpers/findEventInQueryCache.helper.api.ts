import type { QueryClient } from "@tanstack/react-query";
import type { AcademicEvent } from "@/features/events/types/event.types";
import { findItemInQueryCache } from "@/resources/api/helper/findItemInQueryCache";

/**
 * Procura um evento por id em queries cujo key começa com "events".
 * Retorna AcademicEvent | undefined
 */
export async function findEventInQueryCache(queryClient: QueryClient, id?: string): Promise<AcademicEvent | undefined> {
  if (!id) return undefined;

  return findItemInQueryCache<AcademicEvent>({
    queryClient,
    keyPrefix: ["events"], // busca em queries que tenham 'events' como prefixo
    match: (event: AcademicEvent) => {
      // event.id já vem normalizado (_id/uid -> id) na borda de cada query
      // hook de evento (ver useGetMyEventById.api.ts) — comparar direto.
      return String(event.id) === String(id);
    },
  });
}