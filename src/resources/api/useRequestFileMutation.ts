import {
  useMutation,
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import { makeFileRequest, MakeFileRequestOptions } from "./MakeFileRequest";

/**
 * Equivalente ao useRequestMutation mas para requisições de arquivo.
 * Usa makeFileRequest em vez de makeRequest — sem Content-Type forçado,
 * permitindo multipart/form-data com boundary calculado pelo browser.
 *
 * Uso típico: upload de imagens, upload de relatórios PDF/XLSX/CSV.
 */
export function useRequestFileMutation<
  TData = unknown,
  TError = Error,
  TVariables = void,
>(
  config: {
    requestConfig: (args: TVariables) => MakeFileRequestOptions;
  } & Omit<UseMutationOptions<TData, TError, TVariables>, "mutationFn">,
): UseMutationResult<TData, TError, TVariables> {
  const { requestConfig, ...options } = config;

  return useMutation<TData, TError, TVariables>({
    mutationFn: (args) => makeFileRequest<TData>(requestConfig(args)),
    // Sem retry: POST/PATCH não são idempotentes e repetir após uma resposta perdida duplica o efeito.
    ...options,
  });
}
