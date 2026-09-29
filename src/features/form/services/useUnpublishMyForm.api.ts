import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";

export interface UnpublishMyFormVars {
  formId: string;
}

// POST forms/:id/unpublish — backend exige status "published"; erro real de
// regra de negócio (form type "single" sem restrição, ver publishFormService
// vs unpublishFormService) vem via toast (4xx).
export function useUnpublishMyForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormOverviewItem, UnpublishMyFormVars>({
    requestConfig: ({ formId }) => ({
      endpoint: MY_FORM_ENDPOINTS.UNPUBLISH(formId),
      method: "POST",
    }),
    onSuccess: (_data, { formId }) => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
      queryClient.invalidateQueries({ queryKey: ["forms", formId] });
    },
  });
}

export default useUnpublishMyForm;
