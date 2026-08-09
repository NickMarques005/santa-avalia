import { useEffect, useRef, useState } from "react";
import { AppUser } from "@/features/user/types/user.types";
import { useLoading } from "@/shared/hooks/loading/useLoading";

export type FetchUsersFn = (
  q: string,
  signal?: AbortSignal
) => Promise<AppUser[]>;

export const useSearchCollaborators = (
  query: string,
  fetchFn: FetchUsersFn,
  opts?: { debounceMs?: number; clearOnEmpty?: boolean }
) => {
  const debounceMs = opts?.debounceMs ?? 300;
  const clearOnEmpty = opts?.clearOnEmpty ?? true;
  const searchLoad = useLoading();

  const [results, setResults] = useState<AppUser[]>([]); // Resultado da pesquisa
  const [error, setError] = useState<string | null>(null);  // Erro de pesquisa

  const timerRef = useRef<number | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const q = (query || "").trim();

    // cancel previous
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (controllerRef.current) {
      controllerRef.current.abort();
      controllerRef.current = null;
    }

    if (!q) {
      if (clearOnEmpty) setResults([]);
      searchLoad.setLoading(false);
      setError(null);
      return;
    }

    controllerRef.current = new AbortController();
    searchLoad.setLoading(true);
    setError(null);

    timerRef.current = window.setTimeout(() => {
      fetchFn(q, controllerRef.current!.signal)
        .then((res) => {
          setResults(res || []);
        })
        .catch((err) => {
          if (err?.name === "AbortError") return;
          console.error("useSearchProfiles error:", err);
          setError(err?.message ?? "Erro ao buscar usuários");
          setResults([]);
        })
        .finally(() => {
          searchLoad.setLoading(false);
        });
    }, debounceMs);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (controllerRef.current) {
        controllerRef.current.abort();
        controllerRef.current = null;
      }
    };
  }, [query, fetchFn, debounceMs, clearOnEmpty]);

  return {
    results,
    searchLoading: searchLoad.loading,
    error,
    setResults,
  };
};

export default useSearchCollaborators;
