import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";
import { BulkTemplateActionResult } from "@/features/templates/types/template-bulk-action.types";
import type { Response } from "@/shared/types/api/response.types";

// Backend responde envelopado (`{ data, message, type }`) — nunca tipar como
// `BulkTemplateActionResult` puro.
export function useBulkArchiveFormTemplates(
  options?: UseMutationOptions<Response<BulkTemplateActionResult>, Error, { ids: string[] }>,
) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<BulkTemplateActionResult>, { ids: string[] }>({
    requestConfig: ({ ids }) => ({
      endpoint: TEMPLATE_FORM_ENDPOINTS.BULK_ARCHIVE,
      method: "POST",
      data: { ids },
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-forms"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}
