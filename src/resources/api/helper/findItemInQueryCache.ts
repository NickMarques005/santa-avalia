import type { QueryClient, QueryFilters } from "@tanstack/react-query";

/**
 * Procura um item T no cache do react-query.
 *
 * - queryClient: instancia do QueryClient
 * - keyPrefix: opcional. Se informado, busca apenas queries cujo queryKey inicia com esse prefixo (ex: ['events'])
 * - match: função que recebe um item e retorna true quando for o item procurado
 *
 * Retorna o primeiro item T encontrado ou undefined.
 */
export async function findItemInQueryCache<T>(args: {
  queryClient: QueryClient;
  keyPrefix?: readonly unknown[]; // ex: ['events']
  match: (item: T) => boolean;
}): Promise<T | undefined> {
  const { queryClient, keyPrefix, match } = args;

  // QueryFilters generic - usar readonly unknown[] para compatibilidade com getQueriesData
  const filters: QueryFilters<readonly unknown[]> = keyPrefix
    ? { queryKey: keyPrefix, exact: false }
    : ({} as QueryFilters<readonly unknown[]>);

  // getQueriesData espera um filters (v4+) — retornará [queryKey, data][]
  const all = queryClient.getQueriesData(filters) as Array<[readonly unknown[], unknown]>;

  for (const [key, data] of all) {
    // opcional: garantir que key seja array
    if (!Array.isArray(key)) continue;

    // Normalizar data — pode ser:
    // - infinite query result: { pages: PaginatedResult<T>[] }
    // - paginated result: { data: T[] }
    // - ou até um array (não esperado aqui)
    if (data == null) continue;

    // Narrow at runtime and iterate safely
    try {
      // se for infinite query (has pages)
      // nota: usamos (data as any) para acessar dinamicamente, mas validamos shape antes
      const maybe = data as any;

      if (maybe && Array.isArray(maybe.pages)) {
        for (const page of maybe.pages) {
          const items = (page && Array.isArray(page.data)) ? page.data : [];
          for (const it of items) {
            if (match(it as T)) return it as T;
          }
        }
      } else if (maybe && Array.isArray(maybe.data)) {
        // paginated result
        for (const it of maybe.data) {
          if (match(it as T)) return it as T;
        }
      } else if (Array.isArray(maybe)) {
        // fallback: data is a raw array
        for (const it of maybe) {
          if (match(it as T)) return it as T;
        }
      } else {
        // fallback: data may be a single object (T)
        if (match(maybe as T)) return maybe as T;
      }
    } catch (err) {
      // não queremos quebrar a busca se algum item for inesperado
      // só log em dev
      if (process.env.NODE_ENV !== "production") {
        // eslint-disable-next-line no-console
        console.warn("findItemInQueryCache: erro ao processar cache entry", { key, err });
      }
    }
  }

  return undefined;
}