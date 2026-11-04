import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportSchedule } from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export interface UpdateReportScheduleVariables {
  scheduleId: string;
  // Só o que o backend aceita editar (UpdateReportScheduleDto): ligar/desligar e reprogramar.
  payload: {
    enabled?: boolean;
    scheduledAt?: string;
    weekday?: number;
    hour?: number;
  };
}

// PATCH /api/reports/schedules/:scheduleId — progress/RDN-reports-postevento.md §12.
export function useUpdateReportSchedule(
  options?: UseMutationOptions<Response<ReportSchedule>, Error, UpdateReportScheduleVariables>
) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<ReportSchedule>, UpdateReportScheduleVariables>({
    // `...options` antes do `onSuccess`: senão o do chamador sobrescreve a invalidação abaixo.
    ...options,
    requestConfig: ({ scheduleId, payload }) => ({
      endpoint: REPORT_ENDPOINTS.SCHEDULE(scheduleId),
      method: "PATCH",
      data: payload,
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["reports", "schedules"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
  });
}

export default useUpdateReportSchedule;
