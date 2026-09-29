import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export function useArchiveTemplateDiscipline(options?: UseMutationOptions<TemplateDiscipline, Error, { id: string; reason?: string }>) {
  const queryClient = useQueryClient();
  return useRequestMutation<TemplateDiscipline, { id: string; reason?: string }>({
    requestConfig: ({ id, reason }) => ({
      endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.ARCHIVE(id),
      method: "POST",
      data: reason ? { reason } : undefined,
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"]});
      if (variables?.id) queryClient.invalidateQueries({ queryKey: ["template-discipline", variables.id]});
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}