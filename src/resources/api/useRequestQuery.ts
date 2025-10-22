import {
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query';
import { makeRequest, MakeRequestOptions } from './MakeRequest';

export function useRequestQuery<TData = unknown>(
  key: unknown[],
  requestConfig: MakeRequestOptions,
  options?: Omit<UseQueryOptions<TData, Error, TData>, 'queryKey' | 'queryFn'>
): UseQueryResult<TData, Error> {
  return useQuery<TData, Error>({
    queryKey: key,
    queryFn: () => makeRequest<TData>(requestConfig),
    retry: 2,
    refetchOnWindowFocus: true,
    ...options,
  });
}