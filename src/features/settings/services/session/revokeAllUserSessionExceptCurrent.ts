import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { SessionRemovalContext, useOptimisticSessionRemoval } from "./useOptimisticSessionRemoval";

export const useRevokeAllUserSessionsExceptCurrent = () => {
  const optimistic = useOptimisticSessionRemoval<void>((session) => !session.isCurrent);

  return useRequestMutation<Response<null>, Error, void, SessionRemovalContext>({
    requestConfig: () => ({
      endpoint: SETTINGS_ENDPOINTS.REVOKE_ALL_EXCEPT_CURRENT_SESSION,
      method: "DELETE",
    }),
    ...optimistic,
  });
};
