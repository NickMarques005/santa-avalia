import React, { useCallback, useMemo, useState } from "react";
import { LuGlobe, LuGlobeLock } from "react-icons/lu";
import { useCurrentEditEvent } from "../CurrentEditEventContext";
import { usePublishEventService } from "@/features/events/hooks/usePublishEventService";
import { useEventPublishReadiness } from "@/features/events/hooks/useEventPublishReadiness";
import { useSetupCompletionToast } from "@/features/events/hooks/useSetupCompletionToast";
import EventPublishBlockersPanel from "@/features/events/subfeatures/edit/components/EventPublishBlockersPanel";
import EventPublishConfirmContent from "@/features/events/subfeatures/edit/components/EventPublishConfirmContent";
import {
  formatEventScheduleDateTime,
  getEventTimezoneLabel,
} from "@/features/events/helpers/formatEventSchedule.helper";
import {
  EVENT_HAS_EVALUATIONS_CODE,
  EVENT_NOT_READY_CODE,
  type EventPublishReadinessData,
} from "@/features/events/types/event.readiness.types";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { EditEventPublicationContext } from "./EditEventPublicationContext";
import { EditEventPublicationProviderProps } from "./types";

// Centraliza a lógica de publish/unpublish num único lugar: antes disso, CurrentEventEditHeaderContent,
// MobileCurrentEventEditHeader e EditEventManagementPage cada um chamava o serviço + montava seu
// próprio toast/confirm, triplicando a mesma lógica. Agora os três só consomem useEditEventPublication().
//
// Fluxo de publicar (Fase 1): a prontidão vem do BACKEND (fonte única). `requestPublish` sempre
// recalcula antes de abrir qualquer coisa — com pendências (blockers) abre o painel de pendências
// agrupadas com links para corrigir; sem pendências abre a confirmação mostrando quando o evento
// inicia/encerra (fuso do evento). O `POST /publish` reexecuta a checagem: se algo mudou entre a
// confirmação e o clique, o 422 `EVENT_NOT_READY` reabre o painel de pendências.
//
// Despublicar: 409 `EVENT_HAS_EVALUATIONS` (já há avaliação em andamento/concluída) oferece o override
// de emergência numa segunda confirmação — o servidor só o aceita de organizador/admin.
export const EditEventPublicationProvider: React.FC<
  EditEventPublicationProviderProps
> = ({ children }) => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;

  const { publishEvent, unpublishEvent, isPublishing, isUnpublishing } =
    usePublishEventService({ id: event?.id ?? "" });
  const publishReadiness = useEventPublishReadiness({
    eventId: event?.id ?? null,
    sessionMode: event?.settings?.evaluation?.sessionMode ?? "free",
    enabled: !event?.isPublished,
  });
  const { refresh: refreshReadiness } = publishReadiness;

  // Toast quando um requisito do "Setup do evento" passa a ser atendido (por mim ou por outro membro).
  useSetupCompletionToast({
    eventId: event?.id ?? null,
    checks: publishReadiness.checks,
    isReady: publishReadiness.isReady,
    enabled: !event?.isPublished,
  });

  const { success, error: toastError } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  // Instância separada: a confirmação do override de emergência abre DENTRO do fluxo de "Despublicar"
  // (que ainda está fechando o painel da 1ª confirmação) — compartilhar o estado faria uma fechar a outra.
  const {
    confirmAndRun: confirmOverride,
    confirmationProps: overrideConfirmationProps,
  } = useConfirmAction();

  const [blockersReadiness, setBlockersReadiness] =
    useState<EventPublishReadinessData | null>(null);
  const [isBlockersOpen, setIsBlockersOpen] = useState(false);
  const [isRechecking, setIsRechecking] = useState(false);
  const [isCheckingReadiness, setIsCheckingReadiness] = useState(false);

  const openBlockers = useCallback((readiness: EventPublishReadinessData) => {
    setBlockersReadiness(readiness);
    setIsBlockersOpen(true);
  }, []);

  const publish = useCallback(async () => {
    try {
      const { meta } = await publishEvent();
      const schedule = meta?.schedule;
      const detail = !schedule
        ? `${event?.name} já está visível aos participantes`
        : schedule.startsImmediately
          ? `${event?.name} já está em andamento`
          : `${event?.name} inicia em ${formatEventScheduleDateTime(schedule.scheduledStartAt)} (${getEventTimezoneLabel(publishReadiness.timezone)})`;
      success(detail, "Evento publicado com sucesso");
    } catch (err) {
      if (
        err instanceof DefaultRequestError &&
        err.code === EVENT_NOT_READY_CODE &&
        err.data
      ) {
        // Algo mudou desde a verificação: mostra as pendências atuais em vez de um toast genérico.
        openBlockers(err.data as EventPublishReadinessData);
        return;
      }
      toastError(
        err instanceof Error ? err.message : "Erro ao publicar o evento.",
      );
    }
  }, [
    publishEvent,
    success,
    toastError,
    event?.name,
    publishReadiness.timezone,
    openBlockers,
  ]);

  const openPublishConfirmation = useCallback(
    (readiness: EventPublishReadinessData) => {
      void confirmAndRun(publish, {
        title: "Publicar evento?",
        description: (
          <EventPublishConfirmContent
            schedule={readiness.schedule}
            timezone={readiness.timezone}
            warnings={readiness.issues.filter((i) => i.severity === "warning")}
          />
        ),
        confirmText: "Publicar",
        cancelText: "Cancelar",
        icon: LuGlobe,
        danger: false,
        keepOpenWhileRunning: true,
      });
    },
    [confirmAndRun, publish],
  );

  const requestPublish = useCallback(async () => {
    setIsCheckingReadiness(true);
    try {
      const readiness = await refreshReadiness();
      if (!readiness) {
        toastError(
          "Não foi possível verificar as pendências do evento. Tente novamente.",
        );
        return;
      }
      if (!readiness.canPublish) {
        openBlockers(readiness);
        return;
      }
      openPublishConfirmation(readiness);
    } finally {
      setIsCheckingReadiness(false);
    }
  }, [refreshReadiness, toastError, openBlockers, openPublishConfirmation]);

  // "Verificar novamente" no painel de pendências: recalcula sem fechar; se já estiver tudo certo,
  // passa direto para a confirmação.
  const recheckFromBlockers = useCallback(async () => {
    setIsRechecking(true);
    try {
      const readiness = await refreshReadiness();
      if (!readiness) {
        toastError(
          "Não foi possível verificar as pendências do evento. Tente novamente.",
        );
        return;
      }
      if (readiness.canPublish) {
        setIsBlockersOpen(false);
        openPublishConfirmation(readiness);
        return;
      }
      setBlockersReadiness(readiness);
    } finally {
      setIsRechecking(false);
    }
  }, [refreshReadiness, toastError, openPublishConfirmation]);

  const unpublishWithOverride = useCallback(async () => {
    try {
      await unpublishEvent({ emergency: true });
      success(
        `${event?.name} voltou a ficar editável`,
        "Evento despublicado com sucesso",
      );
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "Erro ao despublicar o evento.",
      );
    }
  }, [unpublishEvent, success, toastError, event?.name]);

  const unpublish = useCallback(async () => {
    try {
      await unpublishEvent();
      success(
        `${event?.name} voltou a ficar editável`,
        "Evento despublicado com sucesso",
      );
    } catch (err) {
      if (
        err instanceof DefaultRequestError &&
        err.code === EVENT_HAS_EVALUATIONS_CODE
      ) {
        const started = (
          err.data as { startedEvaluations?: number } | undefined
        )?.startedEvaluations;
        void confirmOverride(unpublishWithOverride, {
          title: "Despublicar mesmo assim?",
          description: `Este evento já tem ${
            started ? `${started} avaliação(ões)` : "avaliações"
          } em andamento ou concluída(s). Despublicar volta o evento para rascunho e cancela o início/encerramento automáticos. Só organizadores e administradores podem fazer isso.`,
          confirmText: "Despublicar mesmo assim",
          cancelText: "Cancelar",
          icon: LuGlobeLock,
          danger: true,
          keepOpenWhileRunning: true,
        });
        return;
      }
      toastError(
        err instanceof Error ? err.message : "Erro ao despublicar o evento.",
      );
    }
  }, [
    unpublishEvent,
    success,
    toastError,
    event?.name,
    confirmOverride,
    unpublishWithOverride,
  ]);

  const requestUnpublish = useCallback(() => {
    void confirmAndRun(unpublish, {
      title: "Despublicar evento?",
      description:
        "O evento deixa de ficar visível, volta para rascunho e o início/encerramento automáticos são cancelados. Os membros são avisados. Ninguém perde acesso ao que já preencheu.",
      confirmText: "Despublicar",
      cancelText: "Cancelar",
      icon: LuGlobeLock,
      keepOpenWhileRunning: true,
    });
  }, [confirmAndRun, unpublish]);

  const value = useMemo(
    () => ({
      isPublished: Boolean(event?.isPublished),
      // Inclui a checagem de prontidão que antecede o diálogo — o botão mostra loading desde o clique.
      isPublishing: isPublishing || isCheckingReadiness,
      isUnpublishing,
      requestPublish,
      requestUnpublish,
      publishReadiness,
    }),
    [
      event?.isPublished,
      isPublishing,
      isCheckingReadiness,
      isUnpublishing,
      requestPublish,
      requestUnpublish,
      publishReadiness,
    ],
  );

  return (
    <EditEventPublicationContext.Provider value={value}>
      {children}
      <ConfirmationFloatingPanel {...confirmationProps} />
      <ConfirmationFloatingPanel {...overrideConfirmationProps} />
      <EventPublishBlockersPanel
        isOpen={isBlockersOpen}
        onClose={() => setIsBlockersOpen(false)}
        eventId={event?.id ?? ""}
        readiness={blockersReadiness}
        onRecheck={recheckFromBlockers}
        isRechecking={isRechecking}
      />
    </EditEventPublicationContext.Provider>
  );
};

EditEventPublicationProvider.displayName = "EditEventPublicationProvider";
