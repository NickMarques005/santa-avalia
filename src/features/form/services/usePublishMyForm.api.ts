import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";

export interface PublishMyFormVars {
  formId: string;
}

// POST forms/:id/publish — backend exige status "draft" e ao menos 1 seção
// (`publishFormService`); validação mais rica (título, ≥1 pergunta,
// pontuação completa) roda no cliente antes de chamar isto, ver
// `publishValidation.ts`.
export function usePublishMyForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormOverviewItem, PublishMyFormVars>({
    requestConfig: ({ formId }) => ({
      endpoint: MY_FORM_ENDPOINTS.PUBLISH(formId),
      method: "POST",
    }),
    onSuccess: (_data, { formId }) => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
      queryClient.invalidateQueries({ queryKey: ["forms", formId] });
    },
  });
}

export default usePublishMyForm;
