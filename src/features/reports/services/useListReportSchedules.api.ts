import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportSchedule } from "@/shared/types/report/report.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseQueryOptions, UseQueryResult } from "@tanstack/react-query";

// GET /api/reports/schedules
// (agendamentos do usuário logado, não paginado — volume baixo por natureza).
//
// Devolve
// `ReportSchedule[]` corretamente formatado (`fmt()`, id-keyed), incluindo
// `reportConfig.blockParams`.
export function useListReportSchedules(
  eventId?: string,
  options?: Omit<
    UseQueryOptions<Response<ReportSchedule[]>, Error, Response<ReportSchedule[]>>,
    "queryKey" | "queryFn"
  >
): UseQueryResult<Response<ReportSchedule[]>, Error> {
  return useRequestQuery<Response<ReportSchedule[]>>(
    ["reports", "schedules", { eventId: eventId ?? null }],
    { endpoint: REPORT_ENDPOINTS.SCHEDULES, method: "GET", queryParams: eventId ? { eventId } : undefined },
    options
  );
}

export default useListReportSchedules;
