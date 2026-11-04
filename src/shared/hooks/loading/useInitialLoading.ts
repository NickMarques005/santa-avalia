interface LoadingQuery {
  isLoading: boolean;
}

/**
 * `true` enquanto alguma query ainda não trouxe o primeiro dado (fetch inicial).
 * Refetch e troca de filtro não contam — por isso usa `isLoading` e não
 * `isFetching`. Query desabilitada também não conta.
 * Uso: `if (useInitialLoading(a, b)) return <PageSkeleton ... />` (depois dos hooks).
 */
export const useInitialLoading = (...queries: LoadingQuery[]): boolean =>
  queries.some((query) => query.isLoading);
