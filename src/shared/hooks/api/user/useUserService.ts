import { useGetUserData } from "@/resources/api/services/user";
import { useCheckCurrentUserSession } from "@/resources/api/services/user/useCheckCurrentUserSession.api";

export function useUserService() {
  const userQuery = useGetUserData();
  const sessionQuery = useCheckCurrentUserSession();

  return {
    isUserLoading: userQuery.isLoading,
    isUserFetching: userQuery.isFetching,
    isUserPending: userQuery.isPending,
    userError: userQuery.error,
    fetchUser: userQuery.refetch,
    checkCurrentUserSession: sessionQuery.refetch,
    userQuery,
    sessionQuery,
  };
}