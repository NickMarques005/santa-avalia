import type { QueryClient } from "@tanstack/react-query";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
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
      // alguns documentos podem ter _id, id ou uid — verifique ambos
      // convertendo ambos para string para evitar problemas de tipo
      const maybeId = event.id;
      return String(maybeId) === String(id);
    },
  });
}