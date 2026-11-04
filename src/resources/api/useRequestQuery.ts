import {
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query';
import { makeRequest, MakeRequestOptions } from './MakeRequest';

// `TSelected` (padrão = `TData`) permite um `select` tipado — ex.: cache guarda o envelope `Response<T>` e o
// hook devolve só `T`. Sem o 2º genérico nada muda para quem já chama `useRequestQuery<TData>(...)`.
export function useRequestQuery<TData = unknown, TSelected = TData>(
  key: unknown[],
  requestConfig: MakeRequestOptions,
  options?: Omit<UseQueryOptions<TData, Error, TSelected>, 'queryKey' | 'queryFn'>
): UseQueryResult<TSelected, Error> {
  return useQuery<TData, Error, TSelected>({
    queryKey: key,
    queryFn: () => makeRequest<TData>(requestConfig),
    retry: 2,
    refetchOnWindowFocus: true,
    ...options,
  });
}
