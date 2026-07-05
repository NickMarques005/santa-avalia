import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import useCreateNewEvent from "@/resources/api/services/event/useCreateNewEvent.api";

export default function useEventCreationService() {
  const qc = useQueryClient();

  const mutation = useCreateNewEvent({
    onSuccess() {
      // invalida listagens de eventos para refletir o novo item
      qc.invalidateQueries({ queryKey: ["events"] });
      // não popula cache de detalhe — os dados completos são buscados
      // pela rota de destino após a navegação
    },
  });

  const createEvent = useCallback(
    async (payload: CreateEventFormValues) => {
      return mutation.mutateAsync(payload);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return {
    createEvent,
    isLoading: mutation.isPending,
    ...mutation,
  };
}
