import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import useUpdateEventSettings from "@/features/events/services/useUpdateEventSettings.api";
import {
  mergeEventSettingsEnvelope,
  type EventDetailQueryData,
} from "@/features/events/helpers/mergeEventInfoIntoCache";
import type { EventSettings } from "@/features/events/types/event.settings.types";

export interface UseEventSettingsUpdateServiceParams {
  id: string;
}

// Serviço de update de EventSettings (RDN 1.3) — mutation + merge do cache de
// detalhe (["current-my-event", id]). Sem invalidação de ["events"]: settings
// não aparece nos cards de listagem, diferente de name/image em useEventInfoUpdateService.
export function useEventSettingsUpdateService({ id }: UseEventSettingsUpdateServiceParams) {
  const qc = useQueryClient();

  const mutation = useUpdateEventSettings({
    onSuccess: async (response) => {
      const patch = response.data;
      if (!patch) return;

      await qc.cancelQueries({ queryKey: ["current-my-event", id] });

      qc.setQueryData<EventDetailQueryData>(["current-my-event", id], (old) =>
        mergeEventSettingsEnvelope(old, patch),
      );
    },
  });

  const updateSettings = useCallback(
    (payload: Partial<EventSettings>) => mutation.mutateAsync({ id, payload }),
    [mutation, id],
  );

  return {
    updateSettings,
    isUpdating: mutation.isPending,
    error: mutation.error,
  };
}

export default useEventSettingsUpdateService;
