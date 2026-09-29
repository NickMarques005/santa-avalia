import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";
import type { CreateStandaloneFormDto } from "@/features/form/types/form.dto.types";

// POST forms — cria form avulso type:"single" (status "draft"), fora de
// qualquer evento. Usado pelo painel global "Criar Formulário" (RDN-3G)
// Backend responde envelopado (`{ data, message, type }`, ver
// `handleSuccess`) — nunca tipar o retorno como `FormOverviewItem` puro,
// senão `mutateAsync(...).id` vem `undefined` (ver bug de "criar a partir
// de versão" mandando PATCH /forms/undefined).
export function useCreateStandaloneForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<FormOverviewItem>, CreateStandaloneFormDto>({
    requestConfig: (payload) => ({
      endpoint: MY_FORM_ENDPOINTS.CREATE,
      method: "POST",
      data: payload,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useCreateStandaloneForm;
