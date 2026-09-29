import { useMutation } from "@tanstack/react-query";
import { makeRequest } from "@/resources/api/MakeRequest";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormViewLinkResponse } from "./useCreateFormViewLink.api";

// POST forms/:id/view-link/regenerate — sempre gera um novo token,
// invalidando o anterior imediatamente (RDN-3M §6). Usado quando o dono
// suspeita que o link vazou. Mesmo envelope de `useCreateFormViewLink`
// (`{ data: { viewToken } }`) — precisa desembrulhar `data`.
export function useRegenerateFormViewLink() {
  return useMutation<FormViewLinkResponse, Error, string>({
    mutationFn: async (formId) => {
      const res = await makeRequest<{ data: FormViewLinkResponse }>({
        endpoint: MY_FORM_ENDPOINTS.REGENERATE_VIEW_LINK(formId),
        method: "POST",
      });
      return res.data;
    },
    retry: 1,
  });
}

export default useRegenerateFormViewLink;
