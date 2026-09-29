import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormTemplate } from "@/features/templates/types/template-form.types";
import type { Response } from "@/shared/types/api/response.types";

export interface CreateTemplateFromFormVars {
  formId: string;
}

// POST forms/:id/save-as-template — já confirmado existente no backend
// para forms próprios (RDN-3B §4). Reaproveitado aqui também pra "Criar
// template a partir dele", quando o form é de outro dono e está
// público/unlisted (ação de não-dono, RDN-3G)
// Backend responde envelopado (`{ data, message, type }`, ver
// `handleSuccess`) — nunca tipar o retorno como `FormTemplate` puro, senão
// `mutateAsync(...).id` vem `undefined` (ver useCreateEventForm.api.ts).
export function useCreateTemplateFromForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<FormTemplate>, CreateTemplateFromFormVars>({
    requestConfig: ({ formId }) => ({
      endpoint: MY_FORM_ENDPOINTS.SAVE_AS_TEMPLATE(formId),
      method: "POST",
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["template-forms"] });
    },
  });
}

export default useCreateTemplateFromForm;
