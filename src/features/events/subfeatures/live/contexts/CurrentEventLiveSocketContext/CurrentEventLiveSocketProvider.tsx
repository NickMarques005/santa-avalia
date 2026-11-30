import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { useQueryClient, type InfiniteData } from "@tanstack/react-query";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { useEventRoom } from "@/app/contexts/global/app/realtime/EventRoomContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useRouteToast } from "@/shared/hooks/toast/useRouteToast";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { getLifecycleToastMessage } from "@/features/events/helpers/eventLifecycleToast.helper";
import {
  applyEvaluationSummariesToBoardPages,
  applyEvaluationSummariesToGroups,
  hasLiveProgressChanged,
  mergeLiveLifecycle,
  mergeLivePresence,
  mergeLiveProgress,
  toEvaluationSummaries,
  touchActiveEvaluations,
} from "@/features/events/subfeatures/live/helpers/liveCache.helper";
import {
  liveAlertsKey,
  liveEventKey,
  type LiveActiveEvaluationsQueryData,
  type LiveEvaluationGroupsQueryData,
  type LiveEventQueryData,
} from "@/features/events/subfeatures/live/services";
import type { LiveEvaluationsPage } from "@/features/events/types/event.live.evaluation.types";
import type { OpenAssignments } from "@/features/evaluations/types/open-assignment.types";
import type { Response } from "@/shared/types/api/response.types";
import { openAssignmentsKey } from "@/features/evaluations/services/evaluationQueryKeys";
import type { EventSocketUpdatePayload } from "@/features/events/types/event.update.types";
import type { EventPresenceUpdatePayload } from "@/features/events/types/event.presence.types";
import type { EventProgressSocketPayload } from "@/features/events/types/event.live.progress.types";
import { CurrentEventLiveSocketContext } from "./CurrentEventLiveSocketContext";
import type { CurrentEventLiveSocketProviderProps } from "./types";

// Janela de coalescência das recargas disparadas pelo socket: a 1ª chamada agenda, as seguintes dentro da
// janela só acumulam — a latência é limitada (diferente de um debounce, que pode nunca disparar).
const REFRESH_WINDOW_MS = 2000;

// Os alertas custam uma leitura de grupos + presença; mudam bem menos que o andamento. Quando o painel agregado
// muda, são relidos no máximo a cada 10 s (além da releitura periódica da própria query).
const ALERTS_REFRESH_WINDOW_MS = 10_000;

// Segmentos (posição 3 da queryKey sob `liveEventKey`) das listagens que dependem do andamento das avaliações.
const LIVE_LIST_SEGMENTS = new Set(["evaluation-groups", "evaluations", "projects", "active-evaluations", "alerts", "activities"]);

interface PendingRefresh {
  lists: boolean;
  active: boolean;
  // só a aba Avaliações (paginada): os totais por sessão/projeto vêm do servidor e não são recalculados no cache
  board: boolean;
  shell: boolean;
}

const NO_REFRESH: PendingRefresh = { lists: false, active: false, board: false, shell: false };

// Assina a room event:{id} do modo live e mantém o cache da casca (`useGetLiveEvent`) e das listagens em dia
// sem depender de refetch:
// - presence:update → substitui a presença (snapshot);
// - event:update lifecycle → mescla status/período/prorrogação e recarrega o resto (ações e pendências
//   dependem do novo status);
// - event:update resource/evaluation → aplica o andamento nas linhas já carregadas (sem refetch no autosave);
// - event:progress → substitui o painel agregado (snapshot; payload mais antigo que o aplicado é descartado).
// Ao reconectar, tudo é recarregado — eventos perdidos na queda não deixam o live defasado.
export const CurrentEventLiveSocketProvider: React.FC<CurrentEventLiveSocketProviderProps> = ({ children }) => {
  const { socket } = useSocket();
  const { joinEventRoom } = useEventRoom();
  const { user } = useUser();
  const queryClient = useQueryClient();
  const { success } = useRequestToast();
  const { success: routeSuccess } = useRouteToast();
  const { navigateToEventsRoot } = useEventNavigation();
  const { eventId: routeEventId, event } = useCurrentEventLive();

  // `eventId` da rota é a chave do cache (mesma da query da casca); `roomEventId` é o id que o servidor usa
  // na room e no `payload.eventId`.
  const cacheEventId = routeEventId;
  const roomEventId = event?.id;

  // Hooks de toast/navegação não são memoizados — fora das deps do efeito para não reinscrever no socket.
  const latestRef = useRef({ success, routeSuccess, navigateToEventsRoot, userId: user?.id });
  useEffect(() => {
    latestRef.current = { success, routeSuccess, navigateToEventsRoot, userId: user?.id };
  });

  const pendingRef = useRef<PendingRefresh>(NO_REFRESH);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastProgressAtRef = useRef<string | null>(null);
  const alertsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flushRefresh = useCallback(() => {
    timerRef.current = null;
    const pending = pendingRef.current;
    pendingRef.current = NO_REFRESH;
    if (!cacheEventId) return;

    const baseKey = liveEventKey(cacheEventId);
    if (pending.lists) {
      queryClient.invalidateQueries({
        queryKey: baseKey,
        predicate: (query) => LIVE_LIST_SEGMENTS.has(String(query.queryKey[3])),
      });
      // "Minhas avaliações" → vínculos abertos: fica fora da chave do live (usa o id real), mas muda junto (envio, bloqueio, ausência).
      if (roomEventId) queryClient.invalidateQueries({ queryKey: [...openAssignmentsKey(roomEventId)] });
    } else {
      if (pending.active) queryClient.invalidateQueries({ queryKey: [...baseKey, "active-evaluations"] });
      if (pending.board) queryClient.invalidateQueries({ queryKey: [...baseKey, "evaluations"] });
    }
    if (pending.shell) queryClient.invalidateQueries({ queryKey: baseKey, exact: true });
  }, [cacheEventId, roomEventId, queryClient]);

  const scheduleRefresh = useCallback(
    (what: Partial<PendingRefresh>) => {
      const current = pendingRef.current;
      pendingRef.current = {
        lists: current.lists || !!what.lists,
        active: current.active || !!what.active,
        board: current.board || !!what.board,
        shell: current.shell || !!what.shell,
      };
      if (!timerRef.current) timerRef.current = setTimeout(flushRefresh, REFRESH_WINDOW_MS);
    },
    [flushRefresh],
  );

  const scheduleAlertsRefresh = useCallback(() => {
    if (!cacheEventId || alertsTimerRef.current) return;
    alertsTimerRef.current = setTimeout(() => {
      alertsTimerRef.current = null;
      // só refaz se o painel de alertas estiver montado (query ativa)
      queryClient.invalidateQueries({ queryKey: [...liveAlertsKey(cacheEventId)] });
    }, ALERTS_REFRESH_WINDOW_MS);
  }, [cacheEventId, queryClient]);

  useEffect(() => {
    if (!socket || !cacheEventId || !roomEventId) return;

    const baseKey = liveEventKey(cacheEventId);
    lastProgressAtRef.current = null;

    // a inscrição (e a reinscrição ao reconectar) é do EventRoomProvider, compartilhada com a tela de avaliação
    const leaveRoom = joinEventRoom(roomEventId);

    // eventos emitidos durante a queda não voltam — recarrega tudo ao reconectar
    const handleReconnect = () => queryClient.invalidateQueries({ queryKey: baseKey });
    socket.io?.on("reconnect", handleReconnect);

    const handlePresence = (payload: EventPresenceUpdatePayload) => {
      if (payload.eventId !== roomEventId) return;
      queryClient.setQueryData<LiveEventQueryData>([...baseKey], (old) => mergeLivePresence(old, payload));
    };
    socket.on("presence:update", handlePresence);

    const handleProgress = (payload: EventProgressSocketPayload) => {
      if (payload.eventId !== roomEventId) return;
      // snapshot: um payload mais antigo que o já aplicado (chegou fora de ordem) é descartado
      if (lastProgressAtRef.current && payload.at <= lastProgressAtRef.current) return;
      lastProgressAtRef.current = payload.at;
      const previous = queryClient.getQueryData<LiveEventQueryData>([...baseKey])?.data?.dashboard;
      queryClient.setQueryData<LiveEventQueryData>([...baseKey], (old) => mergeLiveProgress(old, payload));
      // contador mudou de verdade (avaliação concluída/iniciada/não compareceu): alertas podem ter mudado
      if (hasLiveProgressChanged(previous, payload.dashboard)) scheduleAlertsRefresh();
    };
    socket.on("event:progress", handleProgress);

    // Andamento de avaliação (`resourceType: "evaluation"`): só resumo, sem respostas.
    const handleEvaluationResource = (
      payload: Extract<EventSocketUpdatePayload, { kind: "resource" }>,
    ) => {
      const summaries = toEvaluationSummaries(payload.data);
      if (summaries.length === 0) {
        scheduleRefresh({ lists: true });
        return;
      }

      let becameInProgress = false;
      const applyToGroups = (old: LiveEvaluationGroupsQueryData | undefined) => {
        if (!old?.data) return old;
        const result = applyEvaluationSummariesToGroups(old.data, summaries);
        becameInProgress = becameInProgress || result.becameInProgress;
        return result.data === old.data ? old : { ...old, data: result.data };
      };
      queryClient.setQueriesData<LiveEvaluationGroupsQueryData>(
        { queryKey: [...baseKey, "evaluation-groups"] },
        applyToGroups,
      );
      queryClient.setQueriesData<LiveEvaluationGroupsQueryData>(
        {
          queryKey: baseKey,
          predicate: (query) => query.queryKey[3] === "projects" && query.queryKey[5] === "sessions",
        },
        applyToGroups,
      );
      queryClient.setQueriesData<InfiniteData<LiveEvaluationsPage>>(
        { queryKey: [...baseKey, "evaluations"] },
        (old) => {
          if (!old) return old;
          const result = applyEvaluationSummariesToBoardPages(old.pages, summaries);
          becameInProgress = becameInProgress || result.becameInProgress;
          return result.pages === old.pages ? old : { ...old, pages: result.pages };
        },
      );
      queryClient.setQueriesData<LiveActiveEvaluationsQueryData>(
        { queryKey: [...baseKey, "active-evaluations"] },
        (old) => {
          const next = touchActiveEvaluations(old?.data, summaries);
          return !old || next === old.data ? old : { ...old, data: next };
        },
      );

      // Autosave (~1,5 s por avaliador): as linhas já foram atualizadas acima; só uma avaliação que ACABOU de
      // ficar em andamento muda a lista "em andamento agora" e pede recarga.
      // Cronômetro: só a linha muda (já remendada acima) — e o chip do vínculo aberto, que vive em outra chave.
      if (payload.subType === "evaluation_timer_updated") {
        const timers = new Map(summaries.map((summary) => [summary.evaluationId, summary.timer ?? null]));
        queryClient.setQueriesData<Response<OpenAssignments>>({ queryKey: [...openAssignmentsKey(roomEventId)] }, (old) => {
          const projects = old?.data?.projects;
          if (!projects?.some((project) => project.forms.some((form) => form.evaluationId && timers.has(form.evaluationId)))) return old;
          return {
            ...old!,
            data: {
              ...old!.data!,
              projects: projects.map((project) => ({
                ...project,
                forms: project.forms.map((form) =>
                  form.evaluationId && timers.has(form.evaluationId) ? { ...form, timer: timers.get(form.evaluationId) ?? null } : form,
                ),
              })),
            },
          };
        });
        return;
      }

      if (payload.subType === "evaluation_answers_saved") {
        if (becameInProgress) scheduleRefresh({ active: true, board: true });
        return;
      }

      // submit/lock/unlock/no-show: mudam quem está ativo ou pendente e podem criar linhas novas.
      // `userStats` (minhas avaliações concluídas) vem na casca.
      scheduleRefresh({
        lists: true,
        shell: summaries.some((summary) => summary.evaluatorId === latestRef.current.userId),
      });
    };

    const handleUpdate = (payload: EventSocketUpdatePayload) => {
      if (payload.eventId !== roomEventId) return;
      const { success, routeSuccess, navigateToEventsRoot, userId } = latestRef.current;

      switch (payload.kind) {
        case "lifecycle": {
          if (payload.subType === "deleted") {
            // event ausente de propósito nesse subType — só sair da página
            queryClient.removeQueries({ queryKey: baseKey });
            if (payload.updatedById !== userId) routeSuccess("Este evento foi excluído por outro membro.");
            navigateToEventsRoot();
            break;
          }

          const eventPatch = payload.event;
          if (!eventPatch) break;

          // idempotência — descarta updates atrasados/duplicados (a resposta HTTP de quem agiu já mesclou)
          const cachedUpdatedAt = queryClient.getQueryData<LiveEventQueryData>([...baseKey])?.data?.updatedAt;
          if (cachedUpdatedAt && payload.updatedAt <= cachedUpdatedAt) break;

          queryClient.setQueryData<LiveEventQueryData>([...baseKey], (old) => mergeLiveLifecycle(old, eventPatch));
          // ações possíveis, pendências e listagens dependem do novo status (início cria avaliações,
          // encerramento as trava) — recarrega tudo sob o live.
          queryClient.invalidateQueries({ queryKey: baseKey });

          // started/completed do agendador ("system") valem para todos; as demais são ação de um membro —
          // quem agiu já tem a confirmação da própria resposta HTTP.
          const isSystem = payload.updatedById === "system";
          if (isSystem || payload.updatedById !== userId) {
            const message = getLifecycleToastMessage(payload.subType, isSystem);
            if (message) success(message);
          }
          break;
        }
        case "info":
        case "settings":
        case "member":
          // nome/período, configurações, membros e contagens vêm na casca — refaz o fetch (raro, coalescido)
          scheduleRefresh({ shell: true });
          break;
        case "resource":
          if (payload.resourceType === "evaluation") {
            handleEvaluationResource(payload);
          } else if (payload.resourceType !== "task") {
            // projeto/formulário/vínculo/sessão mudaram a estrutura: totais da casca e listagens
            scheduleRefresh({ lists: true, shell: true });
          }
          break;
        default:
          break;
      }
    };
    socket.on("event:update", handleUpdate);

    return () => {
      socket.io?.off("reconnect", handleReconnect);
      socket.off("event:update", handleUpdate);
      socket.off("presence:update", handlePresence);
      socket.off("event:progress", handleProgress);
      leaveRoom();
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (alertsTimerRef.current) {
        clearTimeout(alertsTimerRef.current);
        alertsTimerRef.current = null;
      }
      pendingRef.current = NO_REFRESH;
    };
  }, [socket, joinEventRoom, cacheEventId, roomEventId, queryClient, scheduleRefresh, scheduleAlertsRefresh]);

  const value = useMemo(() => ({ onlineCount: event?.activeNowCount ?? 0 }), [event?.activeNowCount]);

  return (
    <CurrentEventLiveSocketContext.Provider value={value}>
      {children}
    </CurrentEventLiveSocketContext.Provider>
  );
};

CurrentEventLiveSocketProvider.displayName = "CurrentEventLiveSocketProvider";
