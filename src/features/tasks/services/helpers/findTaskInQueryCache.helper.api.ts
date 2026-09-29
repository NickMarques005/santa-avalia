import type { QueryClient } from "@tanstack/react-query";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { findItemInQueryCache } from "@/resources/api/helper/findItemInQueryCache";

// Procura a task por id em qualquer query já carregada com prefixo "tasks"
// (mine/events/urgent/...) — evita um GET redundante ao abrir a sidebar de
// edição a partir de uma lista já carregada.
export async function findTaskInQueryCache(
  queryClient: QueryClient,
  id?: string,
): Promise<ManualTask | undefined> {
  if (!id) return undefined;

  return findItemInQueryCache<ManualTask>({
    queryClient,
    keyPrefix: ["tasks"],
    match: (task) => String(task.id) === String(id),
  });
}
