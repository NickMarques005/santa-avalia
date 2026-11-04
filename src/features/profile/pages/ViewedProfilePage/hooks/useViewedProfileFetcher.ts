import { useMemo } from "react";
import { useGetPublicProfile } from "@/features/profile/services/useProfileQueries.api";

export const useViewedProfileFetcher = (decodedUsername: string | null) => {
  const username = decodedUsername ?? undefined;
  const enabled = Boolean(username);

  const profileQuery = useGetPublicProfile(username);
  const profile = profileQuery.data?.data ?? null;
  const { isLoading, isFetching, error } = profileQuery;
  const isError = Boolean(error);

  const loading = isLoading || isFetching;

  const errorMessage: string | null = useMemo(() => {
    if (!isError || !error) return null;
    return error.message || "Não foi possível carregar o perfil.";
  }, [isError, error]);

  const notFound: boolean = useMemo(() => {
    if (!enabled) return false;
    if (isError) return (error as { status?: number } | null)?.status === 404;
    return !loading && profile == null;
  }, [enabled, isError, error, loading, profile]);

  return {
    loading,
    profileUser: profile,
    error: errorMessage,
    notFound,
    profileQuery,
  };
};

export default useViewedProfileFetcher;
