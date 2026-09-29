import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";

export interface DuplicateFormIntoMineVars {
  formId: string;
}

// POST forms/:id/duplicate-into-mine — duplica um form visível (público ou
// unlisted) de outro dono pra biblioteca própria do usuário atual. Ação de
// não-dono ("Criar formulário a partir dele"), nunca edita o original —
// dono continua sendo só quem criou (RDN-3G)
export function useDuplicateFormIntoMine() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormOverviewItem, DuplicateFormIntoMineVars>({
    requestConfig: ({ formId }) => ({
      endpoint: MY_FORM_ENDPOINTS.DUPLICATE_FROM(formId),
      method: "POST",
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useDuplicateFormIntoMine;
