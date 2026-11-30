import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { RestoreManyFormsResult } from "./useRestoreManyEventForms.api";

export interface RestoreManyMyFormsVars {
  formIds: string[];
}

// POST forms/restore { ids } — desarquivar em lote na biblioteca; o backend só aceita forms individuais
// que o usuário edita (form de evento volta em `failed`).
export function useRestoreManyMyForms() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<RestoreManyFormsResult>, RestoreManyMyFormsVars>({
    requestConfig: ({ formIds }) => ({
      endpoint: MY_FORM_ENDPOINTS.RESTORE_MANY,
      method: "POST",
      data: { ids: formIds },
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useRestoreManyMyForms;
