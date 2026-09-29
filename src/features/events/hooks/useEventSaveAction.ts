import { useCallback, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import useSaveEvent from "@/features/events/services/useSaveEvent.api";
import useUnsaveEvent from "@/features/events/services/useUnsaveEvent.api";

interface UseEventSaveActionArgs {
  id: string;
  isSaved?: boolean;
}

// Toggle de "Salvar evento" — otimista (o card/botão reflete o novo estado
// na hora, sem esperar a resposta) com rollback silencioso em erro. Ação de
// baixo risco e sempre reversível, então não usa loading bloqueante nem
// confirmação (RDN — Salvar Evento §6).
export function useEventSaveAction({ id, isSaved: isSavedFromServer }: UseEventSaveActionArgs) {
  const qc = useQueryClient();
  const [optimisticIsSaved, setOptimisticIsSaved] = useState<boolean | undefined>(undefined);
  const saveMutation = useSaveEvent();
  const unsaveMutation = useUnsaveEvent();

  const isSaved = optimisticIsSaved ?? !!isSavedFromServer;

  const invalidateSavedRelatedQueries = useCallback(() => {
    qc.invalidateQueries({ queryKey: ["events"], exact: false });
  }, [qc]);

  const toggleSave = useCallback(() => {
    const nextIsSaved = !isSaved;
    setOptimisticIsSaved(nextIsSaved);

    const mutation = nextIsSaved ? saveMutation : unsaveMutation;
    mutation.mutate(
      { id },
      {
        onError: () => {
          // rollback silencioso — sem toast, ação de baixo risco (RDN §6)
          setOptimisticIsSaved(!nextIsSaved);
        },
        onSettled: () => {
          setOptimisticIsSaved(undefined);
          invalidateSavedRelatedQueries();
        },
      },
    );
  }, [id, isSaved, saveMutation, unsaveMutation, invalidateSavedRelatedQueries]);

  return {
    isSaved,
    toggleSave,
    isPending: saveMutation.isPending || unsaveMutation.isPending,
  };
}

export default useEventSaveAction;
