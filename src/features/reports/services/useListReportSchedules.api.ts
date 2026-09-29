import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportSchedule } from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseQueryOptions, UseQueryResult } from "@tanstack/react-query";

// progress/RDN-reports-postevento.md §12 — GET /api/reports/schedules
// (agendamentos do usuário logado, não paginado — volume baixo por natureza).
//
// Verificado contra o backend real (progress/PROGRESS.md §25): devolve
// `ReportSchedule[]` corretamente formatado (`fmt()`, id-keyed), incluindo
// `reportConfig.blockParams` correto (o bug de Map do Mongoose zerando
// `blockParams` em create/update foi corrigido do lado do backend).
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
