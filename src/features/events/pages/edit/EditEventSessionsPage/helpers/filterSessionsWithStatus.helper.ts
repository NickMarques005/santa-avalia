import type { EventPeriod } from "@/shared/types/features/period/period.types";
import { resolveSessionDisplayFields } from "./resolveSessionDisplayFields.helper";
import type { SessionWithStatus } from "../hooks/useSessionsWithStatus";
import type { SessionStatusFilterValue } from "../hooks/useSessionsFilterControls";

export interface FilterSessionsParams {
  search: string;
  status: SessionStatusFilterValue;
  period?: EventPeriod | null;
}

// Fase 1 (client-side) — filtra só o que já está carregado na página atual
// (ver useSessionsFilterControls.ts).
export function filterSessionsWithStatus(
  items: SessionWithStatus[],
  { search, status, period }: FilterSessionsParams,
): SessionWithStatus[] {
  const term = search.trim().toLowerCase();

  return items.filter(({ session, status: sessionStatus }) => {
    if (status !== "all" && sessionStatus !== status) return false;
    if (!term) return true;

    const resolved = resolveSessionDisplayFields(session, period ?? null);
    return (
      resolved.title.toLowerCase().includes(term) ||
      (resolved.description ?? "").toLowerCase().includes(term) ||
      (resolved.location ?? "").toLowerCase().includes(term)
    );
  });
}

export default filterSessionsWithStatus;
