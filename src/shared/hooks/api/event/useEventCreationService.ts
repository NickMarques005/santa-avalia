import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import useCreateNewEvent from "@/resources/api/services/event/useCreateNewEvent.api";

export default function useEventCreationService() {
  const qc = useQueryClient();

  const mutation = useCreateNewEvent({
    onSuccess(response) {
      const event = response.data;

      if (event) {
        // invalida listas/queries relacionadas a eventos
        qc.invalidateQueries({ queryKey: ["events"] });
        // adicionar evento recém-criado em cache de detalhe
        qc.setQueryData(["events", event.id], event);
      }
    },
  });

  const createEvent = useCallback(
    async (payload: CreateEventFormValues) => {
      return mutation.mutateAsync(payload);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return {
    createEvent,
    isLoading: mutation.isPending,
    ...mutation,
  };
}
