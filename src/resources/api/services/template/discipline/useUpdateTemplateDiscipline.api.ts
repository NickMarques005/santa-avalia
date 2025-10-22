import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { TemplateDiscipline, UpdateTemplateDisciplineDto } from "@/shared/types/features/template/template-discipline.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export function useUpdateTemplateDiscipline(options?: UseMutationOptions<TemplateDiscipline, Error, { id: string; values: UpdateTemplateDisciplineDto }>) {
  const queryClient = useQueryClient();
  return useRequestMutation<TemplateDiscipline, { id: string; values: UpdateTemplateDisciplineDto }>({
    requestConfig: ({ id, values }) => ({
      endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.UPDATE(id),
      method: "PATCH",
      body: values,
    }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"]});
      if (variables?.id) queryClient.invalidateQueries({ queryKey: ["template-discipline", variables.id]});
      options?.onSuccess?.(data, variables, context);
    },
    ...options,
  });
}