import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { CreateFormTemplateDto, FormTemplate } from "@/features/templates/types/template-form.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

// Backend responde envelopado (`{ data, message, type }`, ver `handleSuccess`)
// — nunca tipar o retorno como `FormTemplate` puro, senão `mutateAsync(...).id`
// vem `undefined` (ver useCreateEventForm.api.ts).
export function useCreateFormTemplate(options?: UseMutationOptions<Response<FormTemplate>, Error, CreateFormTemplateDto>) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<FormTemplate>, CreateFormTemplateDto>({
    requestConfig: (body) => ({
      endpoint: TEMPLATE_FORM_ENDPOINTS.CREATE,
      method: "POST",
      data: body,
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-forms"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}
