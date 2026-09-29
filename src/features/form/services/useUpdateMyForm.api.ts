import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";
import type { UpdateStandaloneFormDto } from "@/features/form/types/form.dto.types";

export interface UpdateMyFormVars {
  formId: string;
  payload: UpdateStandaloneFormDto;
}

// PATCH forms/:id — edição de informações básicas de um form individual
// (fora de qualquer evento). Equivalente de useUpdateEventForm pro form
// global de MY_FORM_ENDPOINTS (RDN-3G).
export function useUpdateMyForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormOverviewItem, UpdateMyFormVars>({
    requestConfig: ({ formId, payload }) => ({
      endpoint: MY_FORM_ENDPOINTS.UPDATE(formId),
      method: "PATCH",
      data: payload,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useUpdateMyForm;
