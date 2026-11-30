import React, { useCallback, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { TbBan, TbClockPlus, TbFlagCheck, TbPlayerPlay } from "react-icons/tb";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import {
  liveEventKey,
  useCancelEvent,
  useCompleteEvent,
  useExtendEvent,
  useStartEvent,
  type LiveEventQueryData,
} from "@/features/events/subfeatures/live/services";
import {
  mergeEventLifecycleEnvelope,
  type EventDetailQueryData,
} from "@/features/events/helpers/mergeEventInfoIntoCache";
import { mergeLiveLifecycle } from "@/features/events/subfeatures/live/helpers/liveCache.helper";
import { getScheduledEndAt } from "@/features/events/helpers/getScheduledEndAt.helper";
import {
  DEFAULT_EVENT_TIMEZONE,
  formatEventScheduleDateTime,
  getEventTimezoneLabel,
} from "@/features/events/helpers/formatEventSchedule.helper";
import LiveLifecycleActionPanel from "@/features/events/subfeatures/live/components/LiveLifecycleActionPanel";
import { LIFECYCLE_REASON_MIN_LENGTH } from "@/features/events/constants/liveLifecycle.constants";
import LiveExtendEventFields from "@/features/events/subfeatures/live/components/LiveExtendEventFields";
import LivePendingEvaluationsSummary from "@/features/events/subfeatures/live/components/LivePendingEvaluationsSummary";
import LiveCloseEventPreview from "@/features/events/subfeatures/live/components/LiveCloseEventPreview";
import type { AcademicEvent } from "@/shared/types/event/event.types";
import type {
  EventLifecycleActions,
  EventPendingEvaluationsSummary,
} from "@/features/events/types/event.lifecycle.types";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { LiveLifecycleContext } from "./LiveLifecycleContext";
import type { LiveLifecycleProviderProps } from "./types";

const NO_ACTIONS: EventLifecycleActions = {
  canStart: false,
  canComplete: false,
  canExtend: false,
  canCancel: false,
};

const REASON_ERROR = `Informe o motivo (mínimo de ${LIFECYCLE_REASON_MIN_LENGTH} caracteres).`;

const getErrorMessage = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

// Ações do ciclo de vida do evento em andamento (iniciar antes, encerrar, estender o prazo, cancelar) para quem
// tem `permissions.canManageLifecycle`. Centraliza diálogos, chamadas e atualização do cache num lugar só —
// header desktop/mobile e demais pontos de entrada só consomem `useLiveLifecycle()` (mesmo desenho de
// EditEventPublicationProvider).
//
// Encerrar com avaliações abertas: o diálogo já mostra o resumo (vem da casca, mantido em dia pelo socket) e
// confirma com `acknowledgePending`. Se o painel estava defasado e o servidor responder 409
// `EVENT_HAS_PENDING_EVALUATIONS`, abre uma 2ª confirmação com o resumo atual em vez de falhar.
export const LiveLifecycleProvider: React.FC<LiveLifecycleProviderProps> = ({ children }) => {
  const { event, eventId } = useCurrentEventLive();
  const queryClient = useQueryClient();
  const { success, error: toastError } = useRequestToast();

  const id = eventId ?? "";
  const lifecycle = event?.lifecycle ?? null;
  const canManage = !!event?.permissions.canManageLifecycle && !!lifecycle;
  const actions = canManage && lifecycle ? lifecycle.actions : NO_ACTIONS;
  const timezone = lifecycle?.timezone ?? DEFAULT_EVENT_TIMEZONE;
  const tzLabel = getEventTimezoneLabel(timezone);
  const pending = lifecycle?.pendingEvaluations;
  const currentEndAt = lifecycle?.scheduledEndAt ?? getScheduledEndAt(event);

  const startMutation = useStartEvent();
  const completeMutation = useCompleteEvent();
  const extendMutation = useExtendEvent();
  const cancelMutation = useCancelEvent();

  const { confirmAndRun, confirmationProps } = useConfirmAction();
  // Instância separada: a 2ª confirmação (409 de pendências) abre DENTRO do fluxo de "Encerrar", cujo painel
  // ainda está fechando — compartilhar o estado faria uma fechar a outra.
  const { confirmAndRun: confirmPending, confirmationProps: pendingConfirmationProps } = useConfirmAction();

  const [isExtendOpen, setIsExtendOpen] = useState(false);
  const [extendEndAt, setExtendEndAt] = useState<string | null>(null);
  const [extendReason, setExtendReason] = useState("");
  const [extendReasonError, setExtendReasonError] = useState("");

  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelReasonError, setCancelReasonError] = useState("");

  // Mescla o evento devolvido pela transição no cache (UI imediata) e recarrega o resto sob ["events"]:
  // `lifecycle` (ações/pendências), listagens e o detalhe da edição dependem do novo status. O socket
  // reenvia o mesmo estado — descartado lá por `updatedAt`.
  const applyTransition = useCallback(
    async (updated: AcademicEvent | undefined) => {
      if (!id) return;
      await queryClient.cancelQueries({ queryKey: [...liveEventKey(id)], exact: true });
      if (updated) {
        queryClient.setQueryData<LiveEventQueryData>([...liveEventKey(id)], (old) => mergeLiveLifecycle(old, updated));
        queryClient.setQueryData<EventDetailQueryData>(["current-my-event", id], (old) =>
          mergeEventLifecycleEnvelope(old, updated),
        );
      }
      void queryClient.invalidateQueries({ queryKey: ["events"] });
    },
    [id, queryClient],
  );

  // ─── Iniciar antes ───────────────────────────────────────────────────────────────────────────────────
  const runStart = useCallback(async () => {
    try {
      const response = await startMutation.mutateAsync({ id });
      await applyTransition(response.data);
      success(`${event?.name ?? "O evento"} já está em andamento`, "Evento iniciado");
    } catch (err) {
      toastError(getErrorMessage(err, "Erro ao iniciar o evento."));
    }
  }, [startMutation, id, applyTransition, success, toastError, event?.name]);

  const requestStart = useCallback(() => {
    const plannedStart = lifecycle?.scheduledStartAt;
    void confirmAndRun(runStart, {
      title: "Iniciar o evento agora?",
      description: plannedStart
        ? `O evento começa agora, antes do horário previsto (${formatEventScheduleDateTime(plannedStart, timezone)} — ${tzLabel}). As avaliações já podem ser iniciadas e os membros são avisados.`
        : "O evento começa agora, antes do horário previsto. As avaliações já podem ser iniciadas e os membros são avisados.",
      confirmText: "Iniciar agora",
      cancelText: "Cancelar",
      icon: TbPlayerPlay,
      danger: false,
      keepOpenWhileRunning: true,
    });
  }, [confirmAndRun, runStart, lifecycle?.scheduledStartAt, timezone, tzLabel]);

  // ─── Encerrar ────────────────────────────────────────────────────────────────────────────────────────
  // Devolve o resumo ATUAL de pendências quando o servidor recusa por avaliações abertas que o painel não
  // mostrava (409 sem `acknowledgePending`); `null` em sucesso e em qualquer outro erro (que já virou toast).
  const finishComplete = useCallback(
    async (acknowledgePending: boolean): Promise<EventPendingEvaluationsSummary | null> => {
      try {
        const response = await completeMutation.mutateAsync({ id, acknowledgePending });
        await applyTransition(response.data);
        success(`${event?.name ?? "O evento"} foi encerrado`, "Evento encerrado");
        return null;
      } catch (err) {
        if (
          !acknowledgePending &&
          err instanceof DefaultRequestError &&
          err.code === "EVENT_HAS_PENDING_EVALUATIONS" &&
          err.data
        ) {
          return err.data as EventPendingEvaluationsSummary;
        }
        toastError(getErrorMessage(err, "Erro ao encerrar o evento."));
        return null;
      }
    },
    [completeMutation, id, applyTransition, success, toastError, event?.name],
  );

  const runCompleteAcknowledged = useCallback(async () => {
    await finishComplete(true);
  }, [finishComplete]);

  const runComplete = useCallback(
    async (acknowledgePending: boolean) => {
      const stalePending = await finishComplete(acknowledgePending);
      if (!stalePending) return;
      // O painel estava defasado: mostra as pendências atuais e confirma de novo.
      void confirmPending(runCompleteAcknowledged, {
        title: "Há avaliações em aberto",
        description: (
          <LivePendingEvaluationsSummary
            summary={stalePending}
            consequence="Encerrar agora as marca como não avaliadas."
          />
        ),
        confirmText: "Encerrar mesmo assim",
        cancelText: "Cancelar",
        icon: TbFlagCheck,
        danger: true,
        keepOpenWhileRunning: true,
      });
    },
    [finishComplete, confirmPending, runCompleteAcknowledged],
  );

  const requestComplete = useCallback(() => {
    const hasPending = (pending?.total ?? 0) > 0;
    void confirmAndRun(() => runComplete(hasPending), {
      title: "Encerrar o evento agora?",
      description: (
        <>
          <p>
            O evento é encerrado antes do horário previsto
            {currentEndAt ? ` (${formatEventScheduleDateTime(currentEndAt, timezone)} — ${tzLabel})` : ""}. Essa ação
            não pode ser desfeita por aqui.
          </p>
          {/* Busca o `close-preview` ao abrir (pendências frescas, projetos sem nota, formulários, relatórios). */}
          <LiveCloseEventPreview eventId={id} fallbackPending={pending} />
        </>
      ),
      confirmText: "Encerrar evento",
      cancelText: "Cancelar",
      icon: TbFlagCheck,
      danger: true,
      keepOpenWhileRunning: true,
    });
  }, [confirmAndRun, runComplete, id, pending, currentEndAt, timezone, tzLabel]);

  // ─── Estender o prazo ────────────────────────────────────────────────────────────────────────────────
  const closeExtend = useCallback(() => {
    setIsExtendOpen(false);
    setExtendEndAt(null);
    setExtendReason("");
    setExtendReasonError("");
  }, []);

  const requestExtend = useCallback(() => {
    setExtendEndAt(null);
    setExtendReason("");
    setExtendReasonError("");
    setIsExtendOpen(true);
  }, []);

  const isExtendEndValid = !!extendEndAt && !!currentEndAt && Date.parse(extendEndAt) > Date.parse(currentEndAt);

  const confirmExtend = useCallback(async () => {
    const reason = extendReason.trim();
    if (reason.length < LIFECYCLE_REASON_MIN_LENGTH) {
      setExtendReasonError(REASON_ERROR);
      return;
    }
    if (!extendEndAt || !isExtendEndValid) return;

    try {
      const response = await extendMutation.mutateAsync({ id, newEndAt: extendEndAt, reason });
      await applyTransition(response.data);
      success(
        `Novo término: ${formatEventScheduleDateTime(extendEndAt, timezone)} (${tzLabel})`,
        "Prazo do evento estendido",
      );
      closeExtend();
    } catch (err) {
      toastError(getErrorMessage(err, "Erro ao estender o prazo do evento."));
    }
  }, [
    extendReason,
    extendEndAt,
    isExtendEndValid,
    extendMutation,
    id,
    applyTransition,
    success,
    toastError,
    timezone,
    tzLabel,
    closeExtend,
  ]);

  // ─── Cancelar ────────────────────────────────────────────────────────────────────────────────────────
  const closeCancel = useCallback(() => {
    setIsCancelOpen(false);
    setCancelReason("");
    setCancelReasonError("");
  }, []);

  const requestCancel = useCallback(() => {
    setCancelReason("");
    setCancelReasonError("");
    setIsCancelOpen(true);
  }, []);

  const confirmCancel = useCallback(async () => {
    const reason = cancelReason.trim();
    if (reason.length < LIFECYCLE_REASON_MIN_LENGTH) {
      setCancelReasonError(REASON_ERROR);
      return;
    }

    try {
      const response = await cancelMutation.mutateAsync({ id, reason });
      await applyTransition(response.data);
      success(`${event?.name ?? "O evento"} foi cancelado`, "Evento cancelado");
      closeCancel();
    } catch (err) {
      toastError(getErrorMessage(err, "Erro ao cancelar o evento."));
    }
  }, [cancelReason, cancelMutation, id, applyTransition, success, toastError, event?.name, closeCancel]);

  const isBusy =
    startMutation.isPending || completeMutation.isPending || extendMutation.isPending || cancelMutation.isPending;

  const value = useMemo(
    () => ({ canManage, actions, isBusy, requestStart, requestComplete, requestExtend, requestCancel }),
    [canManage, actions, isBusy, requestStart, requestComplete, requestExtend, requestCancel],
  );

  return (
    <LiveLifecycleContext.Provider value={value}>
      {children}
      <ConfirmationFloatingPanel {...confirmationProps} />
      <ConfirmationFloatingPanel {...pendingConfirmationProps} />

      <LiveLifecycleActionPanel
        isOpen={isExtendOpen}
        onClose={closeExtend}
        onConfirm={confirmExtend}
        isLoading={extendMutation.isPending}
        title="Estender o prazo"
        icon={TbClockPlus}
        confirmText="Estender prazo"
        loadingText="Estendendo..."
        confirmDisabled={!isExtendEndValid}
        reason={extendReason}
        onReasonChange={(value) => {
          setExtendReason(value);
          setExtendReasonError("");
        }}
        reasonLabel="Motivo da extensão"
        reasonPlaceholder="Ex.: atraso no cronograma das apresentações…"
        reasonError={extendReasonError}
        description={
          <>
            <p>O novo término vale para todos os participantes e fica registrado no histórico, junto com o motivo.</p>
            {pending && pending.total > 0 && (
              <LivePendingEvaluationsSummary
                summary={pending}
                consequence="Estender o prazo dá mais tempo para concluí-las."
              />
            )}
          </>
        }
      >
        {currentEndAt && (
          <LiveExtendEventFields
            currentEndAt={currentEndAt}
            timezone={timezone}
            value={extendEndAt}
            onChange={setExtendEndAt}
            disabled={extendMutation.isPending}
          />
        )}
      </LiveLifecycleActionPanel>

      <LiveLifecycleActionPanel
        isOpen={isCancelOpen}
        onClose={closeCancel}
        onConfirm={confirmCancel}
        isLoading={cancelMutation.isPending}
        title="Cancelar o evento"
        icon={TbBan}
        danger
        confirmText="Cancelar evento"
        loadingText="Cancelando..."
        reason={cancelReason}
        onReasonChange={(value) => {
          setCancelReason(value);
          setCancelReasonError("");
        }}
        reasonLabel="Motivo do cancelamento"
        reasonPlaceholder="Informe aos participantes por que o evento foi cancelado…"
        reasonError={cancelReasonError}
        description={
          <>
            <p>
              O evento passa a <strong>cancelado</strong>, o início e o encerramento automáticos deixam de valer e os
              membros são avisados com o motivo informado.
            </p>
            {pending && pending.total > 0 && (
              <LivePendingEvaluationsSummary summary={pending} consequence="Cancelar as marca como não avaliadas." />
            )}
          </>
        }
      />
    </LiveLifecycleContext.Provider>
  );
};

LiveLifecycleProvider.displayName = "LiveLifecycleProvider";
