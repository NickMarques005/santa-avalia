import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import { SessionRemovalContext, useOptimisticSessionRemoval } from "./useOptimisticSessionRemoval";

interface RevokeUserSessionVariables {
  sessionId: string;
}

export const useRevokeUserSession = () => {
  const optimistic = useOptimisticSessionRemoval<RevokeUserSessionVariables>(
    (session, { sessionId }) => session.sessionId === sessionId,
  );

  return useRequestMutation<Response<null>, Error, RevokeUserSessionVariables, SessionRemovalContext>({
    requestConfig: ({ sessionId }) => ({
      endpoint: SETTINGS_ENDPOINTS.REVOKE_USER_SESSION,
      method: "DELETE",
      pathParams: sessionId
    }),
    ...optimistic,
  });
};
