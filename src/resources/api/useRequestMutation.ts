import {
  useMutation,
  UseMutationOptions,
  UseMutationResult,
} from '@tanstack/react-query';
import { makeRequest, MakeRequestOptions } from './MakeRequest';

/**
 * Overload 1
 */
export function useRequestMutation<TData = unknown, TVariables = void>(
  config: {
    requestConfig: (args: TVariables) => MakeRequestOptions;
  } & Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
): UseMutationResult<TData, Error, TVariables>;

/**
 * Overload 2
 */
export function useRequestMutation<
  TData = unknown,
  TError = Error,
  TVariables = void
>(
  config: {
    requestConfig: (args: TVariables) => MakeRequestOptions;
  } & Omit<UseMutationOptions<TData, TError, TVariables>, 'mutationFn'>
): UseMutationResult<TData, TError, TVariables>;

/**
 * Overload 3 — com TContext explícito, pra mutations que usam onMutate/
 * onError com contexto tipado (ex: rollback de update otimista).
 */
export function useRequestMutation<
  TData = unknown,
  TError = Error,
  TVariables = void,
  TContext = unknown
>(
  config: {
    requestConfig: (args: TVariables) => MakeRequestOptions;
  } & Omit<UseMutationOptions<TData, TError, TVariables, TContext>, 'mutationFn'>
): UseMutationResult<TData, TError, TVariables, TContext>;

/**
 * Mutation completo
 */
export function useRequestMutation<
  TData = unknown,
  TError = Error,
  TVariables = void,
  TContext = unknown
>(
  config: {
    requestConfig: (args: TVariables) => MakeRequestOptions;
  } & Omit<UseMutationOptions<TData, TError, TVariables, TContext>, 'mutationFn'>
): UseMutationResult<TData, TError, TVariables, TContext> {
  const { requestConfig, ...options } = config;

  return useMutation<TData, TError, TVariables, TContext>({
    mutationFn: (args) => makeRequest<TData>(requestConfig(args)),
    // Sem retry: POST/PATCH não são idempotentes e repetir após uma resposta perdida duplica o efeito.
    ...options,
  });
}
