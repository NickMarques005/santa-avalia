import { QueryClient, QueryKey } from "@tanstack/react-query";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";

export interface OptimisticListPatchConfig<TItem> {
  queryClient: QueryClient;
  // prefixo — casa com todas as variações paginadas/filtradas em cache
  // (ex: ["events", eventId, "sessions"]), igual ao usado hoje em
  // invalidateQueries.
  listKey: QueryKey;
  itemId: string;
  patch: Partial<TItem>;
}

export interface OptimisticListPatchContext<TItem> {
  listKey: QueryKey;
  previous: [QueryKey, PaginatedResult<TItem> | undefined][];
}

/**
 * Atualiza otimisticamente o item `itemId` em toda query de lista paginada
 * que bater com `listKey` (prefixo) — usado no `onMutate` das mutations de
 * update, pra sumir com o "volta pro valor antigo por ~1s até o
 * invalidateQueries recarregar" (edição inline de título de sessão, nome de
 * projeto/disciplina/form etc). `onSuccess` continua invalidando normalmente
 * depois — isso aqui só cobre o intervalo até a resposta do servidor chegar.
 */
export async function applyOptimisticListPatch<TItem extends { id: string }>({
  queryClient,
  listKey,
  itemId,
  patch,
}: OptimisticListPatchConfig<TItem>): Promise<OptimisticListPatchContext<TItem>> {
  await queryClient.cancelQueries({ queryKey: listKey });

  const previous =
    queryClient.getQueriesData<PaginatedResult<TItem>>({ queryKey: listKey });

  queryClient.setQueriesData<PaginatedResult<TItem>>({ queryKey: listKey }, (old) => {
    // listKey é um prefixo — setQueriesData casa fuzzy com QUALQUER query
    // cujo queryKey comece com ele, incluindo a query "by id" (ex:
    // ["events", eventId, "projects", projectId]), cujo cache não é uma
    // PaginatedResult (old.data é o item cru, não um array). Sem essa
    // guarda, old.data.map quebra nessa entry.
    if (!old || !Array.isArray(old.data)) return old;
    return {
      ...old,
      data: old.data.map((item) =>
        item.id === itemId ? { ...item, ...patch } : item,
      ),
    };
  });

  return { listKey, previous };
}

export function rollbackOptimisticListPatch<TItem>(
  queryClient: QueryClient,
  ctx: OptimisticListPatchContext<TItem> | undefined,
): void {
  if (!ctx) return;
  ctx.previous.forEach(([key, data]) => queryClient.setQueryData(key, data));
}

export interface OptimisticArrayPatchConfig<TItem> {
  queryClient: QueryClient;
  listKey: QueryKey;
  // Transform aplicado a CADA item da lista — devolve o item inalterado
  // pros que não são afetados. Mais flexível que um único itemId/patch (ver
  // applyOptimisticListPatch): cobre patch de 1 item, de vários de uma vez
  // (ex: "designar projeto inteiro" — N FormAssignments num só onMutate) ou
  // qualquer predicado, sem precisar de uma variante por caso.
  patchItem: (item: TItem) => TItem;
}

export interface OptimisticArrayPatchContext<TItem> {
  listKey: QueryKey;
  previous: [QueryKey, TItem[] | undefined][];
}

/**
 * Mesma ideia de applyOptimisticListPatch, mas para queries cujo cache é um
 * array plano (TItem[]) em vez de PaginatedResult<TItem> — caso de listas
 * "agregadas por inteiro" client-side (ex: useListAllEventFormAssignments,
 * que junta todas as páginas do backend num só array porque quem consome
 * precisa do conjunto completo em memória, não de 1 página por vez). Use
 * applyOptimisticListPatch para queries que retornam PaginatedResult de
 * verdade; esta função aqui, para as que não retornam.
 */
export async function applyOptimisticArrayPatch<TItem>({
  queryClient,
  listKey,
  patchItem,
}: OptimisticArrayPatchConfig<TItem>): Promise<OptimisticArrayPatchContext<TItem>> {
  await queryClient.cancelQueries({ queryKey: listKey });

  const previous = queryClient.getQueriesData<TItem[]>({ queryKey: listKey });

  queryClient.setQueriesData<TItem[]>({ queryKey: listKey }, (old) => {
    if (!Array.isArray(old)) return old;
    return old.map(patchItem);
  });

  return { listKey, previous };
}

export function rollbackOptimisticArrayPatch<TItem>(
  queryClient: QueryClient,
  ctx: OptimisticArrayPatchContext<TItem> | undefined,
): void {
  if (!ctx) return;
  ctx.previous.forEach(([key, data]) => queryClient.setQueryData(key, data));
}
