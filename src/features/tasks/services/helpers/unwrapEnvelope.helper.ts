// Desembrulha o envelope padrão {success,data,...} das rotas de /tasks que
// não são paginadas (overview-summary, urgent, recent-activity,
// events-pending, get-by-id) — mesmo padrão de useGetEventDisciplineById:
// aceita tanto o envelope quanto a entidade crua, pro cache não depender de
// como a API decidiu embrulhar.
export function unwrapEnvelope<T>(raw: unknown, fallback: T): T {
  if (raw && typeof raw === "object" && "data" in raw) {
    return ((raw as { data?: T }).data ?? fallback) as T;
  }
  return (raw as T) ?? fallback;
}
