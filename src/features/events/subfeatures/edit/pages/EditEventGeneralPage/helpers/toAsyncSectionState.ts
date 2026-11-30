import type { UseQueryResult } from "@tanstack/react-query";
import type { AsyncSectionState } from "../types/asyncSection.types";

/**
 * Query → estado que as seções entendem. Só é "erro" quando NÃO há dado nenhum: um refetch
 * que falha com dado em cache (rede instável) continua mostrando o último resultado bom em
 * vez de trocar a seção por uma mensagem de erro.
 */
export function toAsyncSectionState(
  ...queries: Pick<UseQueryResult<unknown, Error>, "isLoading" | "isError" | "data" | "refetch">[]
): AsyncSectionState {
  return {
    isLoading: queries.some((query) => query.isLoading),
    isError: queries.some((query) => query.isError && query.data === undefined),
    onRetry: () => queries.forEach((query) => void query.refetch()),
  };
}
