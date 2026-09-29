import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { UseQueryResult } from "@tanstack/react-query";

export interface ResolvePublicReportShareResponse {
  downloadUrl: string;
}

// Rota pública (sem auth) — GET /reports/public/:token?format=json
// (progress/RDN-reports-postevento.md §10). Cada resolução conta como um
// acesso no magic link (`accessCount`/`maxAccesses`), por isso nunca refaz a
// chamada sozinha: sem retry, sem refetch por foco/reconexão e sem cache reaproveitado.
export function useResolvePublicReportShare(
  token: string | undefined,
): UseQueryResult<Response<ResolvePublicReportShareResponse>, Error> {
  return useRequestQuery<Response<ResolvePublicReportShareResponse>>(
    ["reports", "public-share", token],
    {
      endpoint: REPORT_ENDPOINTS.PUBLIC_SHARE(token ?? ""),
      method: "GET",
      queryParams: { format: "json" },
    },
    {
      enabled: !!token,
      retry: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      staleTime: Infinity,
      gcTime: 0,
    },
  );
}

export default useResolvePublicReportShare;
