import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export function useDeleteTemplateDiscipline(options?: UseMutationOptions<void, Error, { id: string; hard?: boolean }>) {
  const queryClient = useQueryClient();
  return useRequestMutation<void, { id: string; hard?: boolean }>({
    requestConfig: ({ id, hard }) => ({
      endpoint: hard ? `${TEMPLATE_DISCIPLINE_ENDPOINTS.DELETE(id)}?hard=true` : TEMPLATE_DISCIPLINE_ENDPOINTS.DELETE(id),
      method: "DELETE",
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"]});
      if (variables?.id) queryClient.invalidateQueries({ queryKey: ["template-discipline", variables.id]});
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}