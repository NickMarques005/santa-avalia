import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { RecentFormItemData } from "@/features/form/types/form.item.types";

interface UseGetRecentFormsArgs {
  limit?: number;
  enabled?: boolean;
}

// GET forms/recent — feed global (não user-scoped), backend limita a N
// registros ordenado por lastEditedAt. Não reaproveitar useMyFormsService
// aqui: é outro escopo de dado, não uma fatia do "meus formulários" (RDN-3G)
export function useGetRecentForms({ limit, enabled = true }: UseGetRecentFormsArgs = {}) {
  return useRequestQuery<RecentFormItemData[]>(
    ["forms", "recent", limit ?? null],
    {
      endpoint: MY_FORM_ENDPOINTS.GET_RECENT_FORMS,
      method: "GET",
      queryParams: limit !== undefined ? { limit } : undefined,
    },
    { staleTime: 1000 * 60 * 2, enabled },
  );
}

export default useGetRecentForms;
