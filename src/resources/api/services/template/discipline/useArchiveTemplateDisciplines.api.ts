import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export function useArchiveTemplateDiscipline(options?: UseMutationOptions<TemplateDiscipline, Error, { id: string; reason?: string }>) {
  const queryClient = useQueryClient();
  return useRequestMutation<TemplateDiscipline, { id: string; reason?: string }>({
    requestConfig: ({ id, reason }) => ({
      endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.ARCHIVE(id),
      method: "POST",
      body: reason ? { reason } : undefined,
    }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"]});
      if (variables?.id) queryClient.invalidateQueries({ queryKey: ["template-discipline", variables.id]});
      options?.onSuccess?.(data, variables, context);
    },
    ...options,
  });
}