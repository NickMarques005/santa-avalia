import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { AdminReportFilterOptions } from "@/features/admin/types/adminReport.types";

// Eventos e autores que têm relatórios — alimenta os filtros "Evento" e "Criado por".
export function useGetReportFilterOptions(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<AdminReportFilterOptions>>(
    ["admin", "reports", "filter-options"],
    {
      endpoint: ADMIN_ENDPOINTS.GET_REPORT_FILTER_OPTIONS,
      method: "GET",
    },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 5,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  );
}
