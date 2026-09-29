import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { FormTemplate } from "@/features/templates/types/template-form.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

// Backend responde envelopado (`{ data, message, type }`) — nunca tipar como
// `FormTemplate` puro, senão `mutateAsync(...).id` vem `undefined`.
export function useIncrementFormTemplateUsage(options?: UseMutationOptions<Response<FormTemplate>, Error, { id: string }>) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<FormTemplate>, { id: string }>({
    requestConfig: ({ id }) => ({
      endpoint: TEMPLATE_FORM_ENDPOINTS.INCREMENT_USAGE(id),
      method: "POST",
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-forms"] });
      if (variables?.id)
        queryClient.invalidateQueries({ queryKey: ["template-form", variables.id] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}
