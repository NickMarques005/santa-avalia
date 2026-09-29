import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";

// Backend responde envelopado (`{ success, message }`, sem `data`) — tipado
// aqui por consistência com os demais hooks de FormTemplate, ainda que não
// haja payload pra desembrulhar.
export function useDeleteFormTemplate(options?: UseMutationOptions<Response<void>, Error, { id: string; hard?: boolean }>) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<void>, { id: string; hard?: boolean }>({
    requestConfig: ({ id, hard }) => ({
      endpoint: hard ? `${TEMPLATE_FORM_ENDPOINTS.DELETE(id)}?hard=true` : TEMPLATE_FORM_ENDPOINTS.DELETE(id),
      method: "DELETE",
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-forms"] });
      if (variables?.id) queryClient.invalidateQueries({ queryKey: ["template-form", variables.id] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}
