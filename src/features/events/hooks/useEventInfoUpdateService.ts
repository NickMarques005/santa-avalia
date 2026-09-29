import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import useUpdateEventInfo from "@/features/events/services/useUpdateEventInfo.api";
import {
  mergeEventInfoEnvelope,
  type EventDetailQueryData,
} from "@/features/events/helpers/mergeEventInfoIntoCache";
import type { UpdateEventInfoPayload } from "@/features/events/types/event.update.types";

export interface UseEventInfoUpdateServiceParams {
  id: string;
}

// Serviço de update de informações do evento — mutation + merge otimista do cache
// de detalhe (["current-my-event", id]) e invalidação das listagens quando
// name/image mudam (cards, /me, /available, etc. — todas prefixadas por ["events"]).
export function useEventInfoUpdateService({ id }: UseEventInfoUpdateServiceParams) {
  const qc = useQueryClient();

  const mutation = useUpdateEventInfo({
    onSuccess: async (response, { payload }) => {
      const patch = response.data;
      if (!patch) return;

      // Cancela qualquer GET dessa key que ainda esteja em voo antes de
      // escrever — sem isso, uma busca de detalhe disparada ANTES do save (ex:
      // refetchOnWindowFocus) pode resolver DEPOIS do save e sobrescrever o
      // merge recém-aplicado com o estado anterior à edição.
      await qc.cancelQueries({ queryKey: ["current-my-event", id] });

      qc.setQueryData<EventDetailQueryData>(["current-my-event", id], (old) =>
        mergeEventInfoEnvelope(old, patch, payload),
      );

      if ("name" in payload || "image" in payload) {
        qc.invalidateQueries({ queryKey: ["events"], exact: false });
      }
    },
  });

  const updateInfo = useCallback(
    (payload: UpdateEventInfoPayload) => mutation.mutateAsync({ id, payload }),
    [mutation, id],
  );

  return {
    updateInfo,
    isUpdating: mutation.isPending,
    error: mutation.error,
  };
}

export default useEventInfoUpdateService;
