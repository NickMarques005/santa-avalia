import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { CreateTemplateDisciplineDto, TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export function useCreateTemplateDiscipline(options?: UseMutationOptions<TemplateDiscipline, Error, CreateTemplateDisciplineDto>) {
  const queryClient = useQueryClient();
  return useRequestMutation<TemplateDiscipline, CreateTemplateDisciplineDto>({
    requestConfig: (body) => ({
      endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.CREATE,
      method: "POST",
      data: body,
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"]});
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}
