import { ParamMap, ParamSerializer, SetParamOptions } from "@/shared/types/params/search-params.types";
import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * Hook genérico para ler e escrever um único search param com tipagem.
 *
 * @example
 * const [page, setPage] = useSearchParam("page", numberParam(1));
 * const [status, setStatus] = useSearchParam("status", enumParam(["all", "upcoming"], "all"));
 */
export function useSearchParam<T>(
  key: string,
  serializer: ParamSerializer<T>,
  options: SetParamOptions = {}
): [T, (value: T) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const { mode = "replace" } = options;

  const value = serializer.parse(searchParams.get(key));

  const setValue = useCallback(
    (next: T) => {
      setSearchParams(
        (prev) => {
          const updated = new URLSearchParams(prev);
          const serialized = serializer.serialize(next);
          if (serialized === null) {
            updated.delete(key);
          } else {
            updated.set(key, serialized);
          }
          return updated;
        },
        { replace: mode === "replace" }
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, mode, setSearchParams]
  );

  return [value, setValue];
}



/**
 * Atualiza múltiplos search params atomicamente numa única navegação.
 * Params com valor `null` são removidos da URL.
 *
 * @example
 * const setParams = useSetSearchParams();
 * setParams({ status: "ativo", page: null }); // remove page, seta status
 */
export function useSetSearchParams(options: SetParamOptions = {}) {
  const [, setSearchParams] = useSearchParams();
  const { mode = "replace" } = options;

  return useCallback(
    (updates: ParamMap) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(updates)) {
            if (value === null) {
              next.delete(key);
            } else {
              next.set(key, value);
            }
          }
          return next;
        },
        { replace: mode === "replace" }
      );
    },
    [mode, setSearchParams]
  );
}