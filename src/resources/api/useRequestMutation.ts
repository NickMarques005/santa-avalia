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
 * Mutation completo
 */
export function useRequestMutation<
  TData = unknown,
  TError = Error,
  TVariables = void
>(
  config: {
    requestConfig: (args: TVariables) => MakeRequestOptions;
  } & Omit<UseMutationOptions<TData, TError, TVariables>, 'mutationFn'>
): UseMutationResult<TData, TError, TVariables> {
  const { requestConfig, ...options } = config;

  return useMutation<TData, TError, TVariables>({
    mutationFn: (args) => makeRequest<TData>(requestConfig(args)),
    retry: 1,
    ...options,
  });
}