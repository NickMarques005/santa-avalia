import { useCallback } from "react";
import type { AppUser } from "@/features/user/types/user.types";
import { useGetProfile } from "@/resources/api/services/user/useGetProfileData.api";

export function useProfileService(username?: string, enabled = true) {
  const profileQuery = useGetProfile(username, enabled);

  const profile: AppUser | null = profileQuery.data?.data ?? null;

  const refetch = useCallback(() => {
    return profileQuery.refetch();
  }, [profileQuery]);

  return {
    // dados
    profile,
    // estados
    isLoading: profileQuery.isLoading,
    isFetching: profileQuery.isFetching,
    isError: !!profileQuery.error,
    error: profileQuery.error,

    refetch,
    profileQuery,
  };
}