import { useEffect, useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import useUpdateEventSettings from "@/features/events/services/useUpdateEventSettings.api";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseEditSessionSettingsBehaviorParams {
  eventId: string | null;
  currentSessionMode?: "assigned" | "free";
  isEditable: boolean;
  onDone: () => void;
}

// Edita só EventEvaluationSettings.sessionMode (escopo v1, ver
// progress/RDN-3H-event-sessions.md §7) — reaproveita a mutation genérica
// de settings do evento com um payload parcial em vez de um endpoint
// dedicado. isEditable reflete !currentEvent.isPublished (mesma trava usada
// em todo o resto do app para "evento ainda em rascunho").
export function useEditSessionSettingsBehavior({
  eventId,
  currentSessionMode,
  isEditable,
  onDone,
}: UseEditSessionSettingsBehaviorParams) {
  const { success, error } = useRequestToast();

  const [sessionMode, setSessionMode] = useState<"assigned" | "free">(
    currentSessionMode ?? "free",
  );

  useEffect(() => {
    setSessionMode(currentSessionMode ?? "free");
  }, [currentSessionMode]);

  const updateMutation = useUpdateEventSettings();

  const submit = async () => {
    if (!eventId || !isEditable) return;

    try {
      await updateMutation.mutateAsync({
        id: eventId,
        payload: { evaluation: { sessionMode } },
      });
      success("As alterações no modo de sessões foram salvas", "Configurações atualizadas com sucesso");
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar as configurações."));
    }
  };

  return {
    sessionMode,
    setSessionMode,
    submit,
    isSubmitting: updateMutation.isPending,
  };
}

export default useEditSessionSettingsBehavior;
