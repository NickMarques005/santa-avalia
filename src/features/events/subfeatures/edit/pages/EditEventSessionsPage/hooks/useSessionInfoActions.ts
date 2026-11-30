import { useUpdateEventSession } from "@/features/events/services/session/useUpdateEventSession.api";
import type { UpdateEventSessionPayload } from "@/features/events/subfeatures/edit/types/session/event-session.types";

export interface UseSessionInfoActionsParams {
  eventId: string | null;
}

// Ponto único de edição de metadados de uma sessão (título/descrição/
// local/isVirtual) — usado pela edição inline de título/descrição e pelo
// painel "Editar informações da sessão" (RDN — ver
// progress/RDN-3I-sessions-live-collab-dnd.md §7/§8). Sem confirmação de
// conflito (diferente de useSessionAssignmentActions) — não há disputa
// possível editando um campo de texto da própria sessão.
export function useSessionInfoActions({ eventId }: UseSessionInfoActionsParams) {
  const updateMutation = useUpdateEventSession();

  const updateSession = async (sessionId: string, payload: UpdateEventSessionPayload) => {
    if (!eventId) return;
    await updateMutation.mutateAsync({ eventId, sessionId, payload });
  };

  return {
    updateSession,
    isUpdating: updateMutation.isPending,
  };
}

export default useSessionInfoActions;
