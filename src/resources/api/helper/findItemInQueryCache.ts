import type { QueryClient } from "@tanstack/react-query";

type CachePage = { data?: unknown } | null | undefined;

// Itens de uma entrada do cache: infinite ({ pages: [{ data: T[] }] }), paginada ({ data: T[] }), array cru ou um objeto só.
const itemsOf = (data: unknown): unknown[] => {
  if (Array.isArray(data)) return data;
  const shape = data as { pages?: unknown; data?: unknown };
  if (Array.isArray(shape.pages)) {
    return (shape.pages as CachePage[]).flatMap((page) => (Array.isArray(page?.data) ? page.data : []));
  }
  if (Array.isArray(shape.data)) return shape.data;
  return [data];
};

/**
 * Procura um item T no cache do react-query.
 *
 * - queryClient: instancia do QueryClient
 * - keyPrefix: opcional. Se informado, busca apenas queries cujo queryKey inicia com esse prefixo (ex: ['events'])
 * - match: função que recebe um item e retorna true quando for o item procurado
 *
 * Retorna o primeiro item T encontrado ou undefined.
 */
export function findItemInQueryCache<T>(args: {
  queryClient: QueryClient;
  keyPrefix?: readonly unknown[]; // ex: ['events']
  match: (item: T) => boolean;
}): T | undefined {
  const { queryClient, keyPrefix, match } = args;
  const entries = queryClient.getQueriesData(keyPrefix ? { queryKey: keyPrefix, exact: false } : {});

  for (const [, data] of entries) {
    if (data == null) continue;
    for (const item of itemsOf(data)) {
      if (item != null && match(item as T)) return item as T;
    }
  }

  return undefined;
}
