import { useCallback, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { TbEyeOff, TbSpeakerphone } from "react-icons/tb";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import {
  liveEventKey,
  usePublishEventResults,
  useUnpublishEventResults,
  type LiveEventQueryData,
} from "@/features/events/subfeatures/live/services";
import { mergeLiveLifecycle } from "@/features/events/subfeatures/live/helpers/liveCache.helper";
import { mergeEventLifecycleEnvelope, type EventDetailQueryData } from "@/features/events/helpers/mergeEventInfoIntoCache";
import { buildPublishNotes, getPublishResultsBlock } from "@/features/events/helpers/postEventResults.helper";
import { eventResultsKey } from "@/features/evaluations/services/evaluationQueryKeys";
import type { PostEventResultSummary } from "@/features/events/types/event.postEvent.types";
import type { AcademicEvent } from "@/shared/types/event/event.types";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { resultsToastService } from "@/resources/toast/resultsToastService";
import { useGetAwards } from "@/features/awards/services/awards.api";

const getErrorMessage = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

// Publicar/retirar os resultados do evento encerrado para quem gerencia o ciclo de vida
// (`permissions.canManageLifecycle`). Centraliza diálogos, chamadas e atualização do cache; a seção de publicação
// só renderiza `confirmationProps` (ConfirmationFloatingPanel) e chama `requestPublish`/`requestUnpublish`.
// `result` = resumo do pós-evento (`GET /post-event`); alimenta o diálogo e a regra "nenhum projeto com nota".
export function usePostEventPublication(event: EventLiveData, result: PostEventResultSummary | null) {
  const { eventId } = useCurrentEventLive();
  const queryClient = useQueryClient();
  const { success, error: toastError } = useRequestToast();
  const publishMutation = usePublishEventResults();
  const unpublishMutation = useUnpublishEventResults();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const id = eventId ?? "";
  const lifecycle = event.lifecycle ?? null;
  const canManage = event.permissions.canManageLifecycle;
  const publishedAt = event.resultsPublishedAt ?? lifecycle?.resultsPublishedAt ?? null;
  const isPublished = !!publishedAt;

  const { data: awards } = useGetAwards({ type: "event", id }, canManage);

  const digest = useMemo(() => {
    if (!result) return null;
    const awardedCount = awards?.items.filter((award) => award.winners.length > 0).length ?? 0;
    return {
      gradedCount: result.gradedCount,
      ungradedCount: result.totalProjects - result.gradedCount,
      awardedCount,
      emptyAwardCount: (awards?.items.length ?? 0) - awardedCount,
    };
  }, [result, awards]);

  const blockedReason = useMemo(
    () => (canManage ? getPublishResultsBlock({ lifecycle, digest }) : null),
    [canManage, lifecycle, digest],
  );

  // Mescla o evento devolvido no cache (UI imediata) e recarrega o resto: `lifecycle` (managers), resultados e listas.
  const applyUpdate = useCallback(
    async (updated: AcademicEvent | undefined) => {
      if (!id) return;
      await queryClient.cancelQueries({ queryKey: [...liveEventKey(id)], exact: true });
      if (updated) {
        queryClient.setQueryData<LiveEventQueryData>([...liveEventKey(id)], (old) => mergeLiveLifecycle(old, updated));
        queryClient.setQueryData<EventDetailQueryData>(["current-my-event", id], (old) =>
          mergeEventLifecycleEnvelope(old, updated),
        );
      }
      void queryClient.invalidateQueries({ queryKey: [...liveEventKey(id)] });
      void queryClient.invalidateQueries({ queryKey: [...eventResultsKey(id)] });
    },
    [id, queryClient],
  );

  const runPublish = useCallback(async () => {
    try {
      const response = await publishMutation.mutateAsync({ id });
      await applyUpdate(response.data);
      // Quem publicou não recebe o popup (o back o exclui do aviso): a confirmação é este toast.
      resultsToastService.published({ eventName: event.name });
    } catch (err) {
      toastError(getErrorMessage(err, "Erro ao publicar os resultados."));
    }
  }, [publishMutation, id, applyUpdate, toastError, event.name]);

  const runUnpublish = useCallback(async () => {
    try {
      const response = await unpublishMutation.mutateAsync({ id });
      await applyUpdate(response.data);
      success("Os resultados deixaram de ser públicos", "Publicação retirada");
    } catch (err) {
      toastError(getErrorMessage(err, "Erro ao retirar a publicação dos resultados."));
    }
  }, [unpublishMutation, id, applyUpdate, success, toastError]);

  const requestPublish = useCallback(() => {
    resultsToastService.preloadPublished();
    const notes = buildPublishNotes({
      digest,
      showGradesToPublic: event.settings?.evaluation?.showGradesToPublic === true,
      feedbackVisibleToPublic: event.settings?.evaluation?.feedbackVisibleToPublic === true,
      anonymousEvaluators: event.settings?.evaluation?.anonymous === true,
    });
    void confirmAndRun(runPublish, {
      title: "Publicar os resultados?",
      description: (
        <ul>
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      ),
      confirmText: "Publicar resultados",
      cancelText: "Cancelar",
      icon: TbSpeakerphone,
      danger: false,
      keepOpenWhileRunning: true,
    });
  }, [digest, event.settings?.evaluation, confirmAndRun, runPublish]);

  const requestUnpublish = useCallback(() => {
    void confirmAndRun(runUnpublish, {
      title: "Retirar a publicação dos resultados?",
      description:
        "A premiação, as notas e as avaliações deixam de aparecer na página pública do evento. Quem já recebeu o aviso o mantém. Você pode publicar de novo quando quiser, e descartar ou restaurar avaliações volta a ser permitido.",
      confirmText: "Retirar publicação",
      cancelText: "Cancelar",
      icon: TbEyeOff,
      danger: true,
      keepOpenWhileRunning: true,
    });
  }, [confirmAndRun, runUnpublish]);

  return {
    canManage,
    isPublished,
    publishedAt,
    timezone: lifecycle?.timezone ?? null,
    blockedReason,
    digest,
    isPending: publishMutation.isPending || unpublishMutation.isPending,
    requestPublish,
    requestUnpublish,
    confirmationProps,
  };
}
