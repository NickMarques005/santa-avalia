import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { FormTemplate } from "@/features/templates/types/template-form.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export interface SetFormTemplateVisibilityVars {
  id: string;
  visibility: "shared" | "global";
}

// PATCH .../:id/visibility — só promove (personal→shared: dono/admin;
// qualquer→global: admin only), nunca rebaixa (regra do backend).
// Backend responde envelopado (`{ data, message, type }`) — nunca tipar como
// `FormTemplate` puro, senão `mutateAsync(...).id` vem `undefined`.
export function useSetFormTemplateVisibility(
  options?: UseMutationOptions<Response<FormTemplate>, Error, SetFormTemplateVisibilityVars>,
) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<FormTemplate>, SetFormTemplateVisibilityVars>({
    requestConfig: ({ id, visibility }) => ({
      endpoint: TEMPLATE_FORM_ENDPOINTS.SET_VISIBILITY(id),
      method: "PATCH",
      data: { visibility },
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-forms"] });
      if (variables?.id) queryClient.invalidateQueries({ queryKey: ["template-form", variables.id] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}
