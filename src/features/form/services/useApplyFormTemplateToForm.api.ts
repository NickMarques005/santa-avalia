import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { Form } from "@/features/form/types/form.types";

export interface ApplyFormTemplateToFormVars {
  formId: string;
  templateId: string;
}

// POST forms/:id/apply-template/:templateId — sobrescreve um form `single`
// já existente (só permitido em draft) com o conteúdo do template. Usado
// pelo seletor de templates dentro do Form Builder (BuildFormTemplatesPage).
// Diferente de useCreateStandaloneFormFromTemplate: aquele cria um form
// NOVO a partir do template; este aplica dentro de um form que já existe.
export function useApplyFormTemplateToForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<Form>, ApplyFormTemplateToFormVars>({
    requestConfig: ({ formId, templateId }) => ({
      endpoint: MY_FORM_ENDPOINTS.APPLY_TEMPLATE(formId, templateId),
      method: "POST",
    }),
    onSuccess: (_data, { formId }) => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
      queryClient.invalidateQueries({ queryKey: ["form", formId] });
    },
  });
}

export default useApplyFormTemplateToForm;
