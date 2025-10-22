import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { CreateTemplateDisciplineDto, TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export function useCreateTemplateDiscipline(options?: UseMutationOptions<TemplateDiscipline, Error, CreateTemplateDisciplineDto>) {
  const queryClient = useQueryClient();
  return useRequestMutation<TemplateDiscipline, CreateTemplateDisciplineDto>({
    requestConfig: (body) => ({
      endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.CREATE,
      method: "POST",
      body,
    }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"]});
      options?.onSuccess?.(data, variables, context);
    },
    ...options,
  });
}
