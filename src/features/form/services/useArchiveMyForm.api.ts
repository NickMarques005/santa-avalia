import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";

export interface ArchiveMyFormVars {
  formId: string;
}

// POST forms/:id/archive — mesma regra de FORM_ENDPOINTS.ARCHIVE (exige
// status "published")
export function useArchiveMyForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormOverviewItem, ArchiveMyFormVars>({
    requestConfig: ({ formId }) => ({
      endpoint: MY_FORM_ENDPOINTS.ARCHIVE(formId),
      method: "POST",
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useArchiveMyForm;
