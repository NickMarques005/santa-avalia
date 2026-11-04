import { useQueryClient } from "@tanstack/react-query";
import { Response } from "@/shared/types/api/response.types";
import { UserSession } from "@/features/user/types/session.types";
import { USER_SESSIONS_QUERY_KEY } from "./getUserSessions";

type SessionsCache = Response<UserSession[]> | undefined;

export interface SessionRemovalContext {
  previous: SessionsCache;
}

// Tira a(s) sessão(ões) do cache na hora, devolve o cache anterior se a API falhar e
// sempre revalida no fim — a lista real é a do servidor.
export const useOptimisticSessionRemoval = <TVariables>(
  shouldRemove: (session: UserSession, variables: TVariables) => boolean,
) => {
  const queryClient = useQueryClient();

  return {
    onMutate: async (variables: TVariables) => {
      await queryClient.cancelQueries({ queryKey: USER_SESSIONS_QUERY_KEY });
      const previous = queryClient.getQueryData<SessionsCache>(USER_SESSIONS_QUERY_KEY);
      queryClient.setQueryData<SessionsCache>(USER_SESSIONS_QUERY_KEY, (old) =>
        old?.data && { ...old, data: old.data.filter((session) => !shouldRemove(session, variables)) },
      );
      return { previous };
    },
    onError: (_error: Error, _variables: TVariables, context?: SessionRemovalContext) => {
      if (context?.previous) queryClient.setQueryData(USER_SESSIONS_QUERY_KEY, context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: USER_SESSIONS_QUERY_KEY }),
  };
};
