import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";
import { BulkTemplateActionResult } from "@/features/templates/types/template-bulk-action.types";

export function useBulkDeleteTemplateDisciplines(
  options?: UseMutationOptions<BulkTemplateActionResult, Error, { ids: string[]; hard?: boolean }>,
) {
  const queryClient = useQueryClient();
  return useRequestMutation<BulkTemplateActionResult, { ids: string[]; hard?: boolean }>({
    requestConfig: ({ ids, hard }) => ({
      endpoint: hard
        ? `${TEMPLATE_DISCIPLINE_ENDPOINTS.BULK_DELETE}?hard=true`
        : TEMPLATE_DISCIPLINE_ENDPOINTS.BULK_DELETE,
      method: "DELETE",
      data: { ids },
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}
