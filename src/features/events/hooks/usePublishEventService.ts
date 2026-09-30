import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import usePublishEvent, {
  type PublishEventMeta,
} from "@/features/events/services/usePublishEvent.api";
import useUnpublishEvent from "@/features/events/services/useUnpublishEvent.api";
import { eventPublishReadinessKey } from "@/features/events/services/useGetEventPublishReadiness.api";
import {
  mergeEventLifecycleEnvelope,
  type EventDetailQueryData,
} from "@/features/events/helpers/mergeEventInfoIntoCache";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface UsePublishEventServiceParams {
  id: string;
}

export interface PublishEventResult {
  event: AcademicEvent | undefined;
  meta: PublishEventMeta | undefined;
}

// Publicar/despublicar de verdade (POST /events/:id/publish|unpublish). Cada operação mescla os
// campos de lifecycle da resposta no cache de detalhe (mesmo padrão de useEventLifecycleService
// para archive/unarchive) — header, badges e o card de Gestão leem o mesmo cache via
// useCurrentEditEvent. Erros NÃO são engolidos aqui: quem chama (EditEventPublicationProvider)
// decide entre diálogo de pendências (422 EVENT_NOT_READY), override de emergência
// (409 EVENT_HAS_EVALUATIONS) e toast.
export function usePublishEventService({ id }: UsePublishEventServiceParams) {
  const qc = useQueryClient();

  const applyLifecyclePatch = useCallback(
    async (patch: Partial<AcademicEvent> | undefined) => {
      if (!patch) return;
      await qc.cancelQueries({ queryKey: ["current-my-event", id] });
      qc.setQueryData<EventDetailQueryData>(["current-my-event", id], (old) =>
        mergeEventLifecycleEnvelope(old, patch),
      );
      qc.invalidateQueries({ queryKey: ["events"], exact: false });
      // Publicar/despublicar muda o que "pronto para publicar" significa (e a agenda).
      qc.invalidateQueries({ queryKey: eventPublishReadinessKey(id) });
    },
    [qc, id],
  );

  const publishMutation = usePublishEvent({
    onSuccess: (response) => applyLifecyclePatch(response.data),
  });
  const unpublishMutation = useUnpublishEvent({
    onSuccess: (response) => applyLifecyclePatch(response.data),
  });

  const publishEvent = useCallback(
    async (): Promise<PublishEventResult> => {
      const response = await publishMutation.mutateAsync({ id });
      return { event: response.data, meta: response.meta };
    },
    [publishMutation, id],
  );

  const unpublishEvent = useCallback(
    (opts?: { emergency?: boolean }) =>
      unpublishMutation.mutateAsync({ id, emergency: opts?.emergency }),
    [unpublishMutation, id],
  );

  return {
    publishEvent,
    unpublishEvent,
    isPublishing: publishMutation.isPending,
    isUnpublishing: unpublishMutation.isPending,
  };
}

export default usePublishEventService;
