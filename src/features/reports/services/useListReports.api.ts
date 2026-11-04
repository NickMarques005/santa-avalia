import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { ReportFormatType, ReportItem, ReportListOrigin, ReportListSort, ReportType } from "@/features/reports/types/report.types";

export interface UseListReportsParams {
  page?: number;
  limit?: number;
  eventId?: string;
  type?: ReportType;
  format?: ReportFormatType;
  origin?: ReportListOrigin;
  search?: string;
  sort?: ReportListSort;
  enabled?: boolean;
}

// Lista relatórios persistidos (progress/RDN-reports-postevento.md §12 — GET /api/reports).
//
// Verificado contra o backend real (progress/PROGRESS.md §25): `GET /reports`
// devolve `ReportItem[]` completo (documento formatado por `fmt()`, id-keyed),
// não a `CompactReportView` mais enxuta que a RDN original propunha —
// `CompactReportView` nunca foi implementada no backend (dead code lá), não
// usar como tipo de retorno daqui. Envelope confirmado: `data` = array,
// `meta = {total,page,limit,totalPages}` — bate com `PaginatedResult`.
export function useListReports({
  page = 1,
  limit = 20,
  eventId,
  type,
  format,
  origin,
  search,
  sort,
  enabled = true,
}: UseListReportsParams = {}): UseQueryResult<PaginatedResult<ReportItem>, Error> {
  const key = [
    "reports",
    "list",
    {
      page,
      limit,
      eventId: eventId ?? null,
      type: type ?? null,
      format: format ?? null,
      origin: origin ?? null,
      search: search ?? null,
      sort: sort ?? null,
    },
  ] as const;

  return useQuery<PaginatedResult<ReportItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<ReportItem>({
        endpoint: REPORT_ENDPOINTS.LIST,
        query: { page, limit, eventId, type, format, origin, search: search || undefined, sort },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 30,
    retry: 2,
  });
}

export default useListReports;
