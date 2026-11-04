import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

// DELETE /api/reports/schedules/:scheduleId — quem tem `canGenerateReports` no evento (progress/RDN-reports-postevento.md §12).
export function useDeleteReportSchedule(options?: UseMutationOptions<Response<null>, Error, string>) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<null>, string>({
    ...options,
    requestConfig: (scheduleId) => ({
      endpoint: REPORT_ENDPOINTS.SCHEDULE(scheduleId),
      method: "DELETE",
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["reports", "schedules"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
  });
}

export default useDeleteReportSchedule;
