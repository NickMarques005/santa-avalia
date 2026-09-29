import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";
import { BulkTemplateActionResult } from "@/features/templates/types/template-bulk-action.types";

export function useBulkArchiveTemplateDisciplines(
  options?: UseMutationOptions<BulkTemplateActionResult, Error, { ids: string[] }>,
) {
  const queryClient = useQueryClient();
  return useRequestMutation<BulkTemplateActionResult, { ids: string[] }>({
    requestConfig: ({ ids }) => ({
      endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.BULK_ARCHIVE,
      method: "POST",
      data: { ids },
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}
