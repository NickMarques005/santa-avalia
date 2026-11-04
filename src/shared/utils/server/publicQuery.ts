// Limites da API pública (`/api/public/**`) — passar do limite vira 400 (Zod), então o front já corta.
export const PUBLIC_SEARCH_MAX_LENGTH = 100;
export const PUBLIC_EVENTS_FILTER_MAX = 20;

/** Busca livre: trim, teto de tamanho; vazio vira `undefined` (a API trata como "sem busca"). */
export const normalizePublicSearch = (search?: string | null): string | undefined => {
  const value = search?.trim().slice(0, PUBLIC_SEARCH_MAX_LENGTH);
  return value ? value : undefined;
};

/** Filtro `events=` (CSV de slugs): sem vazios/repetidos, ordenado (key estável), com teto; vazio ⇒ `undefined`. */
export const toPublicEventSlugsCsv = (slugs?: readonly string[] | null): string | undefined => {
  if (!slugs || slugs.length === 0) return undefined;
  const unique = [...new Set(slugs.map((slug) => slug.trim()).filter(Boolean))]
    .sort()
    .slice(0, PUBLIC_EVENTS_FILTER_MAX);
  return unique.length > 0 ? unique.join(",") : undefined;
};
