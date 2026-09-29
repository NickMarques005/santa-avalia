import { useMutation } from "@tanstack/react-query";
import { makeRequest } from "@/resources/api/MakeRequest";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export interface FormViewLinkResponse {
  viewToken: string;
}

// POST forms/:id/view-link — get-or-create (RDN-3M §6): se já existe
// viewToken, devolve o mesmo; se não, gera e persiste. Só faz sentido pra
// forms `type:"single"` (ver `progress/rdns/RDN - prompt-single-form-view-link.md`).
// Backend responde via `handleSuccess` (`{ data: { viewToken } }`, ver
// `responseHandler.ts`) — por isso não usa `useRequestMutation` puro, que
// devolveria o envelope inteiro em vez do `viewToken`.
export function useCreateFormViewLink() {
  return useMutation<FormViewLinkResponse, Error, string>({
    mutationFn: async (formId) => {
      const res = await makeRequest<{ data: FormViewLinkResponse }>({
        endpoint: MY_FORM_ENDPOINTS.CREATE_VIEW_LINK(formId),
        method: "POST",
      });
      return res.data;
    },
    retry: 1,
  });
}

export default useCreateFormViewLink;
