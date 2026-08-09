import { useEffect, useState } from "react";
import { AppUser } from "@/features/user/types/user.types";

export type FetchCollectionFn = (signal?: AbortSignal) => Promise<AppUser[]>;

export const useProfileCollections = (opts: {
  fetchRecent: FetchCollectionFn;
}) => {
  const { fetchRecent } = opts;

  const [recent, setRecent] = useState<AppUser[]>([]);
  const [loadingRecent, setLoadingRecent] = useState(false);
  const [errorRecent, setErrorRecent] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const ac = new AbortController();

    const load = async () => {
      setLoadingRecent(true);
      setErrorRecent(null);

      try {
        const r = await fetchRecent(ac.signal);
        if (isMounted) {
          setRecent(r || []);
        }
      } catch (err) {
        const error = err as Error;
        if (error?.name === "AbortError") return;
        console.error("useProfileCollections.fetchRecent:", error);
        if (isMounted) {
          setErrorRecent(error?.message ?? "Erro ao carregar colaboradores recentes");
        }
      } finally {
        if (isMounted) {
          setLoadingRecent(false);
        }
      }
    };

    load();

    return () => {
      isMounted = false;
      ac.abort();
    };
  }, [fetchRecent]);

  return {
    recent,
    loadingRecent,
    errorRecent,
    setRecent,
  };
};

export default useProfileCollections;