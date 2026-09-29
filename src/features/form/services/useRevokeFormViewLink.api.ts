import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

// DELETE forms/:id/view-link — revoga o link (viewToken volta a null,
// RDN-3M §6). Não deleta o formulário, só corta o acesso via link.
export function useRevokeFormViewLink() {
  return useRequestMutation<void, string>({
    requestConfig: (formId) => ({
      endpoint: MY_FORM_ENDPOINTS.REVOKE_VIEW_LINK(formId),
      method: "DELETE",
    }),
  });
}

export default useRevokeFormViewLink;
