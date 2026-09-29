import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";

export type SessionStatusFilterValue = "all" | "upcoming" | "ongoing" | "ended";

// Fase 1 (client-side, restrito à página atual de sessões carregadas) — ver
// progress/RDN-3K-sessions-page-redesign-backend-sync.md item 1 pro corte
// futuro pra query params server-side (useSessionsPageData passaria
// debouncedSearch/selected direto pra useListEventSessions).
export function useSessionsFilterControls() {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const statusFilterControls = useFilter<SessionStatusFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const isFilterActive =
    !!searchControls.debouncedSearch || statusFilterControls.selected !== "all";

  return { searchControls, statusFilterControls, isFilterActive };
}

export default useSessionsFilterControls;
