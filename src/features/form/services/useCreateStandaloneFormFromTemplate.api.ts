import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";
import type { CreateStandaloneFormFromTemplateDto } from "@/features/form/types/form.dto.types";

export interface CreateStandaloneFormFromTemplateVars {
  templateId: string;
  payload?: CreateStandaloneFormFromTemplateDto;
}

// POST forms/from-template/:templateId — copia o template como snapshot
// independente; editar o template depois não afeta o form já criado.
// Endpoint já existente no backend (form.routes.ts), RDN-3G
// Backend responde envelopado (`{ data, message, type }`) — ver nota em
// useCreateStandaloneForm.api.ts.
export function useCreateStandaloneFormFromTemplate() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<FormOverviewItem>, CreateStandaloneFormFromTemplateVars>({
    requestConfig: ({ templateId, payload }) => ({
      endpoint: MY_FORM_ENDPOINTS.USE_TEMPLATE(templateId),
      method: "POST",
      data: payload ?? {},
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useCreateStandaloneFormFromTemplate;
