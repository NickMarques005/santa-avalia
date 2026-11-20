import type { EvaluationTimer } from "@/features/evaluations/types/evaluationTimer.types";
import type { NotificationData } from "@/features/notifications/types/notification.types";
import type { FormPresenceUpdatePayload } from "@/features/form-builder/types/form-presence.types";
import type { EventSocketUpdatePayload } from "@/features/events/types/event.update.types";
import type { EventPresenceUpdatePayload } from "@/features/events/types/event.presence.types";
import type { EvaluationRealtimePayload } from "@/features/evaluations/helpers/evaluationRealtime.helpers";
import type { EventProgressSocketPayload } from "@/features/events/types/event.live.progress.types";
import type { ReportStatus } from "@/features/reports/types/report.types";
import type {
  CollabAnnouncePayload,
  CollabPresencePayload,
  CollabStopPayload,
} from "@/shared/types/collaboration/collaboration.types";

// Eventos que o servidor envia ao cliente
export interface ServerToClientEvents {
  // Notificações
  "notification:new": (notification: NotificationData) => void;

  // Form builder - awareness de colaboração
  "form:awareness": (data: FormAwarenessData) => void;

  // Form builder — snapshot de "Sessões de Edição Ativas" (quantos forms
  // distintos têm alguém editando agora, toda a plataforma), rebroadcastado
  // sempre que form:join/form:leave muda a contagem. Consumido pelo banner
  // do Form Builder overview pra atualizar sem esperar refetch.
  "form-builder:stats:update": (payload: FormBuilderStatsUpdatePayload) => void;

  // Form builder — quem está editando cada form assinado (form:presence:subscribe). Snapshot completo.
  "form:presence": (payload: FormPresenceUpdatePayload) => void;

  // Avaliação — a avaliação do próprio avaliador mudou (autosave, envio, bloqueio, reabertura, descarte, nota).
  // Room pessoal (a mesma de `notification:new`); o payload completo só chega ao dono.
  "evaluation:updated": (payload: EvaluationRealtimePayload) => void;

  // Evento — broadcast de mutações na room event:{id}, discriminado por payload.kind
  "event:update": (payload: EventSocketUpdatePayload) => void;

  // Evento — snapshot completo de presença (quem está online) na room event:{id}
  "presence:update": (payload: EventPresenceUpdatePayload) => void;

  // Evento em andamento (Fase 3) — snapshot agregado do andamento das avaliações, coalescido pelo backend
  // (no máx. 1 a cada 2 s por evento) na room event:{id}.
  "event:progress": (payload: EventProgressSocketPayload) => void;

  // Colaboração — snapshot de quem está mexendo em quê agora, genérico por
  // domínio (sessions, resources, members, settings...), na mesma room
  // event:{id} (sem sala própria).
  "collab:presence": (payload: CollabPresencePayload) => void;

  // Relatórios — status de geração na room report:{reportId}
  // (progress/RDN-reports-backend-requests.md §7).
  "report:update": (payload: ReportSocketUpdatePayload) => void;
  // Apresentação (room presentation:{id}): cronômetro de um projeto e mudanças de vez/início/encerramento.
  "presentation:timer": (payload: PresentationTimerSocketPayload) => void;
  "presentation:changed": (payload: PresentationChangedSocketPayload) => void;

  // Eventos em andamento do usuário — aviso (sem dados) de que a lista de "ao vivo" mudou; o cliente
  // refaz GET /events/me/live. Chega na sala pessoal `live-events_{userId}` (subscribeLiveEvents).
  "live-events:changed": (payload: LiveEventsChangedPayload) => void;
}

// Eventos que o cliente envia ao servidor
export interface ClientToServerEvents {
  // Notificações — sem `userId`: a sala vem da sessão autenticada do socket.
  subscribeNotifications: () => void;

  // Form builder — presença de sessão de edição (banner "Sessões de Edição
  // Ativas"). Sem `userId`: o servidor resolve a identidade a partir do
  // socket autenticado, nunca confia no payload do cliente pra isso.
  // `showPresence: false`: presença desligada no evento — conta no banner, não aparece como avatar.
  "form:join": (data: { formId: string; showPresence?: boolean }) => void;
  "form:leave": (data: { formId: string }) => void;
  // Assina/cancela a presença (avatares) de vários forms; o servidor só aceita os que o usuário pode ver.
  "form:presence:subscribe": (data: { formIds: string[] }) => void;
  "form:presence:unsubscribe": (data: { formIds: string[] }) => void;

  // Avaliação
  "evaluation:join": (data: { projectId: string; eventId: string }) => void;
  "evaluation:leave": (data: { projectId: string }) => void;

  // Evento — entra/sai da room event:{id}
  subscribeEvent: (eventId: string) => void;
  unsubscribeEvent: (eventId: string) => void;

  // Colaboração — anuncia início/fim de uma ação pontual (drag, edição de
  // campo) pra sinalizar aos outros clientes na mesma room. Reaproveita a
  // room event:{id} já existente (via subscribeEvent) — não precisa de
  // join/leave própria.
  "collab:announce": (payload: CollabAnnouncePayload) => void;
  "collab:stop": (payload: CollabStopPayload) => void;

  // Relatórios — entra/sai da room report:{reportId}
  subscribeReport: (reportId: string) => void;
  unsubscribeReport: (reportId: string) => void;
  subscribePresentation: (presentationId: string) => void;
  unsubscribePresentation: (presentationId: string) => void;

  // Eventos em andamento — entra na sala pessoal; sem `userId`: a sala vem da sessão autenticada do socket.
  subscribeLiveEvents: () => void;
}

export interface AwarenessUser {
  userId: string;
  name: string;
  avatar?: string;
}

export interface FormAwarenessData {
  formId: string;
  activeUsers: AwarenessUser[];
}

export interface FormBuilderStatsUpdatePayload {
  buildingNowCount: number;
}

// Confirmado contra a implementação real do backend (auditoria em
// progress/PROGRESS.md §24): nunca carrega downloadUrl — nem null. O
// cliente sempre busca o link em GET /reports/:id/download depois de ver
// status "ready"/"persisted" aqui.
export interface PresentationTimerSocketPayload {
  presentationId: string;
  evaluationId: string;
  projectId: string;
  timer: EvaluationTimer | null;
}

export interface PresentationChangedSocketPayload {
  presentationId: string;
  // "evaluation": alguém começou/enviou uma avaliação (status e progresso dos projetos mudaram).
  // "cancelled": voltou para rascunho e as avaliações foram apagadas (vem com quem cancelou, para o aviso).
  reason: "turn" | "lifecycle" | "evaluation" | "cancelled";
  presentationName?: string;
  actorId?: string;
  actorName?: string | null;
}

export interface ReportSocketUpdatePayload {
  reportId: string;
  status: ReportStatus;
  errorMessage?: string | null;
  updatedAt: string;
}

export interface LiveEventsChangedPayload {
  eventId: string;
  subType: "started" | "closed" | "completed" | "cancelled" | "unpublished" | "archived" | "unarchived" | "deleted";
}
