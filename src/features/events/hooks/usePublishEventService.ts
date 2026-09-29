import { useCallback, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { EventDetailQueryData } from "@/features/events/helpers/mergeEventInfoIntoCache";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface UsePublishEventServiceParams {
  id: string;
}

// STUB — ainda não existe endpoint de publish/unpublish no backend. Só
// escreve isPublished/publishedAt direto no cache de detalhe (otimista, sem
// chamada de rede), o suficiente pra header, badges e o card de Gestão
// reagirem de verdade e ficarem em sincronia (todos leem o mesmo cache via
// useCurrentEditEvent). Trocar o corpo de publishEvent/unpublishEvent por uma
// mutation de verdade é a única mudança quando o endpoint existir.
export function usePublishEventService({ id }: UsePublishEventServiceParams) {
  const qc = useQueryClient();
  const [isPublishing, setIsPublishing] = useState(false);
  const [isUnpublishing, setIsUnpublishing] = useState(false);

  const applyPatch = useCallback(
    (patch: Partial<AcademicEvent>) => {
      const merge = (old?: EventDetailQueryData) =>
        old?.data ? { ...old, data: { ...old.data, ...patch } } : old;

      qc.setQueryData<EventDetailQueryData>(["current-my-event", id], merge);
    },
    [qc, id],
  );

  const publishEvent = useCallback(async () => {
    setIsPublishing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      applyPatch({ isPublished: true, publishedAt: new Date().toISOString() });
    } finally {
      setIsPublishing(false);
    }
  }, [applyPatch]);

  const unpublishEvent = useCallback(async () => {
    setIsUnpublishing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      applyPatch({ isPublished: false, publishedAt: undefined });
    } finally {
      setIsUnpublishing(false);
    }
  }, [applyPatch]);

  return {
    publishEvent,
    unpublishEvent,
    isPublishing,
    isUnpublishing,
  };
}

export default usePublishEventService;
