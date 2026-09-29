import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportSchedule } from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export type CreateReportScheduleDto = Omit<
  ReportSchedule,
  "id" | "createdBy" | "updatedBy" | "createdAt" | "updatedAt" | "lastRunAt" | "nextRunAt"
>;

// progress/RDN-reports-postevento.md §9/§12 — POST /api/reports/schedules.
// `reportConfig.persist` não existe no tipo (agendado é sempre persistido).
export function useCreateReportSchedule(
  options?: UseMutationOptions<Response<ReportSchedule>, Error, CreateReportScheduleDto>
) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<ReportSchedule>, CreateReportScheduleDto>({
    // `...options` antes do `onSuccess`: senão o do chamador sobrescreve a
    // invalidação de cache abaixo (que já repassa pro onSuccess do chamador).
    ...options,
    requestConfig: (body) => ({
      endpoint: REPORT_ENDPOINTS.SCHEDULES,
      method: "POST",
      data: body,
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["reports", "schedules"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
  });
}

export default useCreateReportSchedule;
