import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_BIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type {
  FormBinDeleteManyResult,
  FormBinItem,
  FormBinRestoreManyResult,
  FormBinSort,
  FormBinStats,
} from "@/features/form/types/formBin.types";

// `eventId` = lixeira do evento; sem ele, a lixeira da biblioteca (forms individuais do usuário).
// A chave do evento fica sob ["events", id, "forms"], então invalidar a lista de forms do evento também atualiza a lixeira.
const binKeyRoot = (eventId: string | null) => (eventId ? ["events", eventId, "forms", "bin"] : ["forms", "bin"]);

export interface UseFormBinListParams {
  eventId: string | null;
  page: number;
  limit: number;
  search?: string;
  sort?: FormBinSort;
  enabled?: boolean;
}

export function useFormBinList({ eventId, page, limit, search, sort, enabled = true }: UseFormBinListParams) {
  return useQuery({
    queryKey: [...binKeyRoot(eventId), { page, limit, search: search || null, sort: sort ?? null }],
    queryFn: () =>
      fetchPagination<FormBinItem, { stats: FormBinStats }>({
        endpoint: FORM_BIN_ENDPOINTS.LIST(eventId),
        query: { page, limit, search: search || undefined, sort },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 30,
  });
}

// Mutações da lixeira; ao terminar, atualizam a própria lixeira e as listas de onde o form sai/volta.
export function useFormBinMutations(eventId: string | null) {
  const queryClient = useQueryClient();
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: binKeyRoot(eventId) });
    if (eventId) {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "resources"] });
    } else {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    }
  };

  const restore = useRequestMutation<Response<unknown>, string>({
    requestConfig: (id) => ({ endpoint: FORM_BIN_ENDPOINTS.RESTORE(eventId, id), method: "PATCH" }),
    onSuccess: refresh,
  });
  const restoreMany = useRequestMutation<Response<FormBinRestoreManyResult>, string[]>({
    requestConfig: (ids) => ({ endpoint: FORM_BIN_ENDPOINTS.RESTORE_MANY(eventId), method: "PATCH", data: { ids } }),
    onSuccess: refresh,
  });
  const restoreAll = useRequestMutation<Response<{ restoredCount: number }>, void>({
    requestConfig: () => ({ endpoint: FORM_BIN_ENDPOINTS.RESTORE_ALL(eventId), method: "PATCH" }),
    onSuccess: refresh,
  });
  const permanentDelete = useRequestMutation<Response<{ deletedCount: number }>, string>({
    requestConfig: (id) => ({ endpoint: FORM_BIN_ENDPOINTS.PERMANENT_DELETE(eventId, id), method: "DELETE" }),
    onSuccess: refresh,
  });
  const permanentDeleteMany = useRequestMutation<Response<FormBinDeleteManyResult>, string[]>({
    requestConfig: (ids) => ({ endpoint: FORM_BIN_ENDPOINTS.PERMANENT_DELETE_MANY(eventId), method: "DELETE", data: { ids } }),
    onSuccess: refresh,
  });
  const emptyBin = useRequestMutation<Response<{ deletedCount: number }>, void>({
    requestConfig: () => ({ endpoint: FORM_BIN_ENDPOINTS.EMPTY(eventId), method: "DELETE" }),
    onSuccess: refresh,
  });

  return { restore, restoreMany, restoreAll, permanentDelete, permanentDeleteMany, emptyBin };
}
