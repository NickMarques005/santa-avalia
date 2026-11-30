import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import useArchiveEvent from "@/features/events/services/useArchiveEvent.api";
import useUnarchiveEvent from "@/features/events/services/useUnarchiveEvent.api";
import useDuplicateEvent from "@/features/events/services/useDuplicateEvent.api";
import useDeleteEvent from "@/features/events/services/useDeleteEvent.api";
import useReopenEvent from "@/features/events/services/useReopenEvent.api";
import { eventPublishReadinessKey } from "@/features/events/services/useGetEventPublishReadiness.api";
import {
  mergeEventLifecycleEnvelope,
  type EventDetailQueryData,
} from "@/features/events/helpers/mergeEventInfoIntoCache";
import type { CreateEventResponse } from "@/features/events/services/useCreateNewEvent.api";

export interface UseEventLifecycleServiceParams {
  id: string;
}

// Serviço de gestão do evento (RDN 1.2) — duplicar/arquivar/desarquivar/excluir.
// Cada operação decide o que fazer com o cache de detalhe conforme o shape
// da própria resposta (ver RDN): archive/unarchive mergeiam campos de
// lifecycle no envelope existente; duplicate não mexe no cache de detalhe
// (é outro evento — só invalida listagens); delete remove o cache inteiro.
export function useEventLifecycleService({ id }: UseEventLifecycleServiceParams) {
  const qc = useQueryClient();

  const cancelDetailQueries = () => qc.cancelQueries({ queryKey: ["current-my-event", id] });

  const invalidateListings = () =>
    qc.invalidateQueries({ queryKey: ["events"], exact: false });

  const archiveMutation = useArchiveEvent({
    onSuccess: async (response) => {
      const patch = response.data;
      if (!patch) return;
      await cancelDetailQueries();
      qc.setQueryData<EventDetailQueryData>(["current-my-event", id], (old) =>
        mergeEventLifecycleEnvelope(old, patch),
      );
      invalidateListings();
    },
  });

  const unarchiveMutation = useUnarchiveEvent({
    onSuccess: async (response) => {
      const patch = response.data;
      if (!patch) return;
      await cancelDetailQueries();
      qc.setQueryData<EventDetailQueryData>(["current-my-event", id], (old) =>
        mergeEventLifecycleEnvelope(old, patch),
      );
      invalidateListings();
    },
  });

  const duplicateMutation = useDuplicateEvent({
    onSuccess: () => {
      // não popula/mescla o cache de detalhe — é um evento novo, com id
      // próprio; a rota de destino busca os dados completos sozinha.
      invalidateListings();
    },
  });

  const deleteMutation = useDeleteEvent({
    onSuccess: () => {
      qc.removeQueries({ queryKey: ["current-my-event", id] });
      invalidateListings();
    },
  });

  // Volta a rascunho: status, travas e prontidão mudam juntos — refaz o detalhe inteiro em vez de mesclar.
  const reopenMutation = useReopenEvent({
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["current-my-event", id] });
      void qc.invalidateQueries({ queryKey: eventPublishReadinessKey(id) });
      invalidateListings();
    },
  });

  const reopenEvent = useCallback(() => reopenMutation.mutateAsync({ id }), [reopenMutation, id]);
  const archiveEvent = useCallback(() => archiveMutation.mutateAsync({ id }), [archiveMutation, id]);
  const unarchiveEvent = useCallback(() => unarchiveMutation.mutateAsync({ id }), [unarchiveMutation, id]);
  const duplicateEvent = useCallback(
    (): Promise<CreateEventResponse | undefined> =>
      duplicateMutation.mutateAsync({ id }).then((res) => res.data),
    [duplicateMutation, id],
  );
  const deleteEvent = useCallback(() => deleteMutation.mutateAsync({ id }), [deleteMutation, id]);

  return {
    archiveEvent,
    unarchiveEvent,
    duplicateEvent,
    deleteEvent,
    reopenEvent,
    isReopening: reopenMutation.isPending,
    isArchiving: archiveMutation.isPending,
    isUnarchiving: unarchiveMutation.isPending,
    isDuplicating: duplicateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}

export default useEventLifecycleService;
