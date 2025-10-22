import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export function useUnarchiveTemplateDiscipline(
  options?: UseMutationOptions<TemplateDiscipline, Error, { id: string }>
) {
  const queryClient = useQueryClient();
  return useRequestMutation<TemplateDiscipline, { id: string }>({
    requestConfig: ({ id }) => ({
      endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.UNARCHIVE(id),
      method: "POST",
    }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"] });
      if (variables?.id)
        queryClient.invalidateQueries({
          queryKey: ["template-discipline", variables.id],
        });
      options?.onSuccess?.(data, variables, context);
    },
    ...options,
  });
}
