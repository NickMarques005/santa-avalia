import { useProfileService } from "@/shared/hooks/api/user/useProfileService";
import { useMemo } from "react";

export const useViewedProfileFetcher = (decodedUsername: string | null) => {
  const username = decodedUsername ?? undefined;
  const enabled = Boolean(username);

  const { profile, isLoading, isFetching, isError, error, profileQuery } =
    useProfileService(username, enabled);

  const loading = isLoading || isFetching;

  const errorMessage: string | null = useMemo(() => {
    if (!isError || !error) return null;
    const anyErr = error as any;
    if (anyErr?.response?.data?.message)
      return String(anyErr.response.data.message);
    if (anyErr?.response?.data) return String(anyErr.response.data);
    if (anyErr?.message) return String(anyErr.message);
    if (typeof anyErr === "string") return anyErr;
    return String(anyErr);
  }, [isError, error]);

  const notFound: boolean = useMemo(() => {
    if (!enabled) return false;
    if (isError) {
      const anyErr = error as any;
      const status = anyErr?.response?.status ?? anyErr?.status;
      if (status === 404) return true;
      return false;
    }

    if (!loading && profile == null) return true;
    return false;
  }, [enabled, isError, error, loading, profile]);

  return {
    loading,
    profileUser: profile ?? null,
    error: errorMessage,
    notFound,
    profileQuery,
  };
};

export default useViewedProfileFetcher;
