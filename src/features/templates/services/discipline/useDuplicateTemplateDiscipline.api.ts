import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

// Backend responde envelopado (`{ data, message, type }`) — mesmo cuidado de
// useDuplicateFormTemplate.api.ts, nunca tipar como TemplateDiscipline puro.
export function useDuplicateTemplateDiscipline(
  options?: UseMutationOptions<Response<TemplateDiscipline>, Error, { id: string }>,
) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<TemplateDiscipline>, { id: string }>({
    requestConfig: ({ id }) => ({
      endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.DUPLICATE(id),
      method: "POST",
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}

export default useDuplicateTemplateDiscipline;
