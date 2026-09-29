import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";

export interface RestoreMyFormVars {
  formId: string;
}

// POST forms/:id/restore — mesma regra de FORM_ENDPOINTS.RESTORE (exige
// status "archived", sempre volta pra "draft")
export function useRestoreMyForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormOverviewItem, RestoreMyFormVars>({
    requestConfig: ({ formId }) => ({
      endpoint: MY_FORM_ENDPOINTS.RESTORE(formId),
      method: "POST",
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useRestoreMyForm;
