import { ParamMap, ParamSerializer, SetParamOptions } from "@/shared/types/params/search-params.types";
import { useCallback, useMemo } from "react";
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

/**
 * Lista num search param repetido (`?id=a&id=b`), sem duplicatas. Lista vazia remove o param.
 *
 * @example
 * const [sessionIds, setSessionIds] = useSearchParamList("sessionId");
 * setSessionIds(sessionIds.filter((id) => id !== removed));
 */
export function useSearchParamList(key: string, options: SetParamOptions = {}): [string[], (next: string[]) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const { mode = "replace" } = options;

  // Referência estável enquanto o conteúdo não muda (entra em queryKey/deps).
  const raw = searchParams.getAll(key).filter(Boolean).join("\n");
  const values = useMemo(() => (raw ? [...new Set(raw.split("\n"))] : []), [raw]);

  const setValues = useCallback(
    (next: string[]) => {
      setSearchParams(
        (prev) => {
          const updated = new URLSearchParams(prev);
          updated.delete(key);
          new Set(next).forEach((value) => updated.append(key, value));
          return updated;
        },
        { replace: mode === "replace" }
      );
    },
    [key, mode, setSearchParams]
  );

  return [values, setValues];
}
