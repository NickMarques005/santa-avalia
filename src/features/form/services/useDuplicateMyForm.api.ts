import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";

export interface DuplicateMyFormVars {
  formId: string;
  title?: string;
}

// POST forms/:id/duplicate — duplica um form próprio do usuário (dono
// duplicando o próprio form). Distinto de useDuplicateFormIntoMine
// (forms/:id/duplicate-into-mine), que copia um form visível de outro
// dono pra biblioteca própria (RDN-3G).
export function useDuplicateMyForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormOverviewItem, DuplicateMyFormVars>({
    requestConfig: ({ formId, title }) => ({
      endpoint: MY_FORM_ENDPOINTS.DUPLICATE(formId),
      method: "POST",
      data: title ? { title } : undefined,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useDuplicateMyForm;
