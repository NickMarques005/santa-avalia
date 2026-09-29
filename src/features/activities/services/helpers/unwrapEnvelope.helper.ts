// Desembrulha o envelope padrão {success,data,...} das rotas de /activities
// que não são paginadas (stats, last-seen, resource-activity) — mesmo
// padrão de tasks/services/helpers/unwrapEnvelope.helper.ts: aceita tanto o
// envelope quanto a entidade crua.
export function unwrapEnvelope<T>(raw: unknown, fallback: T): T {
  if (raw && typeof raw === "object" && "data" in raw) {
    return ((raw as { data?: T }).data ?? fallback) as T;
  }
  return (raw as T) ?? fallback;
}
