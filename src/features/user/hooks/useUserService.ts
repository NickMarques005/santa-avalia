import { useGetUserData } from "@/features/user/services";
import { useCheckCurrentUserSession } from "@/features/user/services/useCheckCurrentUserSession.api";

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