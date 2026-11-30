import React, { useEffect, useMemo, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useRouteToast } from "@/shared/hooks/toast/useRouteToast";
import { useTaskToast } from "@/shared/hooks/toast/useTaskToast";
import {
  EVENT_SETUP_TASKS,
  PHASE_CARD_BLURBS,
  PHASE_LABELS,
} from "@/features/events/constants/eventMainTasks.constants";
import type { EventMainTaskKey, EventTaskPhase } from "@/features/events/types/event-task.types";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import {
  mergeEventInfoEnvelope,
  mergeEventLifecycleEnvelope,
  mergeEventSettingsEnvelope,
  type EventDetailQueryData,
} from "@/features/events/helpers/mergeEventInfoIntoCache";
import { getLifecycleToastMessage } from "@/features/events/helpers/eventLifecycleToast.helper";
import { claimEventProgressToast } from "@/features/events/helpers/eventProgressToast.helper";
import type { EventSocketUpdatePayload } from "@/features/events/types/event.update.types";
import { eventPublishReadinessKey } from "@/features/events/services/useGetEventPublishReadiness.api";
import type { EventProgressApiResponse } from "@/features/events/services/useGetEventProgress.api";
import { eventGeneralKey } from "@/features/events/services/useGetEventGeneral.api";
import { eventEvaluationsKey } from "@/features/evaluations/services/evaluationQueryKeys";
import type { EventPresenceUpdatePayload } from "@/features/events/types/event.presence.types";
import type { EventCompactMember } from "@/shared/types/event/event.view.types";
import { EditEventSocketContext } from "./EditEventSocketContext";
import { EditEventSocketProviderProps } from "./types";

const EMPTY_PRESENCE = { onlineCount: 0, onlineMembers: [] as EventCompactMember[] };

// Mudanças de avaliação que alteram a nota consolidada (ranking, nota do projeto, consolidação de um vínculo).
const CONSOLIDATION_AFFECTING_SUBTYPES: ReadonlySet<string> = new Set([
  "evaluation_submitted",
  "evaluation_reopened",
  "evaluation_discarded",
  "evaluation_discard_restored",
]);
const EVALUATION_REFRESH_WINDOW_MS = 1500;

// Assina a room event:{id} (kind:"info"/"lifecycle"/"settings"/"member"/
// "resource"/"task" — só "activity" do contrato ainda não tem emissor),
// mantém o cache de detalhe do evento em dia sem depender de refetch, e
// expõe a presença online (quem está na room agora) via presence:update.
// Contexto mais alto do EditEventProviderGroup.
export const EditEventSocketProvider: React.FC<EditEventSocketProviderProps> = ({
  children,
}) => {
  const { socket } = useSocket();
  const { user } = useUser();
  const { success } = useRequestToast();
  const { success: routeSuccess } = useRouteToast();
  const { mainTaskCompleted, phaseCompleted } = useTaskToast();
  const queryClient = useQueryClient();
  const { currentEvent } = useCurrentEditEvent();
  const { navigateToEventsRoot, navigateToEventEditRoot } = useEventNavigation();
  const eventId = currentEvent?.event?.id;
  const [presence, setPresence] = useState(EMPTY_PRESENCE);
  const [isPresenceReady, setIsPresenceReady] = useState(false);

  // success/navigateToEventsRoot são recriados a cada render (não são
  // memoizados nos hooks de origem) — mantê-los fora das deps do efeito
  // abaixo evita re-inscrever no socket (e zerar a presença) a cada render.
  const latestRef = useRef({ success, routeSuccess, navigateToEventsRoot, navigateToEventEditRoot, mainTaskCompleted, phaseCompleted });
  useEffect(() => {
    latestRef.current = { success, routeSuccess, navigateToEventsRoot, navigateToEventEditRoot, mainTaskCompleted, phaseCompleted };
  });

  useEffect(() => {
    if (!socket || !eventId) return;

    // reseta ao trocar de evento — evita vazar presença do evento anterior
    // enquanto o primeiro snapshot do novo ainda não chegou
    setPresence(EMPTY_PRESENCE);
    setIsPresenceReady(false);

    // Avaliações mudam em rajada (autosave de vários avaliadores): junta tudo numa atualização só. Autosave NÃO mexe na
    // nota consolidada — só envio/reabertura/descarte/restauração refazem ranking e consolidação.
    let evaluationsTimer: ReturnType<typeof setTimeout> | null = null;
    let evaluationsAffectResults = false;
    const scheduleEvaluationsRefresh = (affectsResults: boolean) => {
      evaluationsAffectResults = evaluationsAffectResults || affectsResults;
      if (evaluationsTimer) return;
      evaluationsTimer = setTimeout(() => {
        evaluationsTimer = null;
        queryClient.invalidateQueries({ queryKey: [...eventEvaluationsKey(eventId)] });
        if (evaluationsAffectResults) {
          queryClient.invalidateQueries({
            predicate: ({ queryKey }) =>
              queryKey[0] === "events" &&
              queryKey[1] === eventId &&
              (queryKey[2] === "results" ||
                (queryKey[2] === "projects" && (queryKey[4] === "consolidated" || queryKey[4] === "result"))),
          });
        }
        evaluationsAffectResults = false;
      }, EVALUATION_REFRESH_WINDOW_MS);
    };

    const subscribe = () => socket.emit("subscribeEvent", eventId);
    // rooms não sobrevivem a reconexão — reinscreve sempre que o socket reconectar
    subscribe();
    socket.on("connect", subscribe);

    const handlePresence = (payload: EventPresenceUpdatePayload) => {
      if (payload.eventId !== eventId) return;
      setPresence({
        onlineCount: payload.onlineCount,
        onlineMembers: payload.onlineMembers,
      });
      setIsPresenceReady(true);
    };
    socket.on("presence:update", handlePresence);

    const handleUpdate = (payload: EventSocketUpdatePayload) => {
      if (payload.eventId !== eventId) return;

      const { success, routeSuccess, navigateToEventsRoot, navigateToEventEditRoot, mainTaskCompleted, phaseCompleted } = latestRef.current;

      // A prontidão de publicação (blockers/warnings, calculada no backend) depende do período/info,
      // membros, settings e dos recursos (projetos/forms/vínculos/sessões) — qualquer mudança feita
      // por qualquer membro, inclusive por mim, invalida a checagem. Antes do descarte por
      // `updatedAt` abaixo de propósito: é só um refetch barato e nunca deve ficar defasado.
      // (Tarefas manuais — resourceType "task" — não influenciam a prontidão.)
      const affectsReadiness =
        payload.kind === "info" ||
        payload.kind === "member" ||
        payload.kind === "settings" ||
        (payload.kind === "resource" && payload.resourceType !== "task");
      if (affectsReadiness) {
        queryClient.invalidateQueries({ queryKey: eventPublishReadinessKey(eventId) });
      }

      // A aba Geral (contagens/variação, distribuição de projetos, tarefas pendentes) depende de membros e de
      // qualquer recurso — inclusive as tarefas manuais, que a prontidão ignora. Mesmo motivo de ficar antes do
      // descarte por `updatedAt`: é um refetch barato e não pode ficar defasado.
      if (payload.kind === "member" || payload.kind === "resource") {
        queryClient.invalidateQueries({ queryKey: eventGeneralKey(eventId) });
      }

      const cachedById = queryClient.getQueryData<EventDetailQueryData>([
        "current-my-event",
        eventId,
      ]);
      const cachedUpdatedAt = cachedById?.data?.updatedAt;

      // idempotência — descarta updates atrasados/duplicados, nunca filtra por updatedById
      if (cachedUpdatedAt && payload.updatedAt <= cachedUpdatedAt) return;

      switch (payload.kind) {
        case "info": {
          queryClient.setQueryData<EventDetailQueryData>(
            ["current-my-event", eventId],
            (old) => mergeEventInfoEnvelope(old, payload.event),
          );
          // autor já tem confirmação via resposta HTTP — evita toast duplicado
          if (payload.updatedById !== user?.id) {
            success("As informações do evento foram atualizadas por outro membro.");
          }
          break;
        }
        case "lifecycle": {
          if (payload.subType === "deleted") {
            // event ausente de propósito nesse subType — não há o que exibir,
            // só sair da página (mesma ação de quando EU excluo o evento).
            queryClient.removeQueries({ queryKey: ["current-my-event", eventId] });
            if (payload.updatedById !== user?.id) {
              routeSuccess("Este evento foi excluído por outro membro.");
            }
            navigateToEventsRoot();
            break;
          }

          const eventPatch = payload.event;
          if (!eventPatch) break;

          queryClient.setQueryData<EventDetailQueryData>(
            ["current-my-event", eventId],
            (old) => mergeEventLifecycleEnvelope(old, eventPatch),
          );
          // Prontidão de publicação/agenda mudam com publish/unpublish/start — refaz a checagem.
          queryClient.invalidateQueries({ queryKey: eventPublishReadinessKey(eventId) });
          // Encerrar finaliza as avaliações abertas (`not_evaluated`) e congela o resultado (o servidor só emite
          // `completed` depois de congelar): listas, ranking e consolidação são refeitos, com o debounce de sempre.
          // Retirar o cancelamento apaga avaliações/resultados: idem.
          if (payload.subType === "closed" || payload.subType === "reopened") scheduleEvaluationsRefresh(true);
          // Publicar/retirar os resultados (Fase 6) muda o selo do ranking e libera/bloqueia descartar avaliações.
          if (payload.subType === "results_published" || payload.subType === "results_unpublished") {
            scheduleEvaluationsRefresh(true);
          }

          // started/completed vêm do agendador ("system") e valem para TODOS, inclusive quem estava
          // com a página aberta; as demais são ações de um membro — o autor já tem a confirmação da
          // própria resposta HTTP, então só os outros recebem o toast.
          const isSystem = payload.updatedById === "system";
          if (isSystem || payload.updatedById !== user?.id) {
            const message = getLifecycleToastMessage(payload.subType, isSystem);
            if (message) success(message);
          }
          break;
        }
        case "settings": {
          queryClient.setQueryData<EventDetailQueryData>(
            ["current-my-event", eventId],
            (old) => mergeEventSettingsEnvelope(old, payload.event),
          );
          if (payload.updatedById !== user?.id) {
            success("As configurações do evento foram atualizadas por outro membro.");
          }
          break;
        }
        case "member": {
          // Sem merge de cache aqui — lista de membros/convites é paginada,
          // então a forma correta de atualizar é invalidar e deixar o
          // useGetEventMembers/useListEventInvitations refazer a busca.
          queryClient.invalidateQueries({ queryKey: ["events", eventId, "members"] });
          queryClient.invalidateQueries({ queryKey: ["events", eventId, "invitations"] });

          // Sem toast pra terceiros aqui de propósito — o autor já recebe
          // confirmação direto no onSuccess da própria mutation (ResourceToast),
          // e o aviso pra colaboradores vira registro no Activity Feed, não
          // interrupção (ver progress/rdns/RDN - TOASTS DE COLABORACAO E
          // ATIVIDADES DE EVENTO.md).
          break;
        }
        case "resource": {
          // Recursos são listas paginadas — mesmo padrão do "member": sem
          // merge de cache, só invalidação (o hook de lista refaz a busca).
          // "discipline" (Fase A), "form" (Fase B) e "project"/
          // "form_assignment" (Fase C) têm consumidor no frontend.
          switch (payload.resourceType) {
            case "discipline":
              queryClient.invalidateQueries({
                queryKey: ["events", eventId, "disciplines"],
              });
              if (payload.resourceId) {
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "disciplines", payload.resourceId],
                });
              }
              break;
            case "form":
              queryClient.invalidateQueries({
                queryKey: ["events", eventId, "forms"],
              });
              if (payload.resourceId) {
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "forms", payload.resourceId],
                });
              }
              // formStatus/formTitle vêm embutidos na listagem de vínculos (form-assignments) — sem
              // isso "todos os formulários vinculados estão publicados" (gate de publicar projeto)
              // ficava defasado depois de publicar/despublicar/arquivar um form.
              queryClient.invalidateQueries({
                queryKey: ["events", eventId, "form-assignments"],
              });
              if (payload.subType === "form_deleted") {
                // Delete de form cascateia no backend pra
                // FormAssignment/ProjectSessionAssignment — mesma invalidação
                // ampla do case "session" abaixo, pra não deixar sessões,
                // listagens de form-assignments e projects.formIds órfãos em
                // outros clientes conectados.
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "sessions"],
                });
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "form-assignments"],
                });
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "projects"],
                });
              }
              break;
            case "project":
              queryClient.invalidateQueries({
                queryKey: ["events", eventId, "projects"],
              });
              if (payload.resourceId) {
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "projects", payload.resourceId],
                });
              }
              if (payload.subType === "project_deleted") {
                // Mesma razão do "form_deleted" acima — delete de projeto
                // cascateia pra FormAssignment/ProjectSessionAssignment.
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "sessions"],
                });
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "form-assignments"],
                });
              }
              break;
            case "form_assignment": {
              // data (quando presente) é o FormAssignment criado/atualizado
              // — tem projectId. form_assignment_deleted não manda data
              // (mesmo padrão de discipline/form _deleted), então nesse
              // caso invalidamos a árvore inteira de projects — mais amplo,
              // mas correto (cascateia por prefixo pra
              // ["events",eventId,"projects",projectId,"form-assignments"]
              // também, já que a queryKey de form-assignments é aninhada
              // sob "projects").
              const assignmentData = payload.data as { projectId?: string } | undefined;
              // Listagem event-wide de vínculos (form-assignments/all) — base do gate "pode publicar
              // este projeto?" (vínculos, pesos, avaliadores) da lista de projetos.
              queryClient.invalidateQueries({
                queryKey: ["events", eventId, "form-assignments"],
              });
              if (assignmentData?.projectId) {
                queryClient.invalidateQueries({
                  queryKey: [
                    "events",
                    eventId,
                    "projects",
                    assignmentData.projectId,
                    "form-assignments",
                  ],
                });
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "projects", assignmentData.projectId],
                });
              } else {
                queryClient.invalidateQueries({
                  queryKey: ["events", eventId, "projects"],
                });
              }
              break;
            }
            case "task":
              // Tasks são listas paginadas — mesmo padrão de invalidação
              // acima, sem merge de cache. scope:"personal" nunca emite aqui
              // (sem room por usuário, ver RDN Tasks §11) — só event/project.
              queryClient.invalidateQueries({
                queryKey: ["tasks", "events"],
              });
              queryClient.invalidateQueries({
                queryKey: ["tasks", "events-pending"],
              });
              if (payload.resourceId) {
                queryClient.invalidateQueries({
                  queryKey: ["tasks", "detail", payload.resourceId],
                });
              }
              break;
            case "evaluation":
              scheduleEvaluationsRefresh(CONSOLIDATION_AFFECTING_SUBTYPES.has(payload.subType));
              break;
            case "session":
              // Mesmo padrão de invalidação ampla de form_assignment: os 3
              // sub-tipos (session_updated/session_assignment_changed/
              // sessions_regenerated) afetam tanto a lista de sessões
              // quanto currentSessionId da listagem event-wide de
              // FormAssignments — invalidar as duas árvores é mais simples
              // e correto do que tentar granularidade por subType (RDN —
              // ver progress/RDN-3H-event-sessions.md).
              queryClient.invalidateQueries({
                queryKey: ["events", eventId, "sessions"],
              });
              queryClient.invalidateQueries({
                queryKey: ["events", eventId, "form-assignments", "all"],
              });
              break;
            default:
              break;
          }

          // Sem toast pra terceiros aqui de propósito — mesma decisão do
          // "member" acima (ver comentário lá).
          break;
        }
        case "task": {
          // Conquistas do checklist automático de progresso do evento
          // (EventMainTask) — família separada de resourceType:"task"
          // (ManualTask) acima. Invalida a query de useGetEventProgress pra
          // EventMainTasksSection refletir o novo estado sem refresh, e
          // dispara toast pra todo mundo online no evento, inclusive quem
          // disparou a ação (raro/significativo por evento, não CRUD de
          // alta frequência — mesmo raciocínio de kind:"lifecycle").
          // Lido antes do invalidate: o cache ainda é o estado de antes da tarefa,
          // então a contagem do toast soma a tarefa nova por cima.
          const cachedStatuses = queryClient.getQueryData<EventProgressApiResponse>([
            "events",
            "progress",
            eventId,
          ])?.data.taskStatuses;
          queryClient.invalidateQueries({ queryKey: ["events", "progress", eventId] });

          if (payload.subType === "main_task_completed") {
            const key = (payload.data as { key: string }).key as EventMainTaskKey;
            const task = EVENT_SETUP_TASKS.find((t) => t.key === key);
            // O aviso persistente (NotificationsProvider) chega depois pelo sino: reivindicar a chave evita toast repetido.
            if (task && claimEventProgressToast(eventId, `task:${key}`)) {
              const statuses = { ...cachedStatuses, [key]: true };
              const totalTasks = EVENT_SETUP_TASKS.length;
              mainTaskCompleted({
                label: task.label,
                phaseLabel: PHASE_LABELS[task.phase],
                completedTasks: EVENT_SETUP_TASKS.filter((t) => statuses[t.key]).length,
                totalTasks,
                progressDelta: Math.round(100 / totalTasks),
              });
            }
          } else if (payload.subType === "main_task_phase_completed") {
            const { phase, nextPhase } = payload.data as {
              phase: EventTaskPhase;
              nextPhase: EventTaskPhase | null;
            };
            if (claimEventProgressToast(eventId, `phase:${phase}`)) {
              phaseCompleted({
                phaseLabel: PHASE_LABELS[phase],
                phaseNumber: phase,
                totalPhases: Object.keys(PHASE_LABELS).length,
                onViewNextPhase: () => navigateToEventEditRoot(eventId),
                nextPhaseLabel: nextPhase ? PHASE_LABELS[nextPhase] : null,
                nextPhaseBlurb: nextPhase ? PHASE_CARD_BLURBS[nextPhase] : null,
              });
            }
          }
          break;
        }
        default:
          // kinds futuros (activity) — sem emissor no backend ainda, ignora
          // sem quebrar
          break;
      }
    };

    socket.on("event:update", handleUpdate);

    return () => {
      if (evaluationsTimer) clearTimeout(evaluationsTimer);
      socket.off("connect", subscribe);
      socket.off("event:update", handleUpdate);
      socket.off("presence:update", handlePresence);
      socket.emit("unsubscribeEvent", eventId);
    };
  }, [socket, eventId, queryClient, user?.id]);

  const value = useMemo(
    () => ({
      onlineCount: presence.onlineCount,
      onlineMembers: presence.onlineMembers,
      isPresenceReady,
    }),
    [presence, isPresenceReady],
  );

  return (
    <EditEventSocketContext.Provider value={value}>
      {children}
    </EditEventSocketContext.Provider>
  );
};

EditEventSocketProvider.displayName = "EditEventSocketProvider";
