import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { USER_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { LEGAL_DOCUMENTS } from "@/legal/legalDocuments.constants";
import type { Response } from "@/shared/types/api/response.types";
import type { UserLegalAcceptance } from "@/features/user/types/user.types";

/** Registra o aceite das versões vigentes e atualiza o usuário no contexto (o modal some na hora). */
export function useAcceptLegal() {
  const { updateUserFields } = useUser();

  return useRequestMutation<Response<UserLegalAcceptance>, void>({
    requestConfig: () => ({
      endpoint: USER_ENDPOINTS.ACCEPT_LEGAL,
      method: "POST",
      data: {
        termsVersion: LEGAL_DOCUMENTS.terms.version,
        privacyVersion: LEGAL_DOCUMENTS.privacy.version,
      },
    }),
    onSuccess: (response) => {
      if (response.data) updateUserFields({ legal: response.data });
    },
  });
}
